import os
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
# ---------- Breast-cancer data set (binary classification) ----------
data = load_breast_cancer()
X, y = data.data, data.target        # 0 = malignant, 1 = benign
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
# ---------- 2-D visualisation: decision boundary on two Iris classes ----------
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
plt.tight_layout(); os.makedirs("outputs", exist_ok=True)
plt.savefig("outputs/exp06_svm.png", dpi=150)
