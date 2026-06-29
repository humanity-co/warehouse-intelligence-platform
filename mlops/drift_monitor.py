import numpy as np
import scipy.stats as stats

class DriftMonitor:
    """Monitoring for data and model drift using PSI (Population Stability Index)."""
    def __init__(self, baseline_data: np.ndarray):
        self.baseline = baseline_data

    def calculate_psi(self, current_data: np.ndarray, buckets: int = 10):
        """
        PSI = sum((Actual % - Expected %) * ln(Actual % / Expected %))
        Interpretation:
        < 0.1: No significant shift
        0.1 - 0.25: Moderate shift
        > 0.25: Significant shift, trigger retraining
        """
        def get_dist(data, bins):
            hist, _ = np.histogram(data, bins=bins)
            return hist / len(data)

        bins = np.linspace(min(self.baseline), max(self.baseline), buckets)
        expected_per = get_dist(self.baseline, bins)
        actual_per = get_dist(current_data, bins)
        
        # Avoid division by zero
        actual_per = np.where(actual_per == 0, 0.0001, actual_per)
        expected_per = np.where(expected_per == 0, 0.0001, expected_per)
        
        psi = np.sum((actual_per - expected_per) * np.log(actual_per / expected_per))
        return psi

    def check_retraining_trigger(self, current_data: np.ndarray):
        psi = self.calculate_psi(current_data)
        return psi > 0.25, psi
