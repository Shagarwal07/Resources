# Experiment No. 09 — Non-Parametric Locally Weighted Regression Algorithm with Graphs
**Course Outcomes:** CO1, CO3

## 1. Aim
To implement the non-parametric **Locally Weighted Regression (LWR)** algorithm to fit data points, select an appropriate data set, and draw graphs.

## 2. Theory
**Locally Weighted Regression** fits a separate weighted linear model for each query point $x_0$, giving a high weight to nearby training points and a low weight to distant ones. It is **non-parametric** because the whole training set is kept and used at prediction time.

$$w^{(i)} = \exp\!\left(-\frac{(x^{(i)} - x_0)^2}{2\tau^2}\right)$$
$$\theta(x_0) = (X^T W X)^{-1} X^T W y, \qquad \hat{y}(x_0) = [1, x_0] \cdot \theta(x_0)$$

The bandwidth $\tau$ controls how fast the weight falls with distance: small $\tau$ over-fits noise, large $\tau$ approaches ordinary linear regression. Data set: 100 points sampled from $y = 3\sin(x) + 0.3x$ with Gaussian noise ($\sigma = 0.5$), a non-linear relationship a single line cannot fit.

## 3. Algorithm
1. Generate the data and add a bias column to `X`.
2. For each query point $x_0$, compute Gaussian weights of all training points and form the diagonal matrix `W`.
3. Solve $\theta = (X^T W X)^{-1} X^T W y$ and predict $\hat{y} = [1, x_0]\theta$; repeat over a grid of $x_0$ to draw the curve.
4. Repeat for $\tau = 0.1, 0.5, 1.0, 5.0$ and compare with a global linear fit.

## 4. Program (`experiments/exp09_locally_weighted_regression.py`)
```python
"""Experiment 9: Non-parametric Locally Weighted Regression (LWR)."""
import numpy as np
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

rng = np.random.default_rng(0)
X = np.sort(rng.uniform(0, 10, 100))
y = np.sin(X) * 3 + 0.3 * X + rng.normal(0, 0.5, X.size)  # non-linear noisy data
Xb = np.c_[np.ones_like(X), X]                             # add bias column


def lwr_predict(x0, X, Xb, y, tau):
    """Fit a weighted least-squares line around query point x0."""
    w = np.exp(-((X - x0) ** 2) / (2 * tau ** 2))         # Gaussian kernel weights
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
          f"  true curve: {np.sin(q) * 3 + 0.3 * q:.4f}")

plt.figure(figsize=(8, 4.2))
plt.scatter(X, y, s=14, color="gray", label="data")
for tau, col in zip(taus, ["tab:red", "tab:green", "tab:blue", "tab:purple"]):
    plt.plot(xs, results[tau], color=col, lw=1.8, label=f"LWR tau={tau}")
plt.plot(xs, theta_ols[0] + theta_ols[1] * xs, "k--", lw=1, label="global linear fit")
plt.title("Locally Weighted Regression"); plt.xlabel("x"); plt.ylabel("y")
plt.legend(fontsize=8); plt.grid(alpha=.3)
plt.tight_layout(); plt.savefig("outputs/exp09_lwr.png", dpi=150)
```

## 5. Output
```text
Data points: 100
   tau   Training MSE
   0.1         0.1111
   0.5         0.2608
   1.0         0.8329
   5.0         3.6631

Ordinary (global) linear regression: y = 0.603 + 0.266 x
OLS training MSE: 3.8652
LWR prediction at x=2.0 (tau=0.5): 3.1898  true curve: 3.3279
LWR prediction at x=5.0 (tau=0.5): -0.8963  true curve: -1.3768
LWR prediction at x=8.0 (tau=0.5): 5.1063  true curve: 5.3681
```
- **Plot generated:** `outputs/exp09_lwr.png`

## 6. Result / Observations
- Training MSE: $\tau = 0.1 \to 0.111$ (wiggly, over-fits noise); $\tau = 0.5 \to 0.261$ (smooth, best fit); $\tau = 1 \to 0.833$ (misses peaks); $\tau = 5 \to 3.663$ and global linear regression $\to 3.865$ (under-fit, nearly a straight line).
- With $\tau = 0.5$, predictions at `x = 2, 5, 8` (`3.19, -0.90, 5.11`) closely follow the true curve (`3.33, -1.38, 5.37`).

## 7. Viva Questions
- **Q1. Why is LWR called non-parametric?**
  It does not learn a fixed set of parameters; it keeps all training data and fits a new model for every query.
- **Q2. What is the bandwidth parameter $\tau$?**
  It controls the width of the Gaussian kernel, i.e., how far the influence of a training point extends.
- **Q3. What happens when $\tau$ is very large?**
  All points get almost equal weight and LWR becomes ordinary linear regression.

## 8. Conclusion
Locally Weighted Regression was implemented; with $\tau = 0.5$ it followed the non-linear trend closely where global linear regression failed, and the graphs showed over- and under-fitting for small and large $\tau$.
