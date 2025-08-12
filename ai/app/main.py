from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles
from pathlib import Path
from .config import settings
from .utils.files import ensure_dir
from .routers.picturebook import router as picturebook_router
from .routers.backgrounds import router as backgrounds_router

app = FastAPI(title="Pictale Picturebook Generator")

# Static mount
ensure_dir(settings.IMAGE_SAVE_DIR)
app.mount("/illustrations", StaticFiles(directory=Path(settings.IMAGE_SAVE_DIR)), name="illustrations")

# Routers
app.include_router(picturebook_router)
app.include_router(backgrounds_router)
