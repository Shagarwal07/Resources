# Machine Learning Laboratory (BCO 089 B) — JECRC University

Ready-to-run Python implementations for ML Lab Experiments 01–10 with automated environment setup and output plot/image generation.

## 1. Clone

```bash
git clone -b feature/ml-lab --single-branch https://github.com/Shagarwal07/Resources.git
cd Resources
```

## 2. Clean *(Optional — destructive)*

> [!WARNING]
> **Skip this step if you want to keep all 10 experiments.**
> Running `python clean.py --exp1` permanently deletes all other scripts in `experiments/` and other images in `outputs/`, leaving **only** Experiment 01.

```bash
python clean.py --exp1
```

## 3. Setup & Run Automatically

Creates `.venv`, installs `requirements.txt`, and executes the selected experiment so its plot/image is saved inside `outputs/`:

```bash
python setup.py --exp1
```

Replace `--exp1` with `--exp2` .. `--exp10`, or `--all` (`setup.py` only).

Or run manually inside an active Python environment:

```bash
pip install -r requirements.txt
python run_all.py 1
```

## 4. Experiments & Outputs

| Exp | Script (`experiments/`) | Output Image (`outputs/`) |
| --- | --- | --- |
| 01 | `exp01_candidate_elimination.py` | Console output |
| 02 | `exp02_linear_logistic_regression.py` | `exp02_linear.png`, `exp02_logistic.png` |
| 03 | `exp03_id3_decision_tree.py` | Console output |
| 04 | `exp04_naive_bayes_text.py` | `exp04_confusion.png` |
| 05 | `exp05_knn_iris.py` | `exp05_knn.png` |
| 06 | `exp06_svm.py` | `exp06_svm.png` |
| 07 | `exp07_em_vs_kmeans.py` | `exp07_clusters.png` |
| 08 | `exp08_ann_backprop.py` | `exp08_loss.png` |
| 09 | `exp09_locally_weighted_regression.py` | `exp09_lwr.png` |
| 10 | `exp10_face_detection.py` | `exp10_input.png`, `exp10_detected.png` |

## 5. Files
- `setup.py` — Automated `.venv` + dependency install + experiment runner
- `clean.py` — Optional single-experiment trimmer
- `finalize.py` — Removes `setup.py`, `clean.py`, PDFs, and itself once setup is complete (keeps all 10 `experiments/`, `outputs/`, `theory_write/`, `run_all.py`)
- `theory_write/` — Individual exam-ready theory writeups (`exp01/`–`exp10/` `THEORY.md`)
- `run_all.py` — Runs one (`python run_all.py 5`) or all 10 experiments
- `Shubham_Agrawal_23BCON0370_ML_Lab_File.pdf` — Lab record PDF
