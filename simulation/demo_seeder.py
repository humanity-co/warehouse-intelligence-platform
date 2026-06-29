import json
import time
import os
import random
import uuid
from datetime import datetime, timedelta

DATA_PATH = "/Users/devsmac/.gemini/antigravity/scratch/warehouse-intelligence-platform/data/raw/historical_events.json"

def create_gold_master_dataset():
    """Generates a massive, high-fidelity dataset for a production-level demo."""
    print("💎 GENERATING GOLD MASTER DEMO DATASET...")
    
    events = []
    start_time = time.time() - (86400 * 3) # 3 days ago
    
    skus = [f"SKU-{1000 + i}" for i in range(50)]
    agvs = [f"AGV-{i}" for i in range(1, 11)]
    
    # 1. BASELINE TELEMETRY (Ambient Noise)
    for i in range(2000):
        ts = start_time + (i * 120) # staggered
        sku = random.choice(skus)
        events.append({
            "event_id": str(uuid.uuid4()),
            "event_type": "order_placed",
            "timestamp": ts,
            "payload": {
                "id": f"ORD-{i}",
                "items": [{"sku_id": sku, "quantity": random.randint(1, 4)}],
                "status": "COMPLETED"
            },
            "source": "NEXUS_CORE_SIM"
        })
        
        # Periodic AGV telemetry
        if i % 10 == 0:
            agv = random.choice(agvs)
            events.append({
                "event_id": str(uuid.uuid4()),
                "event_type": "equipment_telemetry",
                "timestamp": ts + 5,
                "payload": {
                    "equipment_id": agv,
                    "vibration": random.uniform(0.01, 0.05),
                    "battery": random.randint(20, 100),
                    "status": "OPERATIONAL"
                },
                "source": "IOT_GATEWAY"
            })

    # 2. DEMO SCENARIO A: THE 'NIKE-AIR-MAX' SURGE (SKU-7777)
    print("🔥 Injecting SKU-7777 Surge Scenario...")
    current_ts = time.time() - 3600 # 1 hour ago
    for i in range(300):
        events.append({
            "event_id": f"surge-{i}",
            "event_type": "order_placed",
            "timestamp": current_ts + (i * 2),
            "payload": {
                "id": f"SURGE-ORD-{i}",
                "items": [{"sku_id": "SKU-7777", "quantity": random.randint(10, 50)}],
                "status": "URGENT"
            },
            "source": "WEB_STOREFRONT_LIVE"
        })

    # 3. DEMO SCENARIO B: AGV-99 CRITICAL VIBRATION
    print("⚠️ Injecting AGV-99 Maintenance Scenario...")
    events.append({
        "event_id": "maint-99",
        "event_type": "equipment_telemetry",
        "timestamp": time.time() - 300,
        "payload": {
            "equipment_id": "AGV-99",
            "vibration": 0.852, # CRITICAL SPIKE
            "battery": 42,
            "status": "WARNING"
        },
        "source": "PREDICTIVE_PHM_ENGINE"
    })

    # 4. SORT AND SAVE
    # events.sort(key=lambda x: x["timestamp"]) # No sorting, simulation handles it
    
    os.makedirs(os.path.dirname(DATA_PATH), exist_ok=True)
    with open(DATA_PATH, 'w') as f:
        json.dump(events[-5000:], f, indent=2) # Keep a beefy buffer
        
    print(f"✅ GOLD MASTER READY: {len(events)} events generated.")
    print("🚀 PRO-TIP: Ask the Copilot: 'Run a full system health diagnostic for the manager.'")

if __name__ == "__main__":
    create_gold_master_dataset()
