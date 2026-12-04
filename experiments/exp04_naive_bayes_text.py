import os
"""Experiment 4: Multinomial Naive Bayes for classifying text documents."""
import math
import re
from collections import Counter, defaultdict
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from sklearn.feature_extraction.text import CountVectorizer
from sklearn.naive_bayes import MultinomialNB
from sklearn.metrics import (
    accuracy_score, precision_score, recall_score, confusion_matrix,
    ConfusionMatrixDisplay
)
train = [
    ("the team won the football match in the final minute", "sports"),
    ("the striker scored two goals and the crowd cheered", "sports"),
    ("india won the cricket series after a great batting display", "sports"),
    ("the coach praised the players after the tennis tournament", "sports"),
    ("the olympic athlete broke the world record in the race", "sports"),
    ("the bowler took five wickets in the test match", "sports"),
    ("the new smartphone has a faster processor and better camera", "tech"),
    ("the company released a software update to fix security bugs", "tech"),
    ("machine learning models need a lot of data and computing power", "tech"),
    ("the laptop battery lasts ten hours with the new chip", "tech"),
    ("developers use python to build artificial intelligence apps", "tech"),
    ("the cloud server stores data and runs the web application", "tech"),
]
test = [
    ("the players scored in the second half of the match", "sports"),
    ("the new chip makes the computer and phone faster", "tech"),
    ("the cricket team won the world cup final", "sports"),
    ("the software uses machine learning on cloud data", "tech"),
    ("the athlete won a gold medal in the race", "sports"),
    ("the security update fixes bugs in the laptop software", "tech"),

]
def tokens(text):
    return re.findall(r"[a-z]+", text.lower())
class NaiveBayesText:
    def fit(self, docs, labels):
        self.classes = sorted(set(labels))
        self.prior = {c: labels.count(c) / len(labels) for c in self.classes}
        self.counts = defaultdict(Counter)
        for d, c in zip(docs, labels):
            self.counts[c].update(tokens(d))
        self.vocab = set(w for c in self.classes for w in self.counts[c])
        self.total = {c: sum(self.counts[c].values()) for c in self.classes}
        return self
    def log_posterior(self, doc):
        V = len(self.vocab)
        scores = {}
        for c in self.classes:
            s = math.log(self.prior[c])
            for w in tokens(doc):
                if w in self.vocab:     # Laplace (add-one) smoothing
                    s += math.log((self.counts[c][w] + 1) / (self.total[c] + V))
            scores[c] = s
        return scores
    def predict(self, docs):
        out = []
        for d in docs:
            sc = self.log_posterior(d)
            out.append(max(sc, key=sc.get))
        return out
Xtr, ytr = [d for d, _ in train], [c for _, c in train]
Xte, yte = [d for d, _ in test], [c for _, c in test]
nb = NaiveBayesText().fit(Xtr, ytr)
print("Classes:", nb.classes, "  Priors:", nb.prior)
print("Vocabulary size:", len(nb.vocab))
print("Words per class:", nb.total)
print()
pred = nb.predict(Xte)
print(f"{'Test document':55s} {'Actual':8s} Predicted")
for d, a, p in zip(Xte, yte, pred):
    print(f"{d:55s} {a:8s} {p}")
print()
print("From-scratch Naive Bayes")
print("  Accuracy :", round(accuracy_score(yte, pred), 4))
print("  Precision:", round(precision_score(yte, pred, pos_label="sports"), 4))
print("  Recall   :", round(recall_score(yte, pred, pos_label="sports"), 4))
print("  Confusion matrix (rows = actual sports, tech):")
print(confusion_matrix(yte, pred, labels=["sports", "tech"]))
# comparison with scikit-learn's MultinomialNB
vec = CountVectorizer()
clf = MultinomialNB(alpha=1.0).fit(vec.fit_transform(Xtr), ytr)
sk_pred = clf.predict(vec.transform(Xte))
print()
print("scikit-learn MultinomialNB accuracy:", round(accuracy_score(yte, sk_pred), 4))
print("Predictions identical to scratch model:", list(sk_pred) == pred)
new_doc = "python code runs on a fast computer"
print()
print("New document:", repr(new_doc))
print("Log-posteriors:", {c: round(v, 3) for c, v in nb.log_posterior(new_doc).items()})
print("Predicted class:", nb.predict([new_doc])[0])
ConfusionMatrixDisplay(confusion_matrix(yte, pred, labels=["sports", "tech"]),
                       display_labels=["sports", "tech"]).plot(cmap="Blues", colorbar=False)
plt.title("Naive Bayes - Confusion Matrix"); plt.tight_layout()
os.makedirs("outputs", exist_ok=True)
plt.savefig("outputs/exp04_confusion.png", dpi=150)
