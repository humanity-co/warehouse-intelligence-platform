import numpy as np
from lifelines import WeibullFitter

class SurvivalModel:
    """Survival analysis for time-to-failure estimation."""
    def __init__(self):
        self.wf = WeibullFitter()

    def fit(self, durations, event_observed):
        """
        durations: time until failure or censoring
        event_observed: 1 if failure, 0 if censored
        """
        self.wf.fit(durations, event_observed)

    def predict_survival_function(self, times):
        return self.wf.survival_function_at_times(times)

    def predict_hazard(self, times):
        return self.wf.hazard_at_times(times)
