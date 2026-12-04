import os
"""Experiment 2: Linear Regression and Logistic Regression."""
import numpy as np
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from sklearn.linear_model import LinearRegression, LogisticRegression
from sklearn.metrics import (mean_squared_error, r2_score,
                             accuracy_score, confusion_matrix)
# ---------------- PART A: Linear Regression ----------------
print("PART A - LINEAR REGRESSION (hours studied -> marks)")
X = np.array([[1], [2], [3], [4], [5]])
y = np.array([35, 40, 50, 60, 70])
lin = LinearRegression()
lin.fit(X, y)
y_hat = lin.predict(X)

print("Slope (m)     :", round(lin.coef_[0], 4))
print("Intercept (c) :", round(lin.intercept_, 4))
print("Equation      : marks = %.2f * hours + %.2f" % (lin.coef_[0], lin.intercept_))
print("Predicted marks for 6 hours:", round(lin.predict([[6]])[0], 2))
print("MSE :", round(mean_squared_error(y, y_hat), 4))
print("R2  :", round(r2_score(y, y_hat), 4))
# same result from the normal equation  theta = (X^T X)^-1 X^T y
Xb = np.c_[np.ones(len(X)), X]
theta = np.linalg.inv(Xb.T @ Xb) @ Xb.T @ y
print("Normal-equation check  (c, m):", np.round(theta, 4))
plt.figure(figsize=(6, 4))
plt.scatter(X, y, color="tab:blue", label="Actual marks", zorder=3)
xs = np.linspace(0.5, 6.5, 50).reshape(-1, 1)
plt.plot(xs, lin.predict(xs), color="tab:red", label="Regression line")
plt.scatter([6], lin.predict([[6]]), marker="*", s=180, color="tab:green",
            label="Prediction (6 h)", zorder=4)
plt.xlabel("Hours Studied"); plt.ylabel("Marks"); plt.title("Linear Regression")
plt.grid(alpha=.3); plt.legend(); plt.tight_layout()
os.makedirs("outputs", exist_ok=True)
plt.savefig("outputs/exp02_linear.png", dpi=150)
# ---------------- PART B: Logistic Regression ----------------
print()
print("PART B - LOGISTIC REGRESSION (hours studied -> pass/fail)")
X2 = np.array([[1], [2], [3], [4], [5], [6]])
y2 = np.array([0, 0, 0, 1, 1, 1])
log = LogisticRegression()
log.fit(X2, y2)
y_pred = log.predict(X2)
print("Predicted classes :", y_pred)
print("P(fail), P(pass) for 4.5 h:", np.round(log.predict_proba([[4.5]])[0], 4))
print("Weight w :", round(log.coef_[0][0], 4), "  Bias b :", round(log.intercept_[0], 4))
print("Decision boundary (P = 0.5) at hours =", round(-log.intercept_[0] / log.coef_[0][0], 3))
print("Accuracy :", accuracy_score(y2, y_pred))
print("Confusion Matrix:")
print(confusion_matrix(y2, y_pred))
plt.figure(figsize=(6, 4))
xs = np.linspace(0, 7, 200).reshape(-1, 1)
plt.plot(xs, log.predict_proba(xs)[:, 1], color="tab:purple", label="Sigmoid  P(pass)")
plt.scatter(X2, y2, color="tab:orange", zorder=3, label="Training data")
plt.axhline(0.5, ls="--", color="gray", lw=1)
plt.xlabel("Hours Studied"); plt.ylabel("Probability of Pass")
plt.title("Logistic Regression"); plt.grid(alpha=.3); plt.legend(); plt.tight_layout()
plt.savefig("outputs/exp02_logistic.png", dpi=150)
