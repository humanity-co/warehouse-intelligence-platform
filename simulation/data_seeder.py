import json
import os
from datetime import datetime, timedelta
from simulation.warehouse_sim import WarehouseSimulator
from simulation.iot_simulator import IoTSimulator
from simulation.demand_generator import DemandGenerator

def run_simulation(days=30, output_dir="data/raw"):
    os.makedirs(output_dir, exist_ok=True)
    
    sim = WarehouseSimulator(num_skus=50)
    dg = DemandGenerator([sku.id for sku in sim.skus])
    # Overwrite sim demand with dg demand
    sim.demand_gen = dg
    
    iot_sim = IoTSimulator(equipment_ids=["AGV-01", "AGV-02", "CONVEYOR-01"])
    
    all_events = []
    current_time = datetime(2024, 1, 1)
    
    print(f"Running simulation for {days} days...")
    for _ in range(days * 24):  # hourly steps
        # Simulate demand
        demand_events = sim.generate_demand_step(hours=1.0)
        all_events.extend([e.model_dump(mode='json') for e in demand_events])
        
        # Simulate IoT
        iot_events = iot_sim.generate_telemetry_batch()
        all_events.extend([e.model_dump(mode='json') for e in iot_events])
        
        current_time += timedelta(hours=1.0)

    output_path = os.path.join(output_dir, "historical_events.json")
    with open(output_path, "w") as f:
        json.dump(all_events, f, default=str)
    
    print(f"Simulation complete. {len(all_events)} events saved to {output_path}")

if __name__ == "__main__":
    run_simulation(days=7)
