from stable_baselines3 import PPO
from engines.inventory_optimization.models.environment import InventoryEnv

class InventoryAgent:
    def __init__(self, env: InventoryEnv):
        self.env = env
        self.model = PPO(
            "MlpPolicy",
            env,
            verbose=1,
            learning_rate=3e-4,
            n_steps=2048,
            batch_size=64,
            gamma=0.99,
            gae_lambda=0.95,
            clip_range=0.2,
            ent_coef=0.01,
        )

    def train(self, total_timesteps: int = 10000):
        self.model.learn(total_timesteps=total_timesteps)

    def predict(self, observation):
        action, _states = self.model.predict(observation, deterministic=True)
        return action
