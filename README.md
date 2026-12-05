# Machine Learning Laboratory (BCO 089 B) — JECRC University

Ready-to-run Python implementations for ML Lab Experiments 01–10 with automated environment setup and output plot/image generation.

## 1. Clone

Run from your Desktop or workspace parent (do **not** create an empty folder first—`git clone` creates `ML-LAB/` for you):

```bash
git clone -b feature/ml-lab --single-branch https://github.com/Shagarwal07/Resources.git ML-LAB
cd ML-LAB
```

> [!NOTE]
> If you already created an empty folder and opened it in VS Code, add a trailing `.` (`git clone -b feature/ml-lab --single-branch https://github.com/Shagarwal07/Resources.git .`) so it does not nest inside `Resources/`. Always open the cloned root folder directly in VS Code.

## 2. Setup All Experiments

Creates `.venv`, installs `requirements.txt`, and verifies all 10 experiments (generating plots/images in `outputs/`):

```bash
python setup.py --all
```

*(Optional)* To set up only one experiment use `python setup.py --exp1` (`--exp1`..`--exp10`).

> [!WARNING]
> **Optional — destructive (`clean.py`):** Skip this if you want to keep all 10 experiments. Running `python clean.py --exp1` permanently deletes all other scripts in `experiments/`, other `outputs/`, and other `theory_write/` folders, leaving **only** Experiment 01.

## 3. Finalize Before Exam

Once setup is complete, remove helper scripts (`setup.py`, `clean.py`), PDFs, and `finalize.py` itself:

```bash
python finalize.py
```

## 4. Run Your Assigned Experiment (Exam Day)

1. Run your assigned experiment (e.g. Experiment 2):
   ```powershell
   .venv\Scripts\python.exe run_all.py 2
   ```
   *(For Exp 10 webcam mode: `.venv\Scripts\python.exe experiments\exp10_face_detection.py --webcam`.)*
2. Use `theory_write/exp02/THEORY.md` for your written exam sheet.
3. **Delete `theory_write/` before review in front of the examiner** (PowerShell: `Remove-Item -Recurse -Force theory_write`).

## 5. Experiments & Outputs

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

## 6. Files
- `setup.py` — Automated `.venv` + dependency install + experiment runner
- `clean.py` — Optional single-experiment trimmer
- `finalize.py` — Removes `setup.py`, `clean.py`, PDFs, and itself once setup is complete (keeps all 10 `experiments/`, `outputs/`, `theory_write/`, `run_all.py`)
- `theory_write/` — Individual exam-ready theory writeups (`exp01/`–`exp10/` `THEORY.md`)
- `run_all.py` — Runs one (`python run_all.py 5`) or all 10 experiments
- `Shubham_Agrawal_23BCON0370_ML_Lab_File.pdf` — Lab record PDF

<details>
<summary>Fallback: Activate <code>.venv</code> and run by filename (or with global Python)</summary>

1. Activate `.venv`:
```powershell
.venv\Scripts\activate
```

2. Run by filename (or with global Python after `pip install -r requirements.txt`):
```bash
python experiments/exp02_linear_logistic_regression.py
```

</details>
