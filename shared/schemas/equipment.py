from pydantic import BaseModel, Field
from typing import Optional, Dict, Any
from datetime import datetime
from enum import Enum

class EquipmentStatus(str, Enum):
    OPERATIONAL = "operational"
    DEGRADED = "degraded"
    MAINTENANCE = "maintenance"
    FAILED = "failed"

class Equipment(BaseModel):
    id: str
    type: str  # forklift, conveyor, sorter, agv
    zone_id: str
    status: EquipmentStatus = EquipmentStatus.OPERATIONAL
    last_service: datetime
    total_cycles: int = 0
    metadata: Dict[str, Any] = {}

class TelemetryEvent(BaseModel):
    equipment_id: str
    timestamp: datetime = Field(default_factory=datetime.utcnow)
    metrics: Dict[str, float]  # vibration, temperature, load, battery
