# Model Documentation & Selection Rationale

## 1. Demand Forecasting
- **Selected**: **Temporal Fusion Transformer (TFT)**
- **Alternatives Considered**: 
    - *DeepAR*: Strong, but lacks the multi-head attention mechanism that provides the variable importance used for operational explainability.
    - *Prophet*: Too simple for multi-SKU interactions and high-dimensional covariates.
- **Justification**: TFT's ability to handle static metadata (SKU category) alongside dynamic inputs (promotions, price) and its quantile output (P10, P50, P90) makes it the gold standard for inventory risk management.

## 2. Inventory Optimization
- **Selected**: **Proximal Policy Optimization (PPO)**
- **Alternatives Considered**:
    - *Q-Learning (DQN)*: Struggles with continuous action spaces (e.g., reorder quantity can be any integer in a large range).
    - *Classic (s, S) Policy*: Static and fails to adapt to non-stationary demand patterns.
- **Justification**: PPO offers a stable training signal and handles the hybrid discrete-continuous action space of warehouse replenishment effectively.

## 3. Computer Vision
- **Selected**: **YOLOv8**
- **Alternatives Considered**:
    - *Faster R-CNN*: Higher accuracy in some cases but too slow for real-time warehouse camera streams.
    - *EfficientDet*: Good balance, but YOLOv8 has superior community support and deployment tooling (TensorRT/ONNX).
- **Justification**: Real-time perception is non-negotiable for safety and live inventory tracking.

## 4. Pick Path Optimization
- **Selected**: **Graph Neural Network (GNN) + RL**
- **Alternatives Considered**:
    - *Dijkstra/A**: Fast but optimal only for single agents; fails to account for dynamic congestion or multi-order batching.
    - *Genetic Algorithms*: Often too slow for real-time sub-second rerouting.
- **Justification**: GNNs capture the spatial topology of the warehouse, allowing the RL agent to generalize across different warehouse layouts without retraining.

## 5. Predictive Maintenance
- **Selected**: **Temporal Convolutional Network (TCN)**
- **Alternatives Considered**:
    - *LSTM*: Prone to vanishing gradients over long IoT sequences.
    - *Random Forest*: Fails to capture the temporal evolution of sensor degradation.
- **Justification**: TCN's causal convolutions ensure that predictions only depend on past data, and its architecture is more efficient to train than standard RNNs.
