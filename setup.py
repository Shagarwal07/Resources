import os
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent
VENV_DIR = ROOT / ".venv"


def get_venv_python() -> Path:
    if os.name == "nt":
        return VENV_DIR / "Scripts" / "python.exe"
    return VENV_DIR / "bin" / "python"


def parse_target(arg: str | None) -> str:
    if arg == "--all":
        return "all"
    if arg and arg.startswith("--exp") and arg[5:].isdigit():
        num = int(arg[5:])
        if 1 <= num <= 10:
            return str(num)
    print("Usage: python setup.py --exp1 .. --exp10 | --all")
    sys.exit(1 if arg else 0)


def main() -> None:
    arg = sys.argv[1] if len(sys.argv) > 1 else None
    target = parse_target(arg)

    venv_py = get_venv_python()
    if not venv_py.exists():
        print("Creating virtual environment (.venv)...")
        subprocess.run([sys.executable, "-m", "venv", str(VENV_DIR)], check=True)

    marker = VENV_DIR / ".installed"
    if not marker.exists() or "--reinstall" in sys.argv:
        print("Installing ML dependencies from requirements.txt...")
        subprocess.run(
            [str(venv_py), "-m", "pip", "install", "-r", str(ROOT / "requirements.txt")],
            check=True,
        )
        marker.write_text("ok", encoding="utf-8")

    (ROOT / "outputs").mkdir(exist_ok=True)
    cmd = [str(venv_py), str(ROOT / "run_all.py")]
    if target != "all":
        cmd.append(target)

    print(f"\nRunning experiment ({target}) to generate outputs...")
    subprocess.run(cmd, cwd=str(ROOT), check=True)
    print("\n[ready] Check outputs/ for generated plots/images.")


if __name__ == "__main__":
    main()
