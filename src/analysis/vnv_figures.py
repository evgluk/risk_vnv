"""
vnv_figures.py
--------------
One function per figure type. Colours are fixed across the paper:
    nonverbal (NV) = darkorange,  verbal (V) = steelblue,
    NV-vs-V scatter = a neutral "combined" colour per parameter.
Every function takes an optional `save_path` and returns the figure.
"""
from pathlib import Path

import numpy as np
import matplotlib.pyplot as plt
import seaborn as sns
from scipy.stats import pearsonr

COLORS = {"NV": "darkorange", "V": "steelblue"}
MODEL_LABELS = {
    "rb": r"$|\Delta SV_{\rho\beta}|$",
    "kb": r"$|\Delta SV_{\kappa\beta}|$",
}
MODEL_TITLES = {"rb": "Rho-beta model", "kb": "Kappa-beta model"}


def set_style(font_size=16):
    plt.rcParams.update({"font.size": font_size})


def _stars(p):
    return "**" if p < 0.01 else ("*" if p < 0.05 else "")


def _finish(fig, save_path, show=True):
    fig.tight_layout()
    if save_path is not None:
        Path(save_path).parent.mkdir(parents=True, exist_ok=True)
        fig.savefig(save_path, dpi=300, bbox_inches="tight")
    if show:
        plt.show()
    plt.close(fig)
    return fig


# --------------------------------------------------------------------------
# 1) distribution of a parameter, NV vs V (histogram + KDE, fixed bin width)
# --------------------------------------------------------------------------
def plot_param_distribution(df, param, symbol, binwidth=0.1, xlim=None,
                            figsize=(7, 5), save_path=None, show=True):
    """
    df     : fits dataframe with columns f'{param}_NV' and f'{param}_V'
    param  : 'r' (rho) or 'kappa'
    symbol : LaTeX symbol without $, e.g. r'\\rho'
    """
    fig, ax = plt.subplots(figsize=figsize)
    nv, v = df[f"{param}_NV"].dropna(), df[f"{param}_V"].dropna()

    # identical bin edges for both treatments
    lo, hi = min(nv.min(), v.min()), max(nv.max(), v.max())
    edges = np.arange(np.floor(lo / binwidth) * binwidth,
                      hi + binwidth, binwidth)

    for data, key, name in [(nv, "NV", "nonverbal"), (v, "V", "verbal")]:
        sns.histplot(data, stat="density", bins=edges, alpha=0.35,
                     color=COLORS[key], ax=ax, legend=False)
        sns.kdeplot(data, color=COLORS[key], linewidth=2, ax=ax, label=name)

    if xlim is not None:
        ax.set_xlim(*xlim)
    ax.set_xlabel(f"${symbol}$")
    ax.set_ylabel("Density")
    ax.legend(fontsize=16)
    return _finish(fig, save_path, show)


# --------------------------------------------------------------------------
# 2) NV vs V scatter with Deming (total least squares) line and unity line
# --------------------------------------------------------------------------
def deming_regression(x, y, delta=1.0):
    """Deming regression; delta = error-variance ratio (1 = orthogonal)."""
    x, y = np.asarray(x, float), np.asarray(y, float)
    mx, my = x.mean(), y.mean()
    sxx = np.sum((x - mx) ** 2) / (len(x) - 1)
    syy = np.sum((y - my) ** 2) / (len(y) - 1)
    sxy = np.sum((x - mx) * (y - my)) / (len(x) - 1)
    if sxy == 0:
        return np.nan, np.nan
    slope = (syy - delta * sxx
             + np.sqrt((syy - delta * sxx) ** 2 + 4 * delta * sxy ** 2)) / (2 * sxy)
    return my - slope * mx, slope


def plot_vnv_scatter(df, param, symbol, color="#9D83A9", figsize=(5.5, 4),
                     save_path=None, show=True):
    """
    Subject-level V (y) vs NV (x) estimates. Error bars are drawn if
    f'{param}_NV_sd' / f'{param}_V_sd' exist. Annotates Pearson r with stars.
    """
    d = df[[f"{param}_NV", f"{param}_V"]].dropna()
    x, y = d[f"{param}_NV"].to_numpy(), d[f"{param}_V"].to_numpy()
    sd_nv, sd_v = f"{param}_NV_sd", f"{param}_V_sd"

    fig, ax = plt.subplots(figsize=figsize)
    grey = [0.6, 0.6, 0.6]
    if sd_nv in df.columns:
        ax.errorbar(x, y, xerr=df.loc[d.index, sd_nv].to_numpy(), fmt="none",
                    ecolor=grey, elinewidth=1, zorder=1)
    if sd_v in df.columns:
        ax.errorbar(x, y, yerr=df.loc[d.index, sd_v].to_numpy(), fmt="none",
                    ecolor=grey, elinewidth=1, zorder=1)

    lo, hi = min(x.min(), y.min()) - 1, max(x.max(), y.max()) + 1
    line = np.array([lo, hi])
    ax.plot(line, line, color=[0.5, 0.5, 0.5], linestyle="--", linewidth=1, zorder=1)
    intercept, slope = deming_regression(x, y)
    ax.plot(line, intercept + slope * line, color="black", linewidth=1, zorder=2)
    ax.scatter(x, y, s=40, color=color, edgecolors=[0.3, 0.3, 0.3],
               linewidths=0.5, zorder=3)

    ax.set_xlabel(f"${symbol}_{{NV}}$")
    ax.set_ylabel(f"${symbol}_{{V}}$")
    ax.set_xlim(lo, hi)
    ax.set_ylim(lo, hi)

    r, p = pearsonr(y, x)
    ax.text(lo + 0.5, hi - 1, f"Pearson r = {r:5.2f} {_stars(p)}",
            fontsize=16, color="black")
    return _finish(fig, save_path, show)
