# Experiment No. 08 — Artificial Neural Network using the Back-Propagation Algorithm
**Course Outcomes:** CO4

## 1. Aim
To build an **Artificial Neural Network (ANN)** by implementing the **Back-Propagation** algorithm and test it using appropriate data sets.

## 2. Theory
An **ANN** is made of layers of neurons. Each neuron computes a weighted sum of its inputs plus a bias and applies an activation function. A single perceptron cannot learn non-linearly separable functions such as XOR; a network with a hidden layer can.

**Back-propagation** trains the network by propagating the output error backwards and adjusting each weight in the direction that reduces the error (gradient descent):
- **Forward:** $h = \sigma(XW_1 + b_1)$, $\quad o = \sigma(hW_2 + b_2)$, $\quad E = \frac{1}{2}\sum (t - o)^2$
- **Output error:** $\delta_o = (o - t) \cdot o(1 - o)$
- **Hidden error:** $\delta_h = (\delta_o W_2^T) \cdot h(1 - h)$
- **Update:** $W_2 \leftarrow W_2 - \eta h^T \delta_o$, $\quad W_1 \leftarrow W_1 - \eta X^T \delta_h$

> **Sigmoid derivative:** $\sigma'(z) = \sigma(z)(1 - \sigma(z))$, making gradients easy to compute from neuron outputs.

## 3. Algorithm
1. Initialise weights randomly and biases to zero.
2. **Forward pass:** compute hidden and output activations for all training samples.
3. Compute the error between target and output.
4. **Backward pass:** compute $\delta_o$ for the output layer and $\delta_h$ for the hidden layer.
5. Update all weights and biases with learning rate $\eta$.
6. Repeat for the given number of epochs; then test the trained network.

## 4. Program (`experiments/exp08_ann_backprop.py`)
```python
"""Experiment 8: Artificial Neural Network trained with Back-Propagation (NumPy only)."""
import numpy as np
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from sklearn.datasets import load_iris
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.metrics import accuracy_score, confusion_matrix

rng = np.random.default_rng(1)


def sigmoid(z):
    return 1 / (1 + np.exp(-z))


class NeuralNetwork:
    """input -> hidden (sigmoid) -> output (sigmoid), trained by gradient descent."""

    def __init__(self, n_in, n_hidden, n_out, lr):
        self.W1 = rng.normal(0, 1, (n_in, n_hidden)); self.b1 = np.zeros(n_hidden)
        self.W2 = rng.normal(0, 1, (n_hidden, n_out)); self.b2 = np.zeros(n_out)
        self.lr = lr

    def forward(self, X):
        self.h = sigmoid(X @ self.W1 + self.b1)
        self.o = sigmoid(self.h @ self.W2 + self.b2)
        return self.o

    def backward(self, X, Y):
        n = len(X)
        delta_o = (self.o - Y) * self.o * (1 - self.o)          # output error term
        delta_h = (delta_o @ self.W2.T) * self.h * (1 - self.h) # hidden error term
        self.W2 -= self.lr * self.h.T @ delta_o / n
        self.b2 -= self.lr * delta_o.mean(axis=0)
        self.W1 -= self.lr * X.T @ delta_h / n
        self.b1 -= self.lr * delta_h.mean(axis=0)

    def train(self, X, Y, epochs):
        losses = []
        for _ in range(epochs):
            out = self.forward(X)
            losses.append(np.mean((Y - out) ** 2))
            self.backward(X, Y)
        return losses


# ---------- Test 1: XOR (not linearly separable) ----------
X = np.array([[0, 0], [0, 1], [1, 0], [1, 1]])
Y = np.array([[0], [1], [1], [0]])
xor = NeuralNetwork(2, 4, 1, lr=2.0)
xor_loss = xor.train(X, Y, 10000)
print("XOR network 2-4-1, learning rate 2.0, 10000 epochs")
print("Initial MSE:", round(xor_loss[0], 5), " Final MSE:", round(xor_loss[-1], 5))
for x, t, o in zip(X, Y, xor.forward(X)):
    print(f"  input {x}  target {t[0]}  output {o[0]:.4f} -> {int(o[0] > .5)}")

# ---------- Test 2: Iris data set (3 classes) ----------
iris = load_iris()
X_tr, X_te, y_tr, y_te = train_test_split(iris.data, iris.target, test_size=0.3,
                                          random_state=42, stratify=iris.target)
sc = StandardScaler().fit(X_tr)
X_tr, X_te = sc.transform(X_tr), sc.transform(X_te)
Y_tr = np.eye(3)[y_tr]  # one-hot targets
net = NeuralNetwork(4, 8, 3, lr=0.5)
iris_loss = net.train(X_tr, Y_tr, 3000)
pred = net.forward(X_te).argmax(axis=1)
print("\nIris network 4-8-3, learning rate 0.5, 3000 epochs")
print("Final training MSE:", round(iris_loss[-1], 5))
print("Training accuracy :", round(accuracy_score(y_tr, net.forward(X_tr).argmax(1)), 4))
print("Test accuracy     :", round(accuracy_score(y_te, pred), 4))
print("Confusion matrix:\n", confusion_matrix(y_te, pred))

fig, ax = plt.subplots(1, 2, figsize=(10, 3.8))
ax[0].plot(xor_loss, color="tab:red"); ax[0].set_title("XOR - training loss")
ax[1].plot(iris_loss, color="tab:blue"); ax[1].set_title("Iris - training loss")
for a in ax:
    a.set_xlabel("Epoch"); a.set_ylabel("Mean squared error"); a.grid(alpha=.3)
plt.tight_layout(); plt.savefig("outputs/exp08_loss.png", dpi=150)
```

## 5. Output
```text
XOR network 2-4-1, learning rate 2.0, 10000 epochs
Initial MSE: 0.27486  Final MSE: 0.00025
  input [0 0]  target 0  output 0.0121 -> 0
  input [0 1]  target 1  output 0.9839 -> 1
  input [1 0]  target 1  output 0.9857 -> 1
  input [1 1]  target 0  output 0.0194 -> 0

Iris network 4-8-3, learning rate 0.5, 3000 epochs
Final training MSE: 0.00945
Training accuracy : 0.9905
Test accuracy     : 0.9333
Confusion matrix:
 [[15  0  0]
  [ 0 14  1]
  [ 0  2 13]]
```
- **Plot generated:** `outputs/exp08_loss.png`

## 6. Result / Observations
- **XOR (`2-4-1`):** MSE fell from `0.275` to `0.00025`; all four XOR inputs are classified correctly (`0.012, 0.984, 0.986, 0.019`).
- **Iris (`4-8-3`):** training accuracy `0.990` and test accuracy `0.933` (`42` of `45`); errors occur only between `versicolor` and `virginica`.
- Both loss curves decrease smoothly, confirming back-propagation minimises error.

## 7. Viva Questions
- **Q1. What is back-propagation?**
  An algorithm that computes the gradient of the error with respect to every weight by applying the chain rule backwards from the output layer.
- **Q2. Why can a single perceptron not solve XOR?**
  XOR is not linearly separable; a hidden layer is needed to create a non-linear boundary.
- **Q3. What is the role of the learning rate?**
  It sets the step size of weight updates: too large causes divergence, too small makes training slow.
- **Q4. Name some activation functions.**
  Sigmoid, `tanh`, `ReLU`, `Leaky ReLU`, and `softmax`.

## 8. Conclusion
A feed-forward neural network was built from scratch with NumPy and trained with back-propagation. It learned the non-linear XOR function perfectly and classified the Iris test set with `93.3%` accuracy.
