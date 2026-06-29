from fastapi import APIRouter
import random

router = APIRouter()

try:
    from engines.anomaly_detection.inference.detector import AnomalyDetector
    detector = AnomalyDetector()
    ENGINE_AVAILABLE = True
except ImportError:
    ENGINE_AVAILABLE = False
    print("⚠️  Anomaly Engine unavailable (missing dependencies).")

@router.get("/status")
async def get_status():
    return {
        "status": "OPERATIONAL" if ENGINE_AVAILABLE else "STUB_MODE",
        "alerts_24h": 3,
        "precision": 0.98
    }
