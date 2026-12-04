# Experiment No. 07 — EM Algorithm and K-Means Clustering on the Same Data Set: A Comparison
**Course Outcomes:** CO3

## 1. Aim
To apply the **EM (Expectation–Maximization)** algorithm to cluster a set of data, apply the **K-Means** algorithm on the same data set, and compare the two algorithms.

## 2. Theory
**K-Means** partitions data into `k` clusters by repeatedly assigning each point to the nearest centroid and moving every centroid to the mean of its points, minimising within-cluster sum of squares. Each point belongs to exactly one cluster (*hard assignment*), and clusters are assumed spherical.

The **EM algorithm** fits a **Gaussian Mixture Model** $p(x) = \sum \pi_k \mathcal{N}(x \mid \mu_k, \Sigma_k)$. It alternates two steps until log-likelihood converges:
- **E-step:** compute the responsibility $\gamma_{ik} =$ probability that point $i$ belongs to component $k$.
- **M-step:** update weights $\pi_k$, means $\mu_k$, and covariance matrices $\Sigma_k$ using these responsibilities.

> **Relation:** K-Means is a special case of EM with equal, spherical covariances and hard 0/1 responsibilities.

| Aspect | K-Means | EM (GMM) |
| :--- | :--- | :--- |
| Assignment | Hard | Soft (probabilities) |
| Cluster shape | Spherical | Elliptical (full covariance) |
| Objective | Minimise SSE | Maximise log-likelihood |
| Speed | Fast | Slower |

## 3. Algorithm
1. Load the Iris data and standardise the four features (labels kept aside only for evaluation).
2. **K-Means:** choose `k = 3` centroids, assign points to the nearest centroid, recompute centroids, repeat until stable.
3. **EM:** initialise three Gaussians; repeat E-step and M-step until log-likelihood stops increasing.
4. Predict cluster labels from both models.
5. Compare the clusterings with `ARI`, `silhouette score`, and best-mapping accuracy.
6. Project the data to 2-D with `PCA` and plot the true species and both clusterings.

## 4. Program (`experiments/exp07_em_vs_kmeans.py`)
```python
"""Experiment 7: EM (Gaussian Mixture) vs K-Means clustering on the same data."""
import numpy as np
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from sklearn.datasets import load_iris
from sklearn.preprocessing import StandardScaler
from sklearn.cluster import KMeans
from sklearn.mixture import GaussianMixture
from sklearn.decomposition import PCA
from sklearn.metrics import adjusted_rand_score, silhouette_score, confusion_matrix
from scipy.optimize import linear_sum_assignment

iris = load_iris()
X = StandardScaler().fit_transform(iris.data)
y = iris.target  # used ONLY to evaluate the clusters, never to train


def match_accuracy(y_true, labels):
    """Best one-to-one mapping between cluster ids and classes."""
    cm = confusion_matrix(y_true, labels)
    r, c = linear_sum_assignment(-cm)
    return cm[r, c].sum() / len(y_true)


km = KMeans(n_clusters=3, n_init=10, random_state=0).fit(X)
km_labels = km.labels_

gmm = GaussianMixture(n_components=3, covariance_type="full", random_state=0).fit(X)
em_labels = gmm.predict(X)
probs = gmm.predict_proba(X)

print("K-Means")
print("  Iterations     :", km.n_iter_)
print("  Inertia (SSE)  :", round(km.inertia_, 3))
print("  Cluster sizes  :", np.bincount(km_labels))
print("EM / Gaussian Mixture Model")
print("  Converged      :", gmm.converged_, " in", gmm.n_iter_, "iterations")
print("  Log-likelihood :", round(gmm.score(X) * len(X), 3))
print("  Mixing weights :", np.round(gmm.weights_, 3))
print("  Cluster sizes  :", np.bincount(em_labels))
print("  Soft assignment of sample 70 :", np.round(probs[70], 3))

print("\nComparison (true species used only for evaluation)")
print(f"{'Metric':28s}{'K-Means':>10s}{'EM (GMM)':>10s}")
print(f"{'Adjusted Rand Index':28s}{adjusted_rand_score(y, km_labels):10.4f}{adjusted_rand_score(y, em_labels):10.4f}")
print(f"{'Silhouette score':28s}{silhouette_score(X, km_labels):10.4f}{silhouette_score(X, em_labels):10.4f}")
print(f"{'Accuracy (best mapping)':28s}{match_accuracy(y, km_labels):10.4f}{match_accuracy(y, em_labels):10.4f}")
print("\nK-Means vs species:\n", confusion_matrix(y, km_labels))
print("EM vs species:\n", confusion_matrix(y, em_labels))

P = PCA(n_components=2).fit_transform(X)
fig, ax = plt.subplots(1, 3, figsize=(13, 4))
for a, lab, t in zip(ax, [y, km_labels, em_labels], ["True species", "K-Means clusters", "EM (GMM) clusters"]):
    a.scatter(P[:, 0], P[:, 1], c=lab, cmap="viridis", s=25, edgecolor="k", lw=.3)
    a.set_title(t); a.set_xlabel("PC 1"); a.set_ylabel("PC 2")
plt.tight_layout(); plt.savefig("outputs/exp07_clusters.png", dpi=150)
```

## 5. Output
```text
K-Means
  Iterations     : 3
  Inertia (SSE)  : 139.82
  Cluster sizes  : [53 50 47]
EM / Gaussian Mixture Model
  Converged      : True  in 19 iterations
  Log-likelihood : -290.539
  Mixing weights : [0.301 0.333 0.366]
  Cluster sizes  : [45 50 55]
  Soft assignment of sample 70 : [0.059 0.    0.941]

Comparison (true species used only for evaluation)
Metric                         K-Means  EM (GMM)
Adjusted Rand Index             0.6201    0.9039
Silhouette score                0.4599    0.3742
Accuracy (best mapping)         0.8333    0.9667
```
- **Plot generated:** `outputs/exp07_clusters.png`

## 6. Result / Comparison
| Metric | K-Means | EM (GMM) |
| :--- | :--- | :--- |
| Adjusted Rand Index | `0.620` | **`0.904`** |
| Accuracy (best label mapping) | `0.833` | **`0.967`** |
| Silhouette score | **`0.460`** | `0.374` |
| Iterations | `3` | `19` |

Both algorithms separate `setosa` perfectly. K-Means mixes `versicolor` and `virginica` (`25` errors) because it assumes spherical clusters of similar size, while EM with full covariance models elongated, overlapping clusters and makes only `5` errors. K-Means scores higher on silhouette because that metric favours compact spherical clusters.

## 7. Viva Questions
- **Q1. What is clustering?**
  Grouping unlabelled data so that points in the same group are more similar to each other than to points in other groups.
- **Q2. What are the E-step and M-step?**
  The E-step computes membership probabilities using current parameters; the M-step re-estimates parameters to maximise expected likelihood.
- **Q3. Difference between hard and soft clustering?**
  Hard clustering assigns each point to one cluster; soft clustering gives a probability of belonging to every cluster.
- **Q4. How do you choose `k`?**
  Using the elbow method (SSE), silhouette score, or BIC/AIC for Gaussian mixtures.

## 8. Conclusion
EM (Gaussian Mixture) and K-Means were applied to the same Iris data. EM produced clusters much closer to the true species (`ARI 0.904` vs `0.620`) because it models cluster shape and gives soft assignments, while K-Means was faster and produced compact spherical clusters.
