"""
bootmean.py
-----------
Python reconstruction of the MATLAB ``bootmean.m``
(requires numpy >= 1.22 for the Hazen percentile method used by MATLAB's prctile).

* one-sample mode : bootstrap of the mean (rows resampled with replacement,
                    nanmean), tested against 0; returns p, 95% interval of the
                    bootstrap means, bootstrap distribution
* two-sample mode : permutation test on nanmean(a) - nanmean(b); returns p,
                    interval, null distribution

NaNs are kept through resampling and ignored by nanmean, as in the .m file.
"""
import numpy as np
import pandas as pd


def _prctile(x, q):
    """MATLAB prctile: Hazen interpolation, NaNs ignored."""
    x = np.asarray(x, dtype=float)
    return np.percentile(x[~np.isnan(x)], q, method="hazen")


def qfind(x, t):
    """stats.qfind for a sorted (ascending) vector x: 1-based index of the LAST
    element <= t; 0 if t < x[0]; len(x) if t >= x[-1]; NaN for a NaN target."""
    if np.isnan(t):
        return np.nan
    return int(np.searchsorted(x, t, side="right"))


def get_p(datum, dist, tails=2, high=1):
    """
    Exact port of stats.get_p for a scalar `datum` and a 1-D null/bootstrap
    distribution `dist` (empirical p-value from percentile ranks).

    tails=2 : two-tailed. 2 x the share of the distribution on the datum's side
              of the median, floored at 2/N; 1 if the datum straddles the
              median; 2/N if it lies outside the distribution's range.
    tails=1 : one-tailed; `high`=1 upper tail, 0 lower tail.
    N is the number of samples in `dist` including NaNs (size(distM, 1)).
    """
    dist = np.asarray(dist, dtype=float).ravel()
    n_rows = dist.size
    if np.isnan(datum) or np.all(np.isnan(dist)):
        return np.nan
    dist = dist[~np.isnan(dist)]

    ps = np.linspace(0, 100, dist.size)
    sd_ps = _prctile(dist, ps)
    closest = qfind(sd_ps, datum)                    

    if closest <= 0:
        others = np.array([1])
    else:
        others = np.flatnonzero(sd_ps == sd_ps[closest - 1]) + 1  
    ps_first, ps_last = ps[others[0] - 1], ps[others[-1] - 1]

    if tails == 2:
        if ps_first < 50 and ps_last > 50:            
            return 1.0
        if datum < sd_ps[0] or datum > sd_ps[-1]:     
            return 2.0 / n_rows
        if ps_first > 50:
            return max(2 * (1 - ps_first / 100), 2.0 / n_rows)
        return 2 * ps_last / 100
    if tails == 1:
        if closest <= 0:
            return 1.0 if high else 1.0 / n_rows
        return abs(high - ps_first / 100)
    return 1.0                                        


def bootmean(a, b=None, boots=2000, seed=None):
    """
    bootmean(a)    -> p, 95% interval of the bootstrap means, bootstrap distribution
    bootmean(a, b) -> p, 95% range of the permutation null of mean(a)-mean(b),
                      null distribution
    """
    rng = np.random.default_rng(seed)
    a = np.asarray(a, dtype=float).ravel()

    if b is None:
        n = len(a)
        dist = np.array([np.nanmean(a[rng.integers(0, n, n)]) for _ in range(boots)])
        return get_p(0.0, dist), tuple(_prctile(dist, [2.5, 97.5])), dist

    b = np.asarray(b, dtype=float).ravel()
    s_a = len(a)
    observed = np.nanmean(a) - np.nanmean(b)
    pooled = np.concatenate([a, b])
    dist = np.empty(boots)
    for i in range(boots):
        shuffled = pooled[rng.permutation(len(pooled))]
        dist[i] = np.nanmean(shuffled[:s_a]) - np.nanmean(shuffled[s_a:])
    return get_p(observed, dist), tuple(_prctile(dist, [2.5, 97.5])), dist


def bootstrap_diff_ci(a, b, boots=2000, seed=None):
    """True two-sample bootstrap CI for mean(a) - mean(b): resample a and b
    separately with replacement (centred on the observed difference)."""
    rng = np.random.default_rng(seed)
    a = np.asarray(a, dtype=float); a = a[~np.isnan(a)]
    b = np.asarray(b, dtype=float); b = b[~np.isnan(b)]
    diffs = np.empty(boots)
    for i in range(boots):
        diffs[i] = (rng.choice(a, len(a)).mean() - rng.choice(b, len(b)).mean())
    return tuple(np.percentile(diffs, [2.5, 97.5]))


# --------------------------------------------------------------------------
# helpers that return one-row summaries of each test
# --------------------------------------------------------------------------
def compare_two(a, b, label="", boots=2000, seed=42):
    """Permutation test of two samples -> one dict (one table row).
    NaNs stay in the resampling and are ignored by nanmean, as in bootmean.m;
    n_a / n_b count the non-missing values."""
    a = pd.Series(a, dtype=float).to_numpy()
    b = pd.Series(b, dtype=float).to_numpy()
    p, ci, _ = bootmean(a, b, boots=boots, seed=seed)
    n_a, n_b = int((~np.isnan(a)).sum()), int((~np.isnan(b)).sum())
    mean_a = np.nanmean(a) if n_a else np.nan
    mean_b = np.nanmean(b) if n_b else np.nan
    return {
        "comparison": label, "n_a": n_a, "n_b": n_b,
        "mean_a": mean_a, "mean_b": mean_b, "diff": mean_a - mean_b,
        "null_ci_low": ci[0], "null_ci_high": ci[1], "p": p,
    }


def test_against(a, value=0.0, label="", boots=2000, seed=42):
    """One-sample bootstrap test of mean(a) against `value` -> one dict."""
    a = pd.Series(a, dtype=float).to_numpy()
    p, ci, dist = bootmean(a - value, boots=boots, seed=seed)
    return {
        "comparison": label, "n": int((~np.isnan(a)).sum()), "mean": np.nanmean(a),
        "median_diff_from_value": float(np.median(dist)), "value": value,
        "boot_ci_low": ci[0] + value, "boot_ci_high": ci[1] + value, "p": p,
    }


def format_row(r, digits=3):
    """One-line printable summary of a compare_two / test_against row."""
    if "diff" in r:
        return (f"{r['comparison']}: mean a = {r['mean_a']:.{digits}f}, "
                f"mean b = {r['mean_b']:.{digits}f}, diff = {r['diff']:.{digits}f}, "
                f"null range = ({r['null_ci_low']:.{digits}f}, {r['null_ci_high']:.{digits}f}), "
                f"p = {r['p']:.4f}")
    return (f"{r['comparison']}: mean = {r['mean']:.{digits}f}, "
            f"95% bootstrap interval = ({r['boot_ci_low']:.{digits}f}, {r['boot_ci_high']:.{digits}f}), "
            f"p = {r['p']:.4f}")
