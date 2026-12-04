# Experiment No. 03 — ID3 Algorithm for Boolean-Valued Functions using a Decision Tree
**Course Outcomes:** CO2, CO3

## 1. Aim
To implement the **ID3 algorithm** for learning Boolean-valued functions and classify training examples by searching through the space of decision trees.

## 2. Theory
A **decision tree** classifies an instance by testing attributes from the root to a leaf. **ID3** (Iterative Dichotomiser 3, Quinlan 1986) builds the tree top-down: at every node it chooses the attribute that best separates the examples, measured by **information gain**, and recurses on each branch.

$$\text{Entropy}(S) = -\sum p_i \log_2 p_i$$
$$\text{Gain}(S, A) = \text{Entropy}(S) - \sum_{v \in \text{Values}(A)} \frac{|S_v|}{|S|} \cdot \text{Entropy}(S_v)$$

Entropy is `0` for a pure set and `1` for an evenly split Boolean set. The *PlayTennis* data set (14 examples, 9 Yes / 5 No) with attributes `Outlook`, `Temperature`, `Humidity`, and `Wind` is used.

> **Inductive bias:** ID3 prefers shorter trees, placing attributes with high information gain near the root.

## 3. Algorithm
1. If all examples have the same label, return a leaf with that label.
2. If no attributes remain, return a leaf with the majority label.
3. Otherwise compute `Gain(S, A)` for every remaining attribute and select the attribute `A` with the highest gain.
4. Create a node for `A`; for each value `v` of `A`, create a branch with the subset `S_v`.
5. Recursively call ID3 on every subset with `A` removed from the attribute list.
6. Return the tree; classify new samples by following the branches from the root.

## 4. Program (`experiments/exp03_id3_decision_tree.py`)
```python
"""Experiment 3: ID3 decision tree for a Boolean-valued function (PlayTennis)."""
import math
from collections import Counter
import pandas as pd

data = pd.DataFrame([
    ['Sunny',    'Hot',  'High',   'Weak',   'No'],
    ['Sunny',    'Hot',  'High',   'Strong', 'No'],
    ['Overcast', 'Hot',  'High',   'Weak',   'Yes'],
    ['Rain',     'Mild', 'High',   'Weak',   'Yes'],
    ['Rain',     'Cool', 'Normal', 'Weak',   'Yes'],
    ['Rain',     'Cool', 'Normal', 'Strong', 'No'],
    ['Overcast', 'Cool', 'Normal', 'Strong', 'Yes'],
    ['Sunny',    'Mild', 'High',   'Weak',   'No'],
    ['Sunny',    'Cool', 'Normal', 'Weak',   'Yes'],
    ['Rain',     'Mild', 'Normal', 'Weak',   'Yes'],
    ['Sunny',    'Mild', 'Normal', 'Strong', 'Yes'],
    ['Overcast', 'Mild', 'High',   'Strong', 'Yes'],
    ['Overcast', 'Hot',  'Normal', 'Weak',   'Yes'],
    ['Rain',     'Mild', 'High',   'Strong', 'No'],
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
    if labels.nunique() == 1:                  # pure node -> leaf
        return labels.iloc[0]
    if not attrs:                              # no attribute left -> majority
        return labels.mode()[0]
    gains = {a: info_gain(df, a) for a in attrs}
    best = max(gains, key=gains.get)
    print("  " * depth + f"Gains at depth {depth}: " +
          ", ".join(f"{a}={g:.4f}" for a, g in gains.items()) + f" -> split on {best}")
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
        show(sub, indent + "  ")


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
```

## 5. Output
```text
Entropy of full data set S: 0.9403
Gains at depth 0: Outlook=0.2467, Temperature=0.0292, Humidity=0.1518, Wind=0.0481 -> split on Outlook
  Gains at depth 1: Temperature=0.0200, Humidity=0.0200, Wind=0.9710 -> split on Wind
  Gains at depth 1: Temperature=0.5710, Humidity=0.9710, Wind=0.0200 -> split on Humidity

Learned decision tree:
[Outlook = Overcast]
  -> Yes
[Outlook = Rain]
  [Wind = Strong]
    -> No
  [Wind = Weak]
    -> Yes
[Outlook = Sunny]
  [Humidity = High]
    -> No
  [Humidity = Normal]
    -> Yes

Training accuracy: 1.0
New sample: {'Outlook': 'Sunny', 'Temperature': 'Cool', 'Humidity': 'High', 'Wind': 'Strong'}
Prediction (PlayTennis): No
```

## 6. Result / Observations
| Attribute | Information gain at root |
| :--- | :--- |
| Outlook | **0.2467 (selected)** |
| Humidity | 0.1518 |
| Wind | 0.0481 |
| Temperature | 0.0292 |

`Outlook` has the highest gain and becomes the root. `Overcast` is pure (`Yes`); the `Sunny` branch splits on `Humidity` and the `Rain` branch on `Wind`, each with gain `0.971`. The tree classifies all 14 training examples correctly and predicts `No` for `<Sunny, Cool, High, Strong>`. `Temperature` is never used, showing that ID3 ignores irrelevant attributes.

## 7. Viva Questions
- **Q1. What is entropy?**
  A measure of impurity or uncertainty of a set of examples; `0` for a pure set.
- **Q2. What is information gain?**
  The expected reduction in entropy obtained by splitting the data on an attribute.
- **Q3. Why is ID3 called greedy?**
  It picks the best attribute at each node without backtracking, so it can reach a locally optimal tree.
- **Q4. What is overfitting in decision trees and how is it handled?**
  The tree fits noise in the training data; it is reduced by pruning, limiting depth, or setting minimum samples per leaf.

## 8. Conclusion
The ID3 algorithm was implemented from scratch. Using entropy and information gain it learned a compact decision tree for *PlayTennis* (`Outlook -> Humidity / Wind`) that classifies all training examples correctly and can classify unseen samples.
