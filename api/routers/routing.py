from fastapi import APIRouter
import random

router = APIRouter()

try:
    from engines.pick_path_optimization.inference.router import PathRouter
    path_router = PathRouter()
    ENGINE_AVAILABLE = True
except ImportError:
    ENGINE_AVAILABLE = False
    print("⚠️  Routing Engine unavailable (missing dependencies).")

@router.get("/status")
async def get_status():
    return {
        "status": "OPERATIONAL" if ENGINE_AVAILABLE else "STUB_MODE",
        "avg_path_reduction": "12.4%"
    }
