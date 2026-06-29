from pydantic import BaseModel, Field
from typing import Any, Dict, Optional
from datetime import datetime
from enum import Enum

class EventType(str, Enum):
    INVENTORY_CHANGE = "inventory_change"
    ORDER_PLACED = "order_placed"
    ORDER_PICKED = "order_picked"
    EQUIPMENT_TELEMETRY = "equipment_telemetry"
    ANOMALY_DETECTED = "anomaly_detected"
    FORECAST_UPDATED = "forecast_updated"

class WarehouseEvent(BaseModel):
    event_id: str
    event_type: EventType
    timestamp: datetime = Field(default_factory=datetime.utcnow)
    payload: Dict[str, Any]
    source: str  # name of the engine or service that produced the event
    correlation_id: Optional[str] = None
