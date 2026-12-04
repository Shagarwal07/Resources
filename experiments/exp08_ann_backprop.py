import os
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
        delta_o = (self.o - Y) * self.o * (1 - self.o)            # output error term
        delta_h = (delta_o @ self.W2.T) * self.h * (1 - self.h)   # hidden error term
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
print("Initial MSE:", round(xor_loss[0], 5), "  Final MSE:", round(xor_loss[-1], 5))
for x, t, o in zip(X, Y, xor.forward(X)):
    print(f"  input {x}  target {t[0]}  output {o[0]:.4f}  -> {int(o[0] > .5)}")
# ---------- Test 2: Iris data set (3 classes) ----------
iris = load_iris()
X_tr, X_te, y_tr, y_te = train_test_split(iris.data, iris.target, test_size=0.3,
                                          random_state=42, stratify=iris.target)
sc = StandardScaler().fit(X_tr)
X_tr, X_te = sc.transform(X_tr), sc.transform(X_te)
Y_tr = np.eye(3)[y_tr]                                    # one-hot targets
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
plt.tight_layout(); os.makedirs("outputs", exist_ok=True)
plt.savefig("outputs/exp08_loss.png", dpi=150)
