import shutil
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent


def parse_keep_num(arg: str | None) -> int:
    if arg and arg.startswith("--exp") and arg[5:].isdigit():
        num = int(arg[5:])
        if 1 <= num <= 10:
            return num
    print("Usage: python clean.py --exp1 .. --exp10")
    sys.exit(1 if arg else 0)


def main() -> None:
    arg = sys.argv[1] if len(sys.argv) > 1 else None
    keep_num = parse_keep_num(arg)
    keep_prefix = f"exp{keep_num:02d}_"

    exp_dir = ROOT / "experiments"
    matches = list(exp_dir.glob(f"{keep_prefix}*.py"))
    if not matches:
        print(f"Refusing to clean: {keep_prefix}*.py not found in {exp_dir}")
        sys.exit(1)

    for py_file in sorted(exp_dir.glob("exp*.py")):
        if not py_file.name.startswith(keep_prefix):
            py_file.unlink()
            print(f"[removed] experiments/{py_file.name}")

    pycache = exp_dir / "__pycache__"
    if pycache.exists():
        shutil.rmtree(pycache)
        print("[removed] experiments/__pycache__")

    out_dir = ROOT / "outputs"
    if out_dir.exists():
        for img in sorted(out_dir.glob("exp*")):
            if not img.name.startswith(keep_prefix):
                img.unlink()
                print(f"[removed] outputs/{img.name}")

    theory_dir = ROOT / "theory_write"
    if theory_dir.exists():
        keep_theory = f"exp{keep_num:02d}"
        for sub in sorted(theory_dir.glob("exp*")):
            if sub.is_dir() and sub.name != keep_theory:
                shutil.rmtree(sub)
                print(f"[removed] theory_write/{sub.name}")

    print(f"\n[done] Kept only {keep_prefix}* and its outputs/theory.")
    print(f"Next: python setup.py --exp{keep_num}")


if __name__ == "__main__":
    main()
