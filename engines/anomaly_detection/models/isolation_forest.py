from sklearn.ensemble import IsolationForest
import numpy as np

class InventoryAnomalyDetector:
    """Isolation Forest for tabular inventory discrepancies."""
    def __init__(self, contamination=0.01):
        self.model = IsolationForest(contamination=contamination, random_state=42)

    def fit(self, X: np.ndarray):
        # X: [sku_metrics]
        self.model.fit(X)

    def predict(self, X: np.ndarray):
        # returns 1 for normal, -1 for anomaly
        return self.model.predict(X)

    def get_scores(self, X: np.ndarray):
        return self.model.decision_function(X)
