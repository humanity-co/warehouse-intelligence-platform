import pandas as pd
import numpy as np
from typing import List

class FeatureEngineer:
    def __init__(self, lag_days: List[int] = [1, 7, 30]):
        self.lag_days = lag_days

    def engineer_features(self, df: pd.DataFrame) -> pd.DataFrame:
        """
        Input: DataFrame with [sku_id, timestamp, quantity]
        Output: DataFrame with engineered features
        """
        df = df.copy()
        df['timestamp'] = pd.to_datetime(df['timestamp'])
        df = df.sort_values(['sku_id', 'timestamp'])
        
        # 1. Temporal Features
        df['hour'] = df['timestamp'].dt.hour
        df['day_of_week'] = df['timestamp'].dt.dayofweek
        df['month'] = df['timestamp'].dt.month
        
        # 2. Fourier Features (Seasonality)
        df['sin_hour'] = np.sin(2 * np.pi * df['hour'] / 24)
        df['cos_hour'] = np.cos(2 * np.pi * df['hour'] / 24)
        
        # 3. Lag Features
        for lag in self.lag_days:
            df[f'lag_{lag}d'] = df.groupby('sku_id')['quantity'].shift(lag * 24)
            
        # 4. Rolling Statistics
        df['rolling_mean_7d'] = df.groupby('sku_id')['quantity'].transform(
            lambda x: x.rolling(window=7*24, min_periods=1).mean()
        )
        
        return df.fillna(0)

def fourier_decomposition(series: pd.Series, n_harmonics: int = 3):
    """Decompose time series into Fourier components for trend/seasonality."""
    # Placeholder for actual decomposition logic if needed for complex signals
    pass
