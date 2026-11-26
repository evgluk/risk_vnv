"""
rt_model.py
-----------
Mixed-effects regression of decision RT on the absolute subjective value
difference:

    log RT ~ log|dSV|_z * treatment + probability_c + (1 | subject)
                                      [+ random slope of log|dSV|_z, optional]

* log RT and log|dSV| : both strictly positive and right-skewed
* log|dSV| is z-scored so slopes are comparable across the rho-beta and
  kappa-beta models and the intercept / treatment term refer to the average |dSV|
* probability is mean-centred (only changes the meaning of the intercept)
* V is the reference level, so the 'NV' coefficient is the NV - V difference
  and the interaction tests whether the |dSV| slope differs in NV
Requires statsmodels (pip install statsmodels).
"""
import warnings

import numpy as np
"""
rt_model.py
-----------
Mixed-effects regression of decision RT on the absolute subjective value
difference:

    log RT ~ log|dSV|_z * treatment + probability_c + (1 | subject)
                                      [+ random slope of log|dSV|_z, optional]

* log RT and log|dSV| : both strictly positive and right-skewed
* log|dSV| is z-scored so slopes are comparable across the rho-beta and
  kappa-beta models and the intercept / treatment term refer to the average |dSV|
* probability is mean-centred (only changes the meaning of the intercept)
* V is the reference level, so the 'NV' coefficient is the NV - V difference
  and the interaction tests whether the |dSV| slope differs in NV
Requires statsmodels (pip install statsmodels).
"""
import numpy as np
import pandas as pd
from scipy.stats import t as t_dist

FORMULA = "log_rt ~ log_absdSV_z * C(treatment) + prob_c"


def _require_statsmodels():
    try:
        import statsmodels.formula.api as smf
    except ImportError as e:  # pragma: no cover
        raise ImportError("rt_model needs statsmodels: pip install statsmodels") from e
    return smf


def prepare_rt_data(df, model="rb", rt_col="decisionRT", prob_col="probability",
                    id_col="id"):
    """Drop inf/NaN, non-positive RTs and dSV == 0; add the model variables."""
    sv_col = f"delta_SV_{model}"
    d = df[[id_col, "treatment", prob_col, rt_col, sv_col]].copy()
    d = d.replace([np.inf, -np.inf], np.nan).dropna()
    d = d[(d[rt_col] > 0) & (d[sv_col].abs() > 0)].copy()

    d["log_rt"] = np.log(d[rt_col])
    d["log_absdSV"] = np.log(d[sv_col].abs())
    d["log_absdSV_z"] = (d["log_absdSV"] - d["log_absdSV"].mean()) / d["log_absdSV"].std()
    d["prob_c"] = d[prob_col] - d[prob_col].mean()
    d["treatment"] = pd.Categorical(d["treatment"], categories=["V", "NV"])
    return d.rename(columns={id_col: "id"}).reset_index(drop=True)


OPTIMISERS = ["lbfgs", "bfgs", "cg"]   # tried in this order until one converges


def _fit(model, reml):
    """Fit with several optimisers and more iterations than the default; this
    avoids many spurious ConvergenceWarnings (start values / subject order can
    change which optimiser converges)."""
    try:
        return model.fit(method=OPTIMISERS, reml=reml, maxiter=500)
    except TypeError:                       # older statsmodels: no maxiter pass-through
        return model.fit(method=OPTIMISERS, reml=reml)


def fit_rt_model(df, model="rb", random_slope=False, reml=True, verbose=True,
                 **prep_kwargs):
    """Fit the mixed model. random_slope=False -> random intercept only."""
    smf = _require_statsmodels()
    d = prepare_rt_data(df, model=model, **prep_kwargs)
    m = smf.mixedlm(FORMULA, d, groups=d["id"],
                    re_formula="~log_absdSV_z" if random_slope else None)
    res = _fit(m, reml)
    res.n_trials_, res.n_subjects_ = len(d), d["id"].nunique()
    kind = "random intercept + slope" if random_slope else "random intercept"
    if not getattr(res, "converged", True):
        print(f"WARNING: {model.upper()} model ({kind}) did not converge with any "
              f"optimiser; treat its estimates with caution")
    if verbose:
        print(f"\n=== {model.upper()} model ({kind}) | "
              f"{res.n_trials_} trials, {res.n_subjects_} subjects ===")
        print(res.summary())
    return res


def fixed_effects_table(res):
    """Fixed effects as a tidy table; pct_change = (exp(coef) - 1) * 100
    (log-RT coefficient -> % change in RT)."""
    fe = res.fe_params.index
    ci = res.conf_int().loc[fe]
    tbl = pd.DataFrame({
        "coef": res.params[fe], "se": res.bse[fe], "z": res.tvalues[fe],
        "p": res.pvalues[fe], "ci_low": ci[0], "ci_high": ci[1],
    })
    tbl["pct_change"] = (np.exp(tbl["coef"]) - 1) * 100
    return tbl


def random_effects_table(res):
    """Random-effect (co)variances and the residual variance ('Scale')."""
    cov = pd.DataFrame(res.cov_re)
    names = getattr(getattr(res, "model", None), "exog_re_names", None)
    if names is not None and list(cov.index) == list(range(len(cov))):
        cov.index = cov.columns = names
    rows = [{"term": f"{a} x {b}" if a != b else f"{a} variance",
             "value": cov.loc[a, b]}
            for i, a in enumerate(cov.index) for b in cov.columns[i:]]
    rows.append({"term": "Residual variance", "value": res.scale})
    return pd.DataFrame(rows)


def cluster_robust_fe(df, model="rb", **prep_kwargs):
    """
    Robustness check that needs no random-slope fit: the same regression with a
    separate intercept per subject (fixed effects) and standard errors clustered
    by subject (CR1). Cluster-robust SEs stay valid when subjects differ in their
    log|dSV| slope, which is the concern random slopes address.

    Terms: log_absdSV_z, treatment (NV vs V), their interaction, prob_c.
    The intercept is absorbed by the subject effects. p-values and CIs use a t
    distribution with (number of subjects - 1) df.
    """
    d = prepare_rt_data(df, model=model, **prep_kwargs)
    nv = (d["treatment"] == "NV").astype(float)
    X = pd.DataFrame({
        "log_absdSV_z": d["log_absdSV_z"],
        "C(treatment)[T.NV]": nv,
        "log_absdSV_z:C(treatment)[T.NV]": d["log_absdSV_z"] * nv,
        "prob_c": d["prob_c"],
    })
    y = d["log_rt"]

    # within-subject demeaning == subject fixed effects (Frisch-Waugh-Lovell)
    g = d["id"]
    Xd = (X - X.groupby(g).transform("mean")).to_numpy()
    yd = (y - y.groupby(g).transform("mean")).to_numpy()

    n, k = Xd.shape
    ids = g.to_numpy()
    G = len(np.unique(ids))
    bread = np.linalg.inv(Xd.T @ Xd)
    beta = bread @ (Xd.T @ yd)
    resid = yd - Xd @ beta

    scores = pd.DataFrame(Xd * resid[:, None]).groupby(ids).sum().to_numpy()   # G x k
    meat = scores.T @ scores
    V = bread @ meat @ bread * (G / (G - 1)) * ((n - 1) / (n - k))
    se = np.sqrt(np.diag(V))

    tval = beta / se
    dof = G - 1
    tbl = pd.DataFrame({
        "coef": beta, "se": se, "t": tval,
        "p": 2 * t_dist.sf(np.abs(tval), dof),
        "ci_low": beta - t_dist.ppf(0.975, dof) * se,
        "ci_high": beta + t_dist.ppf(0.975, dof) * se,
    }, index=X.columns)
    tbl["pct_change"] = (np.exp(tbl["coef"]) - 1) * 100
    return tbl
