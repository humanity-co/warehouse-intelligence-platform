import json
import time
import os
import random

def generate_manual_test_dataset():
    """Generates a high-variance dataset to test model responsiveness."""
    data_path = "/Users/devsmac/.gemini/antigravity/scratch/warehouse-intelligence-platform/data/raw/historical_events.json"
    os.makedirs(os.path.dirname(data_path), exist_ok=True)
    
    print(f"📈 [STRESS-TEST] INJECTING NEURAL SURGE DATA...")
    events = []
    
    # Matching the schema from warehouse_sim: 'order_placed'
    for i in range(120):
        events.append({
            "event_id": f"manual-{time.time()}-{i}",
            "event_type": "order_placed",
            "timestamp": time.time() - (120 - i) * 1,
            "payload": {
                "id": f"SURGE-{i}",
                "customer_id": "STRESS-TEST-BOT",
                "items": [{"sku_id": "SKU-9999", "quantity": random.randint(5, 20)}],
                "status": "PENDING"
            },
            "source": "NEXUS_STRESS_BOT"
        })
        
    with open(data_path, 'w') as f:
        json.dump(events, f, indent=2)
        
    print(f"✅ Injected {len(events)} surge events for SKU-9999.")

if __name__ == "__main__":
    generate_manual_test_dataset()
