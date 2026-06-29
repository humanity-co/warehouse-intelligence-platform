import torch
import numpy as np
from engines.predictive_maintenance.models.tcn import TCN
from engines.predictive_maintenance.models.survival import SurvivalModel

class MaintenanceOptimizer:
    """Prognostics and Health Management (PHM) for warehouse equipment."""
    def __init__(self):
        self.rultcn = TCN(num_inputs=10, num_channels=[16, 32, 64])
        self.survival = SurvivalModel()

    def estimate_phm(self, sensor_sequence: torch.Tensor):
        # 1. Predict RUL using TCN
        with torch.no_grad():
            rul_pred = self.rultcn(sensor_sequence).item()
            
        # 2. Estimate Failure Prob over next 24h
        current_age = sensor_sequence.size(-1)
        prob_failure = self.survival.predict_hazard(current_age + 24)
        
        return {
            "remaining_useful_life_hours": max(0, rul_pred),
            "failure_probability_24h": prob_failure[0],
            "priority": "CRITICAL" if rul_pred < 48 else "NORMAL",
            "action": "SCHEDULE_MAINTENANCE" if rul_pred < 100 else "MONITOR"
        }
