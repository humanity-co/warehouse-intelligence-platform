from fastapi import APIRouter
import json
import os

router = APIRouter()
DATA_PATH = "/Users/devsmac/.gemini/antigravity/scratch/warehouse-intelligence-platform/data/raw/historical_events.json"

@router.get("/")
async def get_latest_events(limit: int = 10):
    """Retrieve original events from the simulation log for the dashboard."""
    if not os.path.exists(DATA_PATH):
        return []
        
    with open(DATA_PATH, 'r') as f:
        events = json.load(f)
    
    # Return last N events
    return events[-limit:]
