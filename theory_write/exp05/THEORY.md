# Experiment No. 05 — K-Nearest Neighbour Algorithm to Classify the Iris Data Set with Score
**Course Outcomes:** CO2

## 1. Aim
To implement the **K-Nearest Neighbour (KNN)** algorithm to classify the Iris data set and calculate the score (accuracy) of the model.

## 2. Theory
**KNN** is a non-parametric, **lazy learning** algorithm: it stores the training data and does no work until a query arrives. To classify a point it finds the `k` closest training points and returns the most common class among them.

$$d(x, z) = \sqrt{\sum_i (x_i - z_i)^2}, \qquad \hat{y} = \text{mode}\{ y_j : x_j \text{ among the } k \text{ nearest neighbours} \}$$

The **Iris** data set has 150 flowers of three species (`setosa`, `versicolor`, `virginica`) with four features: sepal length, sepal width, petal length, and petal width. `70%` is used for training and `30%` for testing.

> **Choosing k:** A small `k` gives a noisy, over-fitted boundary; a large `k` smooths the boundary but may under-fit. An odd `k` avoids ties in binary problems.

## 3. Algorithm
1. Load the Iris data set and split it into training (70%) and test (30%) sets.
2. Standardise the features with `StandardScaler` (fit on training data only).
3. For each test point compute its distance to every training point.
4. Select the `k = 5` nearest points and take a majority vote.
5. Calculate accuracy score, confusion matrix, and classification report.
6. Repeat for different `k` values and plot accuracy vs `k`.

## 4. Program (`experiments/exp05_knn_iris.py`)
```python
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
print("Training samples:", len(X_tr), " Test samples:", len(X_te))


def knn_predict(X_train, y_train, x, k):
    d = np.sqrt(((X_train - x) ** 2).sum(axis=1))  # Euclidean distance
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
plt.tight_layout(); plt.savefig("outputs/exp05_knn.png", dpi=150)
```

## 5. Output
```text
Training samples: 105  Test samples: 45

From-scratch KNN (k=5)
Accuracy score: 0.9111
Correct predictions: 41 / 45
  Wrong: sample 2 actual=virginica predicted=versicolor
  Wrong: sample 24 actual=virginica predicted=versicolor
  Wrong: sample 30 actual=virginica predicted=versicolor
  Wrong: sample 42 actual=virginica predicted=versicolor

scikit-learn KNeighborsClassifier (k=5)
Score (accuracy): 0.9111
Same predictions as scratch model: True

Confusion matrix:
 [[15  0  0]
  [ 0 15  0]
  [ 0  4 11]]

Accuracy for different k:
  k=1:0.933  k=3:0.911  k=5:0.911  k=7:0.933  k=9:0.956  k=11:0.956  k=13:0.933  ...
New flower [5.1, 3.5, 1.4, 0.2] -> setosa
```
- **Plot generated:** `outputs/exp05_knn.png`

## 6. Result / Observations
- With `k = 5` the model scores `0.911` (`41` of `45` test flowers correct); from-scratch and scikit-learn versions give identical predictions.
- `setosa` is classified perfectly; all 4 errors are `virginica` predicted as `versicolor`, where the two species overlap.
- The best accuracy (`0.956`) occurs at `k = 9` and `11`; very large `k` ($\ge 21$) reduces accuracy.

## 7. Viva Questions
- **Q1. Why is KNN called a lazy learner?**
  It does not build a model during training; all computation happens at prediction time.
- **Q2. Why is feature scaling necessary for KNN?**
  Distance is dominated by features with large ranges unless all features are on the same scale.
- **Q3. How do you choose `k`?**
  By cross-validation or by plotting accuracy against `k`; usually an odd value near the best accuracy.
- **Q4. What distance measures can KNN use?**
  Euclidean, Manhattan, Minkowski, cosine, and Hamming distance.

## 8. Conclusion
The K-Nearest Neighbour algorithm was implemented from scratch and with scikit-learn on the Iris data set. It achieved an accuracy score of `0.911` at `k = 5` and up to `0.956` at `k = 9`, showing that the choice of `k` affects performance.
