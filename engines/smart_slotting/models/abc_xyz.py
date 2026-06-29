import pandas as pd
import numpy as np

class ABCXYZAnalyzer:
    """Multidimensional segmentation for SKU prioritization."""
    def __init__(self):
        pass

    def analyze(self, df: pd.DataFrame):
        """
        df Columns: [sku_id, revenue, velocity, variability]
        ABC: Base on Revenue/Volume
        XYZ: Base on Demand Predictability (COV)
        """
        # ABC Sorting (Simplified)
        df = df.sort_values('revenue', ascending=False)
        total_rev = df['revenue'].sum()
        df['cum_rev'] = df['revenue'].cumsum() / total_rev
        
        df['abc_rank'] = 'C'
        df.loc[df['cum_rev'] <= 0.8, 'abc_rank'] = 'A'
        df.loc[(df['cum_rev'] > 0.8) & (df['cum_rev'] <= 0.95), 'abc_rank'] = 'B'
        
        # XYZ Sorting (Variability)
        # COV = std / mean
        df['xyz_rank'] = 'Z'
        df.loc[df['variability'] <= 0.5, 'xyz_rank'] = 'X'
        df.loc[(df['variability'] > 0.5) & (df['variability'] <= 1.0), 'xyz_rank'] = 'Y'
        
        return df
