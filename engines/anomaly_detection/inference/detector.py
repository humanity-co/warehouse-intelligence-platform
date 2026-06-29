import numpy as np
import torch
from engines.anomaly_detection.models.isolation_forest import InventoryAnomalyDetector
from engines.anomaly_detection.models.lstm_autoencoder import LSTMAutoencoder

class AnomalyScorer:
    """Unified scoring engine for operational anomalies."""
    def __init__(self):
        self.inventory_detector = InventoryAnomalyDetector()
        self.sequence_detector = LSTMAutoencoder(n_features=5)

    def score_inventory_batch(self, X: np.ndarray):
        scores = self.inventory_detector.get_scores(X)
        # Normalize to 0-1 (0 being normal, 1 being extreme anomaly)
        normalized_scores = (scores.max() - scores) / (scores.max() - scores.min())
        return normalized_scores

    def score_sequence(self, sequence: torch.Tensor):
        with torch.no_grad():
            reconstructed = self.sequence_detector(sequence)
            # Use MSE as the anomaly score
            mse = torch.mean((sequence - reconstructed) ** 2, dim=(1, 2))
            return mse.item()
