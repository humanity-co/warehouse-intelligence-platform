import pandas as pd

class SlotOptimizer:
    """Combines affinity and ABC-XYZ for final slotting recommendations."""
    def __init__(self, affinity_model, abc_xyz_model):
        self.affinity = affinity_model
        self.abc_xyz = abc_xyz_model

    def recommend_moves(self, sku_metrics: pd.DataFrame, order_history: list):
        # 1. Segment SKUs
        segments = self.abc_xyz.analyze(sku_metrics)
        
        # 2. Get Affinities
        itemsets = self.affinity.find_associations(order_history)
        
        # 3. Recommendation Logic
        recommendations = []
        for index, row in segments.iterrows():
            target_zone = "STORAGE"
            if row['abc_rank'] == 'A' and row['xyz_rank'] == 'X':
                target_zone = "GOLD_ZONE" # Fast movers, stable demand
            elif row['abc_rank'] == 'C':
                target_zone = "BULK_REAR" # Slow movers
                
            recommendations.append({
                "sku_id": row['sku_id'],
                "current_zone": row.get('zone_id', 'UNKNOWN'),
                "recommended_zone": target_zone,
                "priority": 1 if target_zone == "GOLD_ZONE" else 3
            })
            
        return pd.DataFrame(recommendations)
