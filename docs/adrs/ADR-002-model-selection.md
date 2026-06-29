# ADR-002: Model Selection for Core AI Engines

## Status
Accepted

## Context
We need to select the most appropriate architectures for the 8 intelligence engines defined in the platform mandate.

## Decision
- **Demand Forecasting**: **Temporal Fusion Transformer (TFT)**. 
    - *Rationale*: Exceptional at handling multi-horizon forecasting with both static and dynamic covariates. Multi-head attention allows for interpretability (variable importance).
- **Inventory Optimization**: **Proximal Policy Optimization (PPO)**.
    - *Rationale*: Robust reinforcement learning algorithm for discrete and continuous action spaces. Well-suited for high-dimensional sequential decision problems like warehouse reordering.
- **Computer Vision**: **YOLOv8** + **DETR**.
    - *Rationale*: YOLOv8 for real-time inference speed; DETR for complex scene context where attention is required for object-relationship understanding.
- **Predictive Maintenance**: **Temporal Convolutional Networks (TCN)**.
    - *Rationale*: TCNs outperform LSTMs for long-sequence time-series (RUL prediction) due to dilated convolutions and causal layers.
- **AI Copilot**: **RAG (Retrieval-Augmented Generation)** with **FAISS**.
    - *Rationale*: Grounding the LLM in operational logs and warehouse state is critical for "Explainable Intelligence."

## Consequences
- Requires specialized training pipelines for each model type.
- MLOps layer must support heterogenous model formats (PyTorch, ONNX, etc.).
