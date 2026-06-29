from pydantic import BaseModel, Field
from typing import List, Optional
from datetime import datetime
from enum import Enum

class OrderStatus(str, Enum):
    PENDING = "pending"
    PROCESSING = "processing"
    PICKING = "picking"
    PACKING = "packing"
    SHIPPED = "shipped"
    CANCELLED = "cancelled"

class OrderItem(BaseModel):
    sku_id: str
    quantity: int
    unit_price: float

class Order(BaseModel):
    id: str
    customer_id: str
    items: List[OrderItem]
    status: OrderStatus = OrderStatus.PENDING
    created_at: datetime = Field(default_factory=datetime.utcnow)
    priority: int = 0  # 0: Standard, 1: Rush, 2: Next-Day
    estimated_delivery: Optional[datetime] = None
