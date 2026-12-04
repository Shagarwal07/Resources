# Experiment No. 02 — Linear Regression and Logistic Regression
**Course Outcomes:** CO1

## 1. Aim
To write a program to implement **Linear Regression** (for predicting a continuous value) and **Logistic Regression** (for binary classification) using Python.

## 2. Theory
**Part A — Linear Regression** is a supervised algorithm that predicts a continuous output by fitting the best straight line through the data. Parameters are chosen to minimise the sum of squared errors.
- Equation: $\hat{y} = m x + c$ (multiple features: $\hat{y} = b_0 + b_1 x_1 + \dots + b_n x_n$)
- Normal equation: $\theta = (X^T X)^{-1} X^T y$
- $\text{MSE} = \frac{1}{n}\sum (y - \hat{y})^2$, $\quad R^2 = 1 - \frac{\sum (y - \hat{y})^2}{\sum (y - \bar{y})^2}$

**Part B — Logistic Regression** is a classification algorithm. It computes a linear score $z = wx + b$ and passes it through the sigmoid function to obtain the probability of class 1. If probability $\ge 0.5$, the sample is assigned to class 1. It is trained by minimising log-loss (cross-entropy).
- Sigmoid: $\sigma(z) = \frac{1}{1 + e^{-z}}$

| Feature | Linear Regression | Logistic Regression |
| :--- | :--- | :--- |
| Task | Regression | Classification |
| Output | Continuous value | Class label / probability (0 to 1) |
| Function | Linear equation | Sigmoid of a linear equation |
| Loss | Mean squared error | Log-loss (cross-entropy) |
| Example | Predict marks / salary | Predict pass / fail |

## 3. Algorithm / Steps
1. Import `numpy`, `matplotlib`, and the models from `sklearn.linear_model`.
2. Create the feature matrix `X` (hours studied) and target `y` (marks for Part A, pass/fail for Part B).
3. Create a `LinearRegression()` model, train it with `fit(X, y)`, and predict with `predict()`.
4. Evaluate the regression with `MSE` and `R²`; verify the coefficients with the normal equation; save the fitted plot.
5. Create a `LogisticRegression()` model, train it, and predict classes and probabilities.
6. Evaluate the classifier with accuracy and a confusion matrix; save the sigmoid curve plot.

## 4. Program (`experiments/exp02_linear_logistic_regression.py`)
```python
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

print("Slope (m)      :", round(lin.coef_[0], 4))
print("Intercept (c)  :", round(lin.intercept_, 4))
print("Equation       : marks = %.2f * hours + %.2f" % (lin.coef_[0], lin.intercept_))
print("Predicted marks for 6 hours:", round(lin.predict([[6]])[0], 2))
print("MSE            :", round(mean_squared_error(y, y_hat), 4))
print("R2             :", round(r2_score(y, y_hat), 4))

Xb = np.c_[np.ones(len(X)), X]
theta = np.linalg.inv(Xb.T @ Xb) @ Xb.T @ y
print("Normal-equation check (c, m):", np.round(theta, 4))

plt.figure(figsize=(6, 4))
plt.scatter(X, y, color="tab:blue", label="Actual marks", zorder=3)
xs = np.linspace(0.5, 6.5, 50).reshape(-1, 1)
plt.plot(xs, lin.predict(xs), color="tab:red", label="Regression line")
plt.scatter([6], lin.predict([[6]]), marker="*", s=180, color="tab:green",
            label="Prediction (6 h)", zorder=4)
plt.xlabel("Hours Studied"); plt.ylabel("Marks"); plt.title("Linear Regression")
plt.grid(alpha=.3); plt.legend(); plt.tight_layout()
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
print("Weight w :", round(log.coef_[0][0], 4), " Bias b :", round(log.intercept_[0], 4))
print("Decision boundary (P = 0.5) at hours =", round(-log.intercept_[0] / log.coef_[0][0], 3))
print("Accuracy :", accuracy_score(y2, y_pred))
print("Confusion Matrix:")
print(confusion_matrix(y2, y_pred))

plt.figure(figsize=(6, 4))
xs = np.linspace(0, 7, 200).reshape(-1, 1)
plt.plot(xs, log.predict_proba(xs)[:, 1], color="tab:purple", label="Sigmoid P(pass)")
plt.scatter(X2, y2, color="tab:orange", zorder=3, label="Training data")
plt.axhline(0.5, ls="--", color="gray", lw=1)
plt.xlabel("Hours Studied"); plt.ylabel("Probability of Pass")
plt.title("Logistic Regression"); plt.grid(alpha=.3); plt.legend(); plt.tight_layout()
plt.savefig("outputs/exp02_logistic.png", dpi=150)
```

## 5. Output
```text
PART A - LINEAR REGRESSION (hours studied -> marks)
Slope (m)      : 9.0
Intercept (c)  : 24.0
Equation       : marks = 9.00 * hours + 24.00
Predicted marks for 6 hours: 78.0
MSE            : 2.0
R2             : 0.9878
Normal-equation check (c, m): [24.  9.]

PART B - LOGISTIC REGRESSION (hours studied -> pass/fail)
Predicted classes : [0 0 0 1 1 1]
P(fail), P(pass) for 4.5 h: [0.2459 0.7541]
Weight w : 1.1207  Bias b : -3.9223
Decision boundary (P = 0.5) at hours = 3.5
Accuracy : 1.0
Confusion Matrix:
[[3 0]
 [0 3]]
```
- **Plots generated:** `outputs/exp02_linear.png`, `outputs/exp02_logistic.png`

## 6. Result / Observations
- Linear model learned `marks = 9 × hours + 24`; predicted marks for 6 hours = `78`. `MSE = 2.0` and `R² = 0.988`, so the line explains about 98.8% of the variation. The normal equation gives identical coefficients.
- Logistic model classified all six training samples correctly (`accuracy = 1.0`, confusion matrix `[[3, 0], [0, 3]]`). The decision boundary is at `3.5` hours, and 4.5 hours has a 75.4% probability of passing.

## 7. Viva Questions
- **Q1. What is Linear Regression?**
  A supervised learning algorithm that predicts a continuous output by fitting a linear relation between input and output.
- **Q2. What is Logistic Regression?**
  A supervised classification algorithm that models the probability of a class using the sigmoid function.
- **Q3. What is the sigmoid function?**
  $\sigma(z) = 1/(1 + e^{-z})$; it maps any real number to the range $(0, 1)$.
- **Q4. Difference between `predict()` and `predict_proba()`?**
  `predict()` returns the class label; `predict_proba()` returns the probability of every class.

## 8. Conclusion
Linear Regression and Logistic Regression were implemented successfully. Linear regression predicted continuous marks with $R^2 = 0.988$, and logistic regression classified pass/fail with 100% accuracy on the sample data, demonstrating the difference between regression and classification.
