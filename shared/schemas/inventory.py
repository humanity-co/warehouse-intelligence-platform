from pydantic import BaseModel, Field
from typing import Optional, List
from datetime import datetime

class SKU(BaseModel):
    id: str = Field(..., example="SKU-1001")
    name: str
    description: Optional[str] = None
    category: str
    dimensions: List[float]  # [L, W, H]
    weight: float
    unit_cost: float
    hazard_class: Optional[str] = None

class InventoryLevel(BaseModel):
    sku_id: str
    warehouse_id: str
    zone_id: str
    bin_id: str
    quantity: int
    reserved_quantity: int = 0
    last_updated: datetime = Field(default_factory=datetime.utcnow)

class StockMove(BaseModel):
    sku_id: str
    from_bin: str
    to_bin: str
    quantity: int
    reason: str
    timestamp: datetime = Field(default_factory=datetime.utcnow)
