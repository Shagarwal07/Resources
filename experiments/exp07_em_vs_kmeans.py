import os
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
y = iris.target          # used ONLY to evaluate the clusters, never to train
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
print("  Iterations      :", km.n_iter_)
print("  Inertia (SSE)   :", round(km.inertia_, 3))
print("  Cluster sizes   :", np.bincount(km_labels))
print("EM / Gaussian Mixture Model")
print("  Converged       :", gmm.converged_, " in", gmm.n_iter_, "iterations")
print("  Log-likelihood  :", round(gmm.score(X) * len(X), 3))
print("  Mixing weights  :", np.round(gmm.weights_, 3))
print("  Cluster sizes   :", np.bincount(em_labels))
print("  Soft assignment of sample 70 :", np.round(probs[70], 3))
print("\nComparison (true species used only for evaluation)")
print(f"{'Metric':28s}{'K-Means':>10s}{'EM (GMM)':>10s}")
print(f"{'Adjusted Rand Index':28s}{adjusted_rand_score(y, km_labels):10.4f}{adjusted_rand_score(y, 
em_labels):10.4f}")
print(f"{'Silhouette score':28s}{silhouette_score(X, km_labels):10.4f}{silhouette_score(X, em_labels):10.4f}")
print(f"{'Accuracy (best mapping)':28s}{match_accuracy(y, km_labels):10.4f}{match_accuracy(y, em_labels):10.4f}")
print("\nK-Means vs species:\n", confusion_matrix(y, km_labels))
print("EM vs species:\n", confusion_matrix(y, em_labels))
P = PCA(n_components=2).fit_transform(X)
fig, ax = plt.subplots(1, 3, figsize=(13, 4))
for a, lab, t in zip(ax, [y, km_labels, em_labels], ["True species", "K-Means clusters", "EM (GMM) clusters"]):
    a.scatter(P[:, 0], P[:, 1], c=lab, cmap="viridis", s=25, edgecolor="k", lw=.3)
    a.set_title(t); a.set_xlabel("PC 1"); a.set_ylabel("PC 2")
plt.tight_layout(); os.makedirs("outputs", exist_ok=True)
plt.savefig("outputs/exp07_clusters.png", dpi=150)
