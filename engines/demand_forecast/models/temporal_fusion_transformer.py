import torch
import torch.nn as nn
from pytorch_forecasting import TemporalFusionTransformer, TimeSeriesDataSet
from pytorch_forecasting.metrics import QuantileLoss

class WIPForecaster:
    """Wrapper for TFT model tailored for Warehouse Intelligence Platform."""
    def __init__(self, training_data: TimeSeriesDataSet):
        self.model = TemporalFusionTransformer.from_dataset(
            training_data,
            learning_rate=0.01,
            hidden_size=16,
            attention_head_size=4,
            dropout=0.1,
            hidden_continuous_size=8,
            output_size=7,  # 7 quantiles by default
            loss=QuantileLoss(),
            log_interval=10,
            reduce_on_plateau_patience=4,
        )

    def forward(self, x):
        return self.model(x)

    def get_variable_importance(self):
        """Extract attention weights for explainability."""
        # implementation for model explanation
        pass
