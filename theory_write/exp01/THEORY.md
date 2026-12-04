# Experiment No. 01 — Candidate-Elimination Algorithm for Concept Learning
**Course Outcomes:** CO1, CO3

## 1. Aim
To implement the **Candidate-Elimination** algorithm and show how it learns the version space of a target concept from a set of training examples.

## 2. Theory
**Concept learning** is the task of inferring a Boolean-valued function from training examples. A hypothesis is a vector of constraints, one per attribute: a specific value (e.g. `Sunny`), `?` (any value is acceptable), or `Ø` (no value is acceptable).

The **Candidate-Elimination** algorithm (Mitchell, 1997) computes the **version space** — the set of all hypotheses consistent with the training data — without listing every hypothesis. It stores only two boundaries:
- **S (specific boundary):** the most specific hypotheses consistent with the data. Initially `S = <Ø, Ø, Ø, Ø>`.
- **G (general boundary):** the most general hypotheses consistent with the data. Initially `G = {<?, ?, ?, ?>}`.

> **Key Idea:** Positive examples move S *up* (generalise); negative examples move G *down* (specialise). Every hypothesis lying between S and G is consistent with all examples.

### Training Data (*EnjoySport* Concept)
| Ex. | Sky | Temperature | Humidity | Wind | EnjoySport |
| :-: | :--- | :--- | :--- | :--- | :-: |
| 1 | Sunny | Warm | Normal | Strong | Yes |
| 2 | Sunny | Warm | High | Strong | Yes |
| 3 | Rainy | Cold | High | Strong | No |
| 4 | Sunny | Warm | High | Weak | Yes |

## 3. Algorithm
1. Initialise `S` to the most specific hypothesis and `G` to the most general hypothesis.
2. For each **positive** example `x`: remove from `G` every hypothesis that does not cover `x`; generalise `S` minimally so that it covers `x` (replace a mismatching value by `?`).
3. For each **negative** example `x`: remove from `S` any hypothesis that covers `x`; replace every `g` in `G` that covers `x` by its minimal specialisations that exclude `x` and are still more general than `S`.
4. A specialisation is made only on attributes where `S` holds a specific value different from `x` — never where `S` is `?`, otherwise the new hypothesis would still cover `x`.
5. Remove from `G` any hypothesis that is less general than another member of `G`.
6. After all examples, output `S` and `G`; together they bound the version space.

## 4. Program (`experiments/exp01_candidate_elimination.py`)
```python
"""Experiment 1: Candidate-Elimination algorithm (EnjoySport concept)."""
import pandas as pd

data = pd.DataFrame([
    ['Sunny', 'Warm', 'Normal', 'Strong', 'Yes'],
    ['Sunny', 'Warm', 'High',   'Strong', 'Yes'],
    ['Rainy', 'Cold', 'High',   'Strong', 'No'],
    ['Sunny', 'Warm', 'High',   'Weak',   'Yes'],
], columns=['Sky', 'Temperature', 'Humidity', 'Wind', 'EnjoySport'])

attributes = ['Sky', 'Temperature', 'Humidity', 'Wind']
n = len(attributes)


def covers(h, x):
    """True if hypothesis h classifies example x as positive."""
    return all(a == '?' or a == b for a, b in zip(h, x))


def more_general(h1, h2):
    """True if h1 is more general than or equal to h2."""
    return all(a == '?' or (a == b and b != 'Ø') or b == 'Ø' for a, b in zip(h1, h2))


S = ['Ø'] * n
G = [['?'] * n]
print("Initial  S0 =", S)
print("Initial  G0 =", G)
print()

for k, row in data.iterrows():
    x = row[attributes].tolist()
    target = row['EnjoySport']
    print(f"Example {k + 1}: {x} -> {target}")

    if target == 'Yes':                         # positive example
        G = [g for g in G if covers(g, x)]      # drop g that miss x
        for i in range(n):                      # minimal generalisation of S
            if S[i] == 'Ø':
                S[i] = x[i]
            elif S[i] != x[i]:
                S[i] = '?'
    else:                                       # negative example
        if covers(S, x):
            S = ['Ø'] * n                       # S is inconsistent
        new_G = []
        for g in G:
            if not covers(g, x):
                new_G.append(g)
                continue
            for i in range(n):                  # minimal specialisations of g
                # only specialise with S's value, and only where S is specific
                if g[i] == '?' and S[i] not in ('Ø', '?') and S[i] != x[i]:
                    h = g.copy()
                    h[i] = S[i]
                    new_G.append(h)
        # keep only maximally general members
        G = [g for g in new_G
             if not any(o != g and more_general(o, g) for o in new_G)]

    print("  S =", S)
    print("  G =", G)
    print()

print("Final Specific Boundary S:", S)
print("Final General Boundary  G:", G)

ok = all(covers(S, r[attributes].tolist()) == (r['EnjoySport'] == 'Yes')
         for _, r in data.iterrows())
ok &= all(not covers(g, r[attributes].tolist())
          for g in G for _, r in data.iterrows() if r['EnjoySport'] == 'No')
print("Version space consistent with all training examples:", ok)
```

## 5. Output
```text
Initial  S0 = ['Ø', 'Ø', 'Ø', 'Ø']
Initial  G0 = [['?', '?', '?', '?']]

Example 1: ['Sunny', 'Warm', 'Normal', 'Strong'] -> Yes
  S = ['Sunny', 'Warm', 'Normal', 'Strong']
  G = [['?', '?', '?', '?']]

Example 2: ['Sunny', 'Warm', 'High', 'Strong'] -> Yes
  S = ['Sunny', 'Warm', '?', 'Strong']
  G = [['?', '?', '?', '?']]

Example 3: ['Rainy', 'Cold', 'High', 'Strong'] -> No
  S = ['Sunny', 'Warm', '?', 'Strong']
  G = [['Sunny', '?', '?', '?'], ['?', 'Warm', '?', '?']]

Example 4: ['Sunny', 'Warm', 'High', 'Weak'] -> Yes
  S = ['Sunny', 'Warm', '?', '?']
  G = [['Sunny', '?', '?', '?'], ['?', 'Warm', '?', '?']]

Final Specific Boundary S: ['Sunny', 'Warm', '?', '?']
Final General Boundary  G: [['Sunny', '?', '?', '?'], ['?', 'Warm', '?', '?']]
Version space consistent with all training examples: True
```

## 6. Result / Observations
| After example | S boundary | G boundary |
| :--- | :--- | :--- |
| Initial | `<Ø, Ø, Ø, Ø>` | `{<?, ?, ?, ?>}` |
| 1 (+) | `<Sunny, Warm, Normal, Strong>` | `{<?, ?, ?, ?>}` |
| 2 (+) | `<Sunny, Warm, ?, Strong>` | `{<?, ?, ?, ?>}` |
| 3 (−) | `<Sunny, Warm, ?, Strong>` | `{<Sunny, ?, ?, ?>, <?, Warm, ?, ?>}` |
| 4 (+) | `<Sunny, Warm, ?, ?>` | `{<Sunny, ?, ?, ?>, <?, Warm, ?, ?>}` |

The negative example (`Rainy`, `Cold`) specialises `G` only on `Sky` and `Temperature`, because `Humidity` is already `?` in `S`. The final version space is bounded by `S = <Sunny, Warm, ?, ?>` and `G = {<Sunny, ?, ?, ?>, <?, Warm, ?, ?>}`, consistent with all four training examples.

## 7. Viva Questions
- **Q1. What is Candidate-Elimination?**
  A concept-learning algorithm that finds all hypotheses consistent with the training examples by maintaining the `S` and `G` boundaries.
- **Q2. What are S and G?**
  `S` is the set of maximally specific consistent hypotheses; `G` is the set of maximally general consistent hypotheses.
- **Q3. What is a version space?**
  The subset of the hypothesis space that is consistent with every observed training example.
- **Q4. What do `?` and `Ø` mean?**
  `?` accepts any value of the attribute; `Ø` accepts no value and represents the most specific constraint.

## 8. Conclusion
The Candidate-Elimination algorithm was implemented successfully. It learned the version space of the *EnjoySport* concept, showing how positive examples generalise the `S` boundary and negative examples specialise the `G` boundary until both describe all hypotheses consistent with the data.
