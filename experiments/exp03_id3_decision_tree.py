"""Experiment 3: ID3 decision tree for a Boolean-valued function (PlayTennis)."""
import math
from collections import Counter
import pandas as pd
data = pd.DataFrame([
    ['Sunny', 'Hot', 'High', 'Weak', 'No'],
    ['Sunny', 'Hot', 'High', 'Strong', 'No'],
    ['Overcast', 'Hot', 'High', 'Weak', 'Yes'],
    ['Rain', 'Mild', 'High', 'Weak', 'Yes'],
    ['Rain', 'Cool', 'Normal', 'Weak', 'Yes'],
    ['Rain', 'Cool', 'Normal', 'Strong', 'No'],
    ['Overcast', 'Cool', 'Normal', 'Strong', 'Yes'],
    ['Sunny', 'Mild', 'High', 'Weak', 'No'],
    ['Sunny', 'Cool', 'Normal', 'Weak', 'Yes'],
    ['Rain', 'Mild', 'Normal', 'Weak', 'Yes'],
    ['Sunny', 'Mild', 'Normal', 'Strong', 'Yes'],
    ['Overcast', 'Mild', 'High', 'Strong', 'Yes'],
    ['Overcast', 'Hot', 'Normal', 'Weak', 'Yes'],
    ['Rain', 'Mild', 'High', 'Strong', 'No'],
], columns=['Outlook', 'Temperature', 'Humidity', 'Wind', 'PlayTennis'])
TARGET = 'PlayTennis'
def entropy(labels):
    total = len(labels)
    return -sum((c / total) * math.log2(c / total) for c in Counter(labels).values())
def info_gain(df, attr):
    weighted = sum(len(sub) / len(df) * entropy(sub[TARGET])

                   for _, sub in df.groupby(attr))
    return entropy(df[TARGET]) - weighted
def id3(df, attrs, depth=0):
    labels = df[TARGET]
    if labels.nunique() == 1:              # pure node -> leaf
        return labels.iloc[0]
    if not attrs:                          # no attribute left -> majority
        return labels.mode()[0]
    gains = {a: info_gain(df, a) for a in attrs}
    best = max(gains, key=gains.get)
    print("  " * depth + f"Gains at depth {depth}: " +
          ", ".join(f"{a}={g:.4f}" for a, g in gains.items()) + f"  -> split on {best}")
    tree = {best: {}}
    for value, sub in df.groupby(best):
        tree[best][value] = id3(sub, [a for a in attrs if a != best], depth + 1)
    return tree
def show(tree, indent=""):
    if not isinstance(tree, dict):
        print(indent + "-> " + tree)
        return
    attr = next(iter(tree))
    for value, sub in tree[attr].items():
        print(f"{indent}[{attr} = {value}]")
        show(sub, indent + "    ")
def classify(tree, x):
    while isinstance(tree, dict):
        attr = next(iter(tree))
        tree = tree[attr][x[attr]]
    return tree
print("Entropy of full data set S:", round(entropy(data[TARGET]), 4))
attrs = [c for c in data.columns if c != TARGET]
tree = id3(data, attrs)
print("\nLearned decision tree:")
show(tree)
acc = sum(classify(tree, r) == r[TARGET] for _, r in data.iterrows()) / len(data)
print("\nTraining accuracy:", acc)
new = {'Outlook': 'Sunny', 'Temperature': 'Cool', 'Humidity': 'High', 'Wind': 'Strong'}
print("New sample:", new)
print("Prediction (PlayTennis):", classify(tree, new))
