import gymnasium as gym
import numpy as np
from gymnasium import spaces
from typing import Dict, Any

class InventoryEnv(gym.Env):
    """
    State: [current_stock, lead_time, forecast_mean, forecast_std, capacity_used]
    Action: [reorder_quantity]
    Reward: - (holding_cost + shortage_penalty + transport_cost)
    """
    def __init__(self, config: Dict[str, Any]):
        super(InventoryEnv, self).__init__()
        self.config = config
        
        # Action space: Reorder amount (normalized 0 to 1, mapped to 0 to max_reorder)
        self.action_space = spaces.Box(low=0, high=1, shape=(1,), dtype=np.float32)
        
        # Observation space: 5 features
        self.observation_space = spaces.Box(low=-np.inf, high=np.inf, shape=(5,), dtype=np.float32)
        
        self.state = None
        self.max_reorder = 500
        self.holding_cost = 0.1
        self.shortage_penalty = 5.0
        self.transport_cost = 20.0

    def reset(self, seed=None, options=None):
        super().reset(seed=seed)
        # Random initial state
        self.state = np.array([100.0, 3.0, 20.0, 5.0, 0.5], dtype=np.float32)
        return self.state, {}

    def step(self, action):
        reorder_qty = action[0] * self.max_reorder
        
        # 1. Update stock based on demand (stochastic)
        current_stock, lead_time, f_mean, f_std, cap = self.state
        actual_demand = np.random.normal(f_mean, f_std)
        actual_demand = max(0, actual_demand)
        
        # 2. Sequential Decision Logic
        # (Simplified: in production, orders arrive after lead_time days)
        new_stock = current_stock - actual_demand
        shipped_qty = max(0, reorder_qty)
        
        # Reward calculation
        cost = 0
        if new_stock < 0:
            cost += abs(new_stock) * self.shortage_penalty
            new_stock = 0
        else:
            cost += new_stock * self.holding_cost
            
        if shipped_qty > 0:
            cost += self.transport_cost
            new_stock += shipped_qty
            
        reward = -cost
        
        # 3. Next state (forecasts evolve, simplified here)
        self.state = np.array([new_stock, lead_time, f_mean, f_std, cap], dtype=np.float32)
        
        done = False  # Episode could be fixed length
        return self.state, reward, done, False, {}

    def render(self):
        print(f"Current Stock: {self.state[0]:.2f}")
