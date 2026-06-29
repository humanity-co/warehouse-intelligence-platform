import random
import uuid
import numpy as np
from datetime import datetime
from typing import List, Dict
from shared.schemas.equipment import TelemetryEvent
from shared.schemas.events import WarehouseEvent, EventType

class IoTSimulator:
    def __init__(self, equipment_ids: List[str]):
        self.equipment_ids = equipment_ids
        self.base_metrics = {eid: self._init_base_metrics() for eid in equipment_ids}

    def _init_base_metrics(self) -> Dict[str, float]:
        return {
            "vibration": random.uniform(0.1, 0.5),
            "temperature": random.uniform(30.0, 45.0),
            "load": random.uniform(10.0, 80.0),
            "battery": 100.0
        }

    def generate_telemetry_batch(self) -> List[WarehouseEvent]:
        events = []
        for eid in self.equipment_ids:
            # Add some drift/noise
            metrics = self.base_metrics[eid]
            metrics["vibration"] += np.random.normal(0, 0.05)
            metrics["temperature"] += np.random.normal(0, 0.2)
            metrics["battery"] -= random.uniform(0.01, 0.1)
            
            # Anomaly injection (1% chance)
            if random.random() < 0.01:
                metrics["vibration"] *= 10
                metrics["temperature"] += 20
            
            telemetry = TelemetryEvent(
                equipment_id=eid,
                timestamp=datetime.now(),
                metrics=metrics.copy()
            )
            
            event = WarehouseEvent(
                event_id=str(uuid.uuid4()),
                event_type=EventType.EQUIPMENT_TELEMETRY,
                payload=telemetry.model_dump(),
                source="iot_simulator"
            )
            events.append(event)
        return events

if __name__ == "__main__":
    iot_sim = IoTSimulator(equipment_ids=["FORKLIFT-01", "CONVEYOR-02"])
    batch = iot_sim.generate_telemetry_batch()
    for e in batch:
        print(e.json())
