import os
"""Experiment 9: Non-parametric Locally Weighted Regression (LWR)."""
import numpy as np
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
rng = np.random.default_rng(0)
X = np.sort(rng.uniform(0, 10, 100))
y = np.sin(X) * 3 + 0.3 * X + rng.normal(0, 0.5, X.size)   # non-linear noisy data
Xb = np.c_[np.ones_like(X), X]                              # add bias column
def lwr_predict(x0, X, Xb, y, tau):
    """Fit a weighted least-squares line around query point x0."""
    w = np.exp(-((X - x0) ** 2) / (2 * tau ** 2))           # Gaussian kernel weights
    W = np.diag(w)
    theta = np.linalg.pinv(Xb.T @ W @ Xb) @ Xb.T @ W @ y
    return np.array([1, x0]) @ theta
xs = np.linspace(0, 10, 300)
taus = [0.1, 0.5, 1.0, 5.0]
print("Data points:", len(X))
print(f"{'tau':>6s} {'Training MSE':>14s}")
results = {}
for tau in taus:
    fit = np.array([lwr_predict(x, X, Xb, y, tau) for x in X])
    results[tau] = np.array([lwr_predict(x, X, Xb, y, tau) for x in xs])
    print(f"{tau:6.1f} {np.mean((y - fit) ** 2):14.4f}")
theta_ols = np.linalg.pinv(Xb.T @ Xb) @ Xb.T @ y
print("\nOrdinary (global) linear regression: y = %.3f + %.3f x" % tuple(theta_ols))
print("OLS training MSE:", round(np.mean((y - Xb @ theta_ols) ** 2), 4))
for q in [2.0, 5.0, 8.0]:

    print(f"LWR prediction at x={q} (tau=0.5): {lwr_predict(q, X, Xb, y, 0.5):.4f}"
          f"   true curve: {np.sin(q) * 3 + 0.3 * q:.4f}")
plt.figure(figsize=(8, 4.2))
plt.scatter(X, y, s=14, color="gray", label="data")
for tau, col in zip(taus, ["tab:red", "tab:green", "tab:blue", "tab:purple"]):
    plt.plot(xs, results[tau], color=col, lw=1.8, label=f"LWR tau={tau}")
plt.plot(xs, theta_ols[0] + theta_ols[1] * xs, "k--", lw=1, label="global linear fit")
plt.title("Locally Weighted Regression"); plt.xlabel("x"); plt.ylabel("y")
plt.legend(fontsize=8); plt.grid(alpha=.3)
plt.tight_layout(); os.makedirs("outputs", exist_ok=True)
plt.savefig("outputs/exp09_lwr.png", dpi=150)
