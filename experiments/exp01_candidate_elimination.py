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
    if target == 'Yes':                      # positive example
        G = [g for g in G if covers(g, x)]   # drop g that miss x
        for i in range(n):                   # minimal generalisation of S
            if S[i] == 'Ø':
                S[i] = x[i]
            elif S[i] != x[i]:
                S[i] = '?'
    else:                                    # negative example
        if covers(S, x):
            S = ['Ø'] * n                    # S is inconsistent
        new_G = []
        for g in G:
            if not covers(g, x):
                new_G.append(g)
                continue
            for i in range(n):               # minimal specialisations of g
                # only specialise with S's value, and only where S is specific
                if g[i] == '?' and S[i] not in ('Ø', '?') and S[i] != x[i]:
                    h = g.copy()
                    h[i] = S[i]
                    new_G.append(h)
        # keep only maximally general members
        G = [g for g in new_G
             if not any(o != g and more_general(o, g) for o in new_G)]
    print("   S =", S)
    print("   G =", G)
    print()
print("Final Specific Boundary S:", S)
print("Final General  Boundary G:", G)
# check: every training example is classified correctly by S and by all of G
ok = all(covers(S, r[attributes].tolist()) == (r['EnjoySport'] == 'Yes')
         for _, r in data.iterrows())
ok &= all(not covers(g, r[attributes].tolist())
          for g in G for _, r in data.iterrows() if r['EnjoySport'] == 'No')
print("Version space consistent with all training examples:", ok)
