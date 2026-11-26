"""
risk_utils.py
-------------
Loading and wrangling helpers for the nonverbal (NV) vs verbal (V) risk analysis.

Expected files in ../../data/ :
    trials_rn.csv   trial level. Needed columns: id, treatment ('V'/'NV'),
                    choice (1 = lottery, 0 = sure bet), probability, rewmag,
                    smag, decisionRT; sessid is used for session summaries.
    rb_fit_rn.csv   one row per subject: id, r_NV, r_V (+ _sd, invrawnoise_*)
    kb_fit_rn.csv   one row per subject: id, kappa_NV, kappa_V (+ _sd, ...)
`study` ('offline'/'online') is used if present, otherwise derived from the
id convention (offline 1..N, online >= 100).
"""
from pathlib import Path

import numpy as np
import pandas as pd
from scipy.stats import pearsonr, spearmanr

ONLINE_MIN_ID = 100   # anonymised ids: offline = 1..N, online = 100...


# --------------------------------------------------------------------------
# loading
# --------------------------------------------------------------------------
def _standardise(df):
    df = df.copy()
    if "id" not in df.columns and "subjid" in df.columns:
        df = df.rename(columns={"subjid": "id"})
    if "id" not in df.columns:
        raise KeyError("expected an 'id' column (anonymised subject id)")
    if "study" not in df.columns:
        df["study"] = np.where(df["id"] >= ONLINE_MIN_ID, "online", "offline")
    return df


def load_data(data_dir, trials="trials_rn.csv", rb="rb_fit_rn.csv", kb="kb_fit_rn.csv"):
    """Return (trials, rb_fit, kb_fit) with a standard `id` and `study` column."""
    d = Path(data_dir)
    return (_standardise(pd.read_csv(d / trials)),
            _standardise(pd.read_csv(d / rb)),
            _standardise(pd.read_csv(d / kb)))


def cohort_summary(trials, rb_fit, kb_fit):
    """Subjects / trials / sessions per study (and treatment)."""
    out = {
        "n_subjects_rb_fit": rb_fit.groupby("study")["id"].nunique(),
        #"n_subjects_kb_fit": kb_fit.groupby("study")["id"].nunique(),
        # same subjects in both fits (already checked)
        "n_subjects_trials": trials.groupby("study")["id"].nunique(),
        "n_trials": trials.groupby(["study", "treatment"]).size().unstack("treatment"),
    }
    if "sessid" in trials.columns:
        out["n_sessions"] = (trials.groupby(["study", "treatment"])["sessid"]
                             .nunique().unstack("treatment"))
    return out


# --------------------------------------------------------------------------
# fits: summaries and correlations
# --------------------------------------------------------------------------

def fits_wide(rb_fit, kb_fit):
    """One row per subject with rho, kappa and both betas for both treatments."""
    rb = rb_fit[["id", "study", "r_NV", "r_V", "invrawnoise_NV", "invrawnoise_V"]].rename(
        columns={"invrawnoise_NV": "beta_rb_NV", "invrawnoise_V": "beta_rb_V"})
    kb = kb_fit[["id", "kappa_NV", "kappa_V", "invrawnoise_NV", "invrawnoise_V"]].rename(
        columns={"invrawnoise_NV": "beta_kb_NV", "invrawnoise_V": "beta_kb_V"})
    return rb.merge(kb, on="id", how="outer", validate="1:1")

def parameter_summary(rb_fit, kb_fit):
    """Mean and (sample) SD, min, max of all risk and noise parameters."""
    cols = {
        "rho_V": rb_fit["r_V"], "rho_NV": rb_fit["r_NV"],
        "kappa_V": kb_fit["kappa_V"], "kappa_NV": kb_fit["kappa_NV"],
        "beta_rb_V": rb_fit["invrawnoise_V"], "beta_rb_NV": rb_fit["invrawnoise_NV"],
        "beta_kb_V": kb_fit["invrawnoise_V"], "beta_kb_NV": kb_fit["invrawnoise_NV"],
    }
    return pd.DataFrame({k: v.agg(["count", "mean", "std", "min", "max"])
                         for k, v in cols.items()}).T


def vnv_correlations(rb_fit, kb_fit):
    """Pearson NV-V correlations."""
    rows = []
    for name, df, nv, v in [
            ("rho", rb_fit, "r_NV", "r_V"),
            ("kappa", kb_fit, "kappa_NV", "kappa_V"),
            ("beta (rho-beta model)", rb_fit, "invrawnoise_NV", "invrawnoise_V"),
            ("beta (kappa-beta model)", kb_fit, "invrawnoise_NV", "invrawnoise_V")]:
        d = df[[nv, v]].dropna()
        r, p = pearsonr(d[nv], d[v])
        #rs, ps = spearmanr(d[nv], d[v])
        rows.append({"parameter": name, "n": len(d),
                     "pearson_r": r, "pearson_p": p
                     #,"spearman_rho": rs, "spearman_p": ps
                    })
    return pd.DataFrame(rows)

# --------------------------------------------------------------------------
# choice behaviour: P(lottery), first-order violations, risk-neutral benchmark
# --------------------------------------------------------------------------
def session_summary(trials, treatment=None):
    """
    Per subject x session:
      prop_lottery       mean(choice)
      n_dominance_trials trials where smag >= rewmag (surebet at least as good
                         as the BEST lottery outcome -> lottery never rational)
      n_violations       dominance trials where the lottery was chosen
      prop_violations    n_violations / n_dominance_trials
    """
    d = trials if treatment is None else trials[trials["treatment"] == treatment]
    d = d.copy()
    d["is_dominance_trial"] = d["smag"] >= d["rewmag"]
    d["is_violation"] = d["is_dominance_trial"] & (d["choice"] == 1)

    keys = [k for k in ("id", "sessid") if k in d.columns]
    out = (d.groupby(keys)
             .agg(n_trials=("choice", "size"),
                  prop_lottery=("choice", "mean"),
                  n_dominance_trials=("is_dominance_trial", "sum"),
                  n_violations=("is_violation", "sum"))
             .reset_index())
    denom = out["n_dominance_trials"].where(out["n_dominance_trials"] > 0)
    out["prop_violations"] = out["n_violations"] / denom
    study = trials[["id", "study"]].drop_duplicates("id")
    return out.merge(study, on="id", how="left")

def paired_subject_differences(sess_nv, sess_v, cols):
    """
    Within-subject NV - V difference for each column of the session summaries:
    average each subject's sessions within a treatment first (subject = unit of
    analysis), then subtract. Only subjects present in both tasks are kept.
    NaN session values (e.g. no dominance trials) are skipped by the mean.
    """
    cols = list(cols)
    nv = sess_nv.groupby("id")[cols].mean()
    v = sess_v.groupby("id")[cols].mean()
    both = nv.index.intersection(v.index)
    return (nv.loc[both] - v.loc[both])

# --------------------------------------------------------------------------
# trial-level subjective values
# --------------------------------------------------------------------------
def compute_delta_sv(trials, rb_fit, kb_fit):
    """
    Add trial-wise subjective values from each subject's fitted parameters
    (parameter chosen by the trial's treatment):
      rho-beta  : SV_lottery = p * R**rho,  SV_surebet = S**rho
      kappa-beta: SV_lottery = p*R - kappa*sqrt(p(1-p)R^2),  SV_surebet = S
    """
    df = trials.merge(rb_fit[["id", "r_NV", "r_V"]], on="id",
                      how="left", validate="many_to_one")
    df = df.merge(kb_fit[["id", "kappa_NV", "kappa_V"]], on="id",
                  how="left", validate="many_to_one")

    is_nv = df["treatment"].eq("NV")
    rho = np.where(is_nv, df["r_NV"], df["r_V"])
    kappa = np.where(is_nv, df["kappa_NV"], df["kappa_V"])
    p, R, S = df["probability"], df["rewmag"], df["smag"]

    df["SV_lottery_rb"] = p * np.power(R, rho)
    df["SV_surebet_rb"] = np.power(S, rho)
    df["delta_SV_rb"] = df["SV_lottery_rb"] - df["SV_surebet_rb"]

    lottery_sd = np.sqrt(p * (1 - p) * R ** 2)
    df["SV_lottery_kb"] = p * R - kappa * lottery_sd
    df["SV_surebet_kb"] = S
    df["delta_SV_kb"] = df["SV_lottery_kb"] - df["SV_surebet_kb"]

    n_missing = df["r_NV"].isna().sum()
    if n_missing:
        print(f"WARNING: {n_missing} trials have no fitted parameters")
    return df


# --------------------------------------------------------------------------
# reaction times
# --------------------------------------------------------------------------
def drop_slow_trials(df, rt_max=50, rt_col="decisionRT"):
    """Drop trials with RT > rt_max (missing RTs are kept here and dropped
    later by the models/plots). Returns (clean_df, info dict)."""
    slow = df[rt_col] > rt_max
    info = {"rt_max": rt_max, "n_removed": int(slow.sum()),
            "pct_removed": float(slow.mean() * 100),
            "n_subjects_affected": int(df.loc[slow, "id"].nunique())}
    return df.loc[~slow].copy(), info

