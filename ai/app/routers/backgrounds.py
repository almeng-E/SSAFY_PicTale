from pathlib import Path
from fastapi import APIRouter
from ..config import settings

router = APIRouter()

@router.get("/backgrounds/check")
def check_backgrounds():
    root_dir = Path(settings.BACKGROUND_DIR).resolve()
    files = [str(p) for p in root_dir.rglob("*.png")]
    return {"dir": str(root_dir), "count": len(files), "files": files[:100]}
