import mlflow
import os

def setup_mlflow(experiment_name: str = "WIP_Forecasting"):
    mlflow.set_tracking_uri(os.getenv("MLFLOW_TRACKING_URI", "http://localhost:5000"))
    mlflow.set_experiment(experiment_name)
    print(f"MLflow tracking established for: {experiment_name}")

def log_model_run(params: dict, metrics: dict, model_path: str):
    with mlflow.start_run():
        mlflow.log_params(params)
        mlflow.log_metrics(metrics)
        mlflow.log_artifact(model_path)
        print("Model run logged to MLflow registry.")
