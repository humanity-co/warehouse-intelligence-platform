from fastapi import APIRouter
import random

router = APIRouter()

try:
    from engines.slotting_optimization.inference.optimizer import SlottingOptimizer
    optimizer = SlottingOptimizer()
    ENGINE_AVAILABLE = True
except ImportError:
    ENGINE_AVAILABLE = False
    print("⚠️  Slotting Engine unavailable (missing dependencies).")

@router.get("/status")
async def get_status():
    return {
        "status": "OPERATIONAL" if ENGINE_AVAILABLE else "STUB_MODE",
        "affinity_score": 0.84
    }
