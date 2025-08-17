import os, pathlib
from datetime import datetime

def ensure_dir(path: str):
    pathlib.Path(path).mkdir(parents=True, exist_ok=True)

def save_image_bytes(b: bytes, out_path: str):
    ensure_dir(os.path.dirname(out_path))
    with open(out_path, "wb") as f:
        f.write(b)

def now_ko() -> str:
    return datetime.now().strftime("%Y-%m-%d %H:%M:%S")
