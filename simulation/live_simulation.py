import json
import time
import os
import random
from warehouse_sim import WarehouseSimulator

def run_live_simulation():
    sim = WarehouseSimulator()
    data_path = "/Users/devsmac/.gemini/antigravity/scratch/warehouse-intelligence-platform/data/raw/historical_events.json"
    
    os.makedirs(os.path.dirname(data_path), exist_ok=True)
    print("🚀 LIVE NEXUS SIMULATION STARTED...")
    
    while True:
        if os.path.exists(data_path):
            try:
                with open(data_path, 'r') as f:
                    events = json.load(f)
            except:
                events = []
        else:
            events = []
            
        # sim.generate_demand_step() returns a LIST of events
        new_events = sim.generate_demand_step()
        
        # Flatten and sync timestamps
        for e in new_events:
            if hasattr(e, 'model_dump'):
                e_data = e.model_dump()
            else:
                e_data = e
            
            # Ensure JSON serializable time
            if isinstance(e_data.get("timestamp"), (str, float, int)):
                pass
            else:
                e_data["timestamp"] = time.time()
                
            events.append(e_data)
        
        # Keep last 500 events
        events = events[-500:]
        
        with open(data_path, 'w') as f:
            json.dump(events, f, indent=2)
            
        time.sleep(2)

if __name__ == "__main__":
    run_live_simulation()
