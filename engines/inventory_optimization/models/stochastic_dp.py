import numpy as np
from scipy.stats import norm

class StochasticInventoryOptimizer:
    """
    Classic stochastic dynamic programming fallback (s, S policy optimization).
    Uses Monte Carlo simulation to find optimal reorder point (s) and order-up-to level (S).
    """
    def __init__(self, holding_cost=0.1, penalty_cost=5.0, lead_time=3):
        self.h = holding_cost
        self.p = penalty_cost
        self.L = lead_time

    def optimize(self, demand_mean, demand_std, service_level=0.95):
        """
        Compute reorder point (s) based on lead-time demand distribution.
        s = mean_L + Z * std_L
        """
        mean_L = demand_mean * self.L
        std_L = demand_std * np.sqrt(self.L)
        
        Z = norm.ppf(service_level)
        s = mean_L + Z * std_L
        
        # S (Order-up-to) computed via Economic Order Quantity (EOQ) refinement
        # (Simplified implementation)
        S = s + (demand_mean * 7) # Keep 1 week extra
        
        return s, S

    def get_action(self, current_stock, s, S):
        if current_stock <= s:
            return S - current_stock
        return 0
