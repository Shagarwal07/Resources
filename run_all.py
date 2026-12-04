import sys
import os
import subprocess

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

EXPERIMENTS = [
    ("01", "exp01_candidate_elimination.py", "Candidate-Elimination Algorithm"),
    ("02", "exp02_linear_logistic_regression.py", "Linear & Logistic Regression"),
    ("03", "exp03_id3_decision_tree.py", "ID3 Decision Tree"),
    ("04", "exp04_naive_bayes_text.py", "Naïve Bayes Text Classification"),
    ("05", "exp05_knn_iris.py", "K-Nearest Neighbour on Iris"),
    ("06", "exp06_svm.py", "Support Vector Machine"),
    ("07", "exp07_em_vs_kmeans.py", "EM Algorithm vs K-Means"),
    ("08", "exp08_ann_backprop.py", "ANN with Back-Propagation"),
    ("09", "exp09_locally_weighted_regression.py", "Locally Weighted Regression"),
    ("10", "exp10_face_detection.py", "OpenCV Face Detection"),
]

def run_experiment(num, script_name, title, exp_dir="experiments"):
    script_path = os.path.join(BASE_DIR, exp_dir, script_name)
    if not os.path.exists(script_path):
        script_path = os.path.join(BASE_DIR, "EXP -1", script_name)
    
    print("\n" + "=" * 70)
    print(f"  RUNNING EXPERIMENT {num}: {title.upper()}")
    print(f"  Script: {script_path}")
    print("=" * 70)

    if not os.path.exists(script_path):
        print(f"\n[ERROR] Script file not found at: {script_path}")
        return False
    
    # Run script in BASE_DIR with unbuffered output
    res = subprocess.run(
        [sys.executable, "-u", script_path],
        cwd=BASE_DIR,
        capture_output=True,
        text=True
    )
    
    if res.stdout:
        print(res.stdout)
    if res.stderr:
        print("ERROR OUTPUT / TRACEBACK:\n" + res.stderr)
        
    if res.returncode == 0:
        print(f"\n[SUCCESS] Experiment {num} executed successfully.\n")
        return True
    else:
        print(f"\n[FAILED] Experiment {num} exited with code {res.returncode}.\n")
        return False

def main():
    os.makedirs(os.path.join(BASE_DIR, "outputs"), exist_ok=True)
    if len(sys.argv) > 1 and sys.argv[1].isdigit():
        target = int(sys.argv[1])
        if 1 <= target <= len(EXPERIMENTS):
            num, script, title = EXPERIMENTS[target - 1]
            run_experiment(num, script, title)
            return
        else:
            print(f"Invalid experiment number. Choose 1 to {len(EXPERIMENTS)}.")
            sys.exit(1)

    print("Running all 10 ML Lab Experiments sequentially...\n")
    results = []
    for num, script, title in EXPERIMENTS:
        success = run_experiment(num, script, title)
        results.append((num, title, "PASSED" if success else "FAILED"))

    print("\n" + "=" * 70)
    print("                      EXECUTION SUMMARY")
    print("=" * 70)
    for num, title, status in results:
        print(f"Exp {num:2s} : {title:<45} [{status}]")
    print("=" * 70)

if __name__ == "__main__":
    main()
