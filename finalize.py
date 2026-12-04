from pathlib import Path

ROOT = Path(__file__).resolve().parent

if not (ROOT / "experiments").is_dir():
    print(f"Refusing to run: experiments/ folder missing in {ROOT}")
    raise SystemExit(1)

TARGETS = [
    ROOT / "setup.py",
    ROOT / "clean.py",
    ROOT / "ML_LAB_MASTER_COMPLETE_GUIDE.md",
    *ROOT.glob("*.pdf"),
]

for item in TARGETS:
    if item.exists():
        item.unlink()
        print(f"[removed] {item.name}")

# Self-delete this helper script last
self_path = Path(__file__).resolve()
if self_path.exists():
    self_path.unlink()
    print(f"[removed] {self_path.name}")

print("\n[done] Exam-ready folder: experiments/, outputs/, theory_write/, run_all.py, requirements.txt kept.")
print("Run any experiment: .venv\\Scripts\\python.exe run_all.py <1-10>")
