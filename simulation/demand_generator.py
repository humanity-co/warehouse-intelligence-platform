import numpy as np
import pandas as pd
from datetime import datetime, timedelta
from typing import Dict, List

class DemandGenerator:
    """Generates realistic temporal demand patterns for SKUs."""
    def __init__(self, sku_ids: List[str]):
        self.sku_ids = sku_ids
        # Assign random params to each SKU
        self.params = {sid: self._generate_params() for sid in sku_ids}

    def _generate_params(self):
        return {
            "base_rate": np.random.uniform(5, 50),
            "trend": np.random.uniform(-0.01, 0.05),
            "seasonal_period": 24 * 7,  # weekly
            "seasonal_amplitude": np.random.uniform(2, 15),
            "noise_std": np.random.uniform(1, 5)
        }

    def get_demand(self, sku_id: str, timestamp: datetime) -> float:
        p = self.params[sku_id]
        # Hours since arbitrary start
        t = (timestamp - datetime(2024, 1, 1)).total_seconds() / 3600
        
        # Trend
        trend = p["base_rate"] + p["trend"] * t
        
        # Seasonality (Fourier-like)
        seasonality = p["seasonal_amplitude"] * np.sin(2 * np.pi * t / p["seasonal_period"])
        
        # Noise
        noise = np.random.normal(0, p["noise_std"])
        
        return max(0, trend + seasonality + noise)

if __name__ == "__main__":
    dg = DemandGenerator(["SKU-1001"])
    ts = datetime.now()
    print(f"Demand for SKU-1001 at {ts}: {dg.get_demand('SKU-1001', ts)}")
