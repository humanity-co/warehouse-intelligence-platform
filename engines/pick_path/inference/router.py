import numpy as np
from engines.pick_path.models.graph import WarehouseGraph

class PickRouter:
    """Orchestrates picker movement and batch construction."""
    def __init__(self):
        self.wh_graph = WarehouseGraph()

    def generate_batch_path(self, pick_locations: list):
        """
        Input: list of (x, y) coordinates for a pick batch.
        Output: optimized sequence and path.
        """
        # 1. Sort locations to minimize travel distance (TSP-like)
        # (Simplified: using a nearest-neighbor heuristic)
        current = (0, 0) # Start at dispatch
        full_path = []
        to_visit = pick_locations.copy()
        
        while to_visit:
            # Find nearest point in batch
            nearest = min(to_visit, key=lambda x: np.linalg.norm(np.array(current) - np.array(x)))
            sub_path = self.wh_graph.get_path(current, nearest)
            full_path.extend(sub_path)
            current = nearest
            to_visit.remove(nearest)
            
        # Return to dispatch
        return full_path + self.wh_graph.get_path(current, (0, 0))

    def update_realtime_obstacles(self, obstacles: list):
        for obs in obstacles:
            self.wh_graph.add_obstacle(obs)
