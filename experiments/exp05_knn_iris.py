import os
"""Experiment 5: K-Nearest Neighbour classification of the Iris data set."""
import numpy as np
from collections import Counter
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from sklearn.datasets import load_iris
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.neighbors import KNeighborsClassifier
from sklearn.metrics import accuracy_score, classification_report, confusion_matrix
iris = load_iris()
X, y = iris.data, iris.target
names = iris.target_names
X_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.3, random_state=42, stratify=y)
scaler = StandardScaler().fit(X_tr)
X_tr_s, X_te_s = scaler.transform(X_tr), scaler.transform(X_te)
print("Training samples:", len(X_tr), "  Test samples:", len(X_te))
def knn_predict(X_train, y_train, x, k):
    d = np.sqrt(((X_train - x) ** 2).sum(axis=1))      # Euclidean distance
    nearest = np.argsort(d)[:k]
    return Counter(y_train[nearest]).most_common(1)[0][0]
K = 5
pred = np.array([knn_predict(X_tr_s, y_tr, x, K) for x in X_te_s])
print(f"\nFrom-scratch KNN (k={K})")
print("Accuracy score:", round(accuracy_score(y_te, pred), 4))
print("Correct predictions:", (pred == y_te).sum(), "/", len(y_te))
wrong = np.where(pred != y_te)[0]
for i in wrong:

    print(f"  Wrong: sample {i} actual={names[y_te[i]]} predicted={names[pred[i]]}")
knn = KNeighborsClassifier(n_neighbors=K).fit(X_tr_s, y_tr)
sk = knn.predict(X_te_s)
print(f"\nscikit-learn KNeighborsClassifier (k={K})")
print("Score (accuracy):", round(knn.score(X_te_s, y_te), 4))
print("Same predictions as scratch model:", bool((sk == pred).all()))
print("\nConfusion matrix:\n", confusion_matrix(y_te, sk))
print("\nClassification report:\n", classification_report(y_te, sk, target_names=names, digits=3))
print("Accuracy for different k:")
ks = list(range(1, 26, 2))
accs = []
for k in ks:
    a = KNeighborsClassifier(n_neighbors=k).fit(X_tr_s, y_tr).score(X_te_s, y_te)
    accs.append(a)
print("  " + "  ".join(f"k={k}:{a:.3f}" for k, a in zip(ks, accs)))
sample = [[5.1, 3.5, 1.4, 0.2]]
print("\nNew flower", sample[0], "->", names[knn.predict(scaler.transform(sample))[0]])
fig, ax = plt.subplots(1, 2, figsize=(10, 4))
ax[0].plot(ks, accs, marker="o")
ax[0].set_xlabel("k (number of neighbours)"); ax[0].set_ylabel("Test accuracy")
ax[0].set_title("Accuracy vs k"); ax[0].grid(alpha=.3)
for c, col in zip(range(3), ["tab:blue", "tab:orange", "tab:green"]):
    m = y_te == c
    ax[1].scatter(X_te[m, 2], X_te[m, 3], c=col, label=names[c], edgecolor="k", s=40)
ax[1].scatter(X_te[wrong, 2], X_te[wrong, 3], s=160, facecolor="none", edgecolor="red",
              lw=2, label="misclassified")
ax[1].set_xlabel("Petal length (cm)"); ax[1].set_ylabel("Petal width (cm)")
ax[1].set_title("Test set (k=5)"); ax[1].legend()
plt.tight_layout(); os.makedirs("outputs", exist_ok=True)
plt.savefig("outputs/exp05_knn.png", dpi=150)
