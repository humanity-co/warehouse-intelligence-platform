import random
import time
import uuid
import numpy as np
import pandas as pd
from datetime import datetime, timedelta
from typing import List, Dict, Any
from shared.schemas.inventory import SKU, InventoryLevel
from shared.schemas.orders import Order, OrderItem, OrderStatus
from shared.schemas.events import WarehouseEvent, EventType

class WarehouseSimulator:
    def __init__(self, num_skus: int = 100, num_orders_per_day: int = 500):
        self.skus = self._generate_skus(num_skus)
        self.inventory: Dict[str, InventoryLevel] = self._init_inventory()
        self.orders: List[Order] = []
        self.current_time = datetime.now()
        self.num_orders_per_day = num_orders_per_day

    def _generate_skus(self, n: int) -> List[SKU]:
        categories = ["Electronics", "Apparel", "Home", "Industrial", "Consumables"]
        skus = []
        for i in range(n):
            sku_id = f"SKU-{1000 + i}"
            skus.append(SKU(
                id=sku_id,
                name=f"Product {sku_id}",
                category=random.choice(categories),
                dimensions=[random.uniform(0.1, 1.0) for _ in range(3)],
                weight=random.uniform(0.5, 20.0),
                unit_cost=random.uniform(10.0, 500.0)
            ))
        return skus

    def _init_inventory(self) -> Dict[str, InventoryLevel]:
        inv = {}
        for sku in self.skus:
            inv[sku.id] = InventoryLevel(
                sku_id=sku.id,
                warehouse_id="WH-001",
                zone_id=f"ZONE-{random.randint(1, 5)}",
                bin_id=f"BIN-{random.randint(1, 1000)}",
                quantity=random.randint(50, 200)
            )
        return inv

    def generate_demand_step(self, hours: float = 1.0):
        """Simulate a time step of order placement."""
        self.current_time += timedelta(hours=hours)
        num_orders = int(np.random.poisson(self.num_orders_per_day / 24 * hours))
        
        step_events = []
        for _ in range(num_orders):
            order = self._create_random_order()
            self.orders.append(order)
            
            event = WarehouseEvent(
                event_id=str(uuid.uuid4()),
                event_type=EventType.ORDER_PLACED,
                timestamp=self.current_time,
                payload=order.model_dump(),
                source="simulation_engine"
            )
            step_events.append(event)
            
            # Update inventory (simplified reservation logic)
            for item in order.items:
                if item.sku_id in self.inventory:
                    self.inventory[item.sku_id].quantity -= item.quantity
        
        return step_events

    def _create_random_order(self) -> Order:
        num_items = random.randint(1, 5)
        items = []
        for _ in range(num_items):
            sku = random.choice(self.skus)
            items.append(OrderItem(
                sku_id=sku.id,
                quantity=random.randint(1, 3),
                unit_price=sku.unit_cost * 1.2
            ))
        
        return Order(
            id=f"ORD-{uuid.uuid4().hex[:8]}",
            customer_id=f"CUST-{random.randint(1, 1000)}",
            items=items,
            status=OrderStatus.PENDING,
            created_at=self.current_time
        )

if __name__ == "__main__":
    sim = WarehouseSimulator()
    events = sim.generate_demand_step()
    print(f"Generated {len(events)} events for the current step.")
    for e in events[:2]:
        print(e.json())
