# Experiment No. 06 — Support Vector Machine Classifier with Confusion Matrix and Model Score
**Course Outcomes:** CO2

## 1. Aim
To write a program to implement a **Support Vector Machine (SVM)** classifier and discuss the confusion matrix and score of the model.

## 2. Theory
An **SVM** finds the hyperplane $w \cdot x + b = 0$ that separates the classes with the **largest margin**. The training points closest to the hyperplane are the **support vectors**; only they determine the boundary. The soft-margin parameter $C$ controls the trade-off between a wide margin and training errors:

$$\text{minimise } \frac{1}{2}\|w\|^2 + C \sum \xi_i \quad \text{subject to } y_i(w \cdot x_i + b) \ge 1 - \xi_i$$

For data that are not linearly separable, the **kernel trick** maps inputs to a higher-dimensional space: linear, polynomial, RBF $K(x, z) = \exp(-\gamma\|x - z\|^2)$, and sigmoid kernels are common.

| Term | Meaning (positive class = benign) |
| :--- | :--- |
| True Positive (TP) | Benign tumour predicted as benign |
| True Negative (TN) | Malignant tumour predicted as malignant |
| False Positive (FP) | Malignant tumour predicted as benign (dangerous miss) |
| False Negative (FN) | Benign tumour predicted as malignant (false alarm) |

$$\text{Accuracy} = \frac{TP+TN}{\text{Total}}, \quad \text{Precision} = \frac{TP}{TP+FP}, \quad \text{Recall} = \frac{TP}{TP+FN}, \quad F_1 = \frac{2PR}{P+R}$$

## 3. Algorithm / Steps
1. Load the Breast Cancer Wisconsin data set (569 samples, 30 features) and split `75% / 25%`.
2. Build a pipeline of `StandardScaler` and `SVC`.
3. Compare the four kernels (`linear`, `poly`, `rbf`, `sigmoid`) on the test set.
4. Train the RBF-kernel SVM and predict the test set.
5. Compute the confusion matrix, accuracy, precision, recall, F1-score, and 5-fold cross-validation score.
6. Visualise a linear SVM hyperplane, margins, and support vectors on two Iris features.

## 4. Program (`experiments/exp06_svm.py`)
```python
"""Experiment 6: Support Vector Machine with confusion matrix and score."""
import numpy as np
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from sklearn.datasets import load_breast_cancer, load_iris
from sklearn.model_selection import train_test_split, cross_val_score
from sklearn.preprocessing import StandardScaler
from sklearn.pipeline import make_pipeline
from sklearn.svm import SVC
from sklearn.metrics import (accuracy_score, precision_score, recall_score, f1_score,
                             confusion_matrix, classification_report, ConfusionMatrixDisplay)

data = load_breast_cancer()
X, y = data.data, data.target  # 0 = malignant, 1 = benign
X_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.25, random_state=42, stratify=y)
print("Breast Cancer Wisconsin:", X.shape[0], "samples,", X.shape[1], "features")

print("\nKernel comparison (test accuracy):")
for kernel in ["linear", "poly", "rbf", "sigmoid"]:
    m = make_pipeline(StandardScaler(), SVC(kernel=kernel, C=1.0)).fit(X_tr, y_tr)
    print(f"  {kernel:8s}: {m.score(X_te, y_te):.4f}")

model = make_pipeline(StandardScaler(), SVC(kernel="rbf", C=1.0, gamma="scale"))
model.fit(X_tr, y_tr)
pred = model.predict(X_te)
cm = confusion_matrix(y_te, pred)
tn, fp, fn, tp = cm.ravel()

print("\nRBF-kernel SVM results")
print("Support vectors per class:", model[-1].n_support_)
print("Confusion matrix (rows = actual malignant, benign):")
print(cm)
print(f"TN={tn}  FP={fp}  FN={fn}  TP={tp}")
print("Accuracy :", round(accuracy_score(y_te, pred), 4))
print("Precision:", round(precision_score(y_te, pred), 4))
print("Recall   :", round(recall_score(y_te, pred), 4))
print("F1-score :", round(f1_score(y_te, pred), 4))
cv = cross_val_score(model, X, y, cv=5)
print("5-fold cross-validation score: %.4f (+/- %.4f)" % (cv.mean(), cv.std()))
print("\nClassification report:\n", classification_report(y_te, pred, target_names=data.target_names, digits=3))

iris = load_iris()
mask = iris.target != 0
X2 = iris.data[mask][:, [2, 3]]
y2 = iris.target[mask]
svm2 = SVC(kernel="linear", C=1.0).fit(X2, y2)

fig, ax = plt.subplots(1, 2, figsize=(11, 4.3))
ConfusionMatrixDisplay(cm, display_labels=data.target_names).plot(ax=ax[0], cmap="Blues", colorbar=False)
ax[0].set_title("SVM (RBF) - Confusion Matrix")
xx, yy = np.meshgrid(np.linspace(2.8, 7.2, 300), np.linspace(0.8, 2.7, 300))
Z = svm2.decision_function(np.c_[xx.ravel(), yy.ravel()]).reshape(xx.shape)
ax[1].contourf(xx, yy, Z > 0, alpha=.15, cmap="coolwarm")
ax[1].contour(xx, yy, Z, levels=[-1, 0, 1], linestyles=["--", "-", "--"], colors="k")
ax[1].scatter(X2[:, 0], X2[:, 1], c=y2, cmap="coolwarm", edgecolor="k", s=30)
sv = svm2.support_vectors_
ax[1].scatter(sv[:, 0], sv[:, 1], s=120, facecolor="none", edgecolor="green", lw=1.5, label="support vectors")
ax[1].set_xlabel("Petal length"); ax[1].set_ylabel("Petal width")
ax[1].set_title("Linear SVM: hyperplane and margins"); ax[1].legend(loc="upper left")
plt.tight_layout(); plt.savefig("outputs/exp06_svm.png", dpi=150)
```

## 5. Output
```text
Breast Cancer Wisconsin: 569 samples, 30 features

Kernel comparison (test accuracy):
  linear  : 0.9860
  poly    : 0.9021
  rbf     : 0.9790
  sigmoid : 0.9510

RBF-kernel SVM results
Support vectors per class: [50 46]
Confusion matrix (rows = actual malignant, benign):
[[52  1]
 [ 2 88]]
TN=52  FP=1  FN=2  TP=88
Accuracy : 0.979
Precision: 0.9888
Recall   : 0.9778
F1-score : 0.9832
5-fold cross-validation score: 0.9736 (+/- 0.0147)
```
- **Plot generated:** `outputs/exp06_svm.png`

## 6. Discussion of Confusion Matrix and Score
- Out of 143 test samples, 140 are correct: `TN = 52`, `TP = 88`, `FP = 1`, `FN = 2`.
- `Accuracy = 140/143 = 0.979`; `Precision = 88/89 = 0.989`; `Recall = 88/90 = 0.978`; `F1 = 0.983`.
- Only one malignant tumour was predicted benign (`FP`) — in medical diagnosis this is the most costly error, so recall of the malignant class (`0.981`) is important.
- The 5-fold cross-validation score of `0.974 ± 0.015` confirms stability; linear (`0.986`) and RBF (`0.979`) perform best while polynomial performs worst (`0.902`).

## 7. Viva Questions
- **Q1. What are support vectors?**
  The training points closest to the decision boundary; they alone define the hyperplane and margin.
- **Q2. What is the kernel trick?**
  Computing inner products in a higher-dimensional feature space through a kernel function without explicitly transforming the data.
- **Q3. What does parameter $C$ control?**
  The penalty on misclassification: large $C$ gives a narrow margin with fewer training errors; small $C$ gives a wider, softer margin.
- **Q4. Why is accuracy alone not enough?**
  On imbalanced data a model can have high accuracy while missing the minority class; precision, recall, and F1 give a fuller picture.

## 8. Conclusion
A Support Vector Machine classifier was implemented on the breast-cancer data set. The RBF-kernel model achieved `97.9%` accuracy with only 3 misclassifications, and the confusion matrix, precision, recall, F1, and cross-validation score confirmed a reliable model.
