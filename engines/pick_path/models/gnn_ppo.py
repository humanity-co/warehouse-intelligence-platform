import torch
import torch.nn as nn
from torch_geometric.nn import GCNConv

class GNNRouter(nn.Module):
    """GNN policy for dynamic multi-order batch routing."""
    def __init__(self, node_features: int, hidden_dim: int = 64):
        super(GNNRouter, self).__init__()
        self.conv1 = GCNConv(node_features, hidden_dim)
        self.conv2 = GCNConv(hidden_dim, hidden_dim)
        self.fc = nn.Linear(hidden_dim, 2) # [X, Y] next move probability

    def forward(self, x, edge_index, edge_weight):
        # x: Node features [current_pos, target_pos, congestion]
        x = torch.relu(self.conv1(x, edge_index, edge_weight))
        x = torch.relu(self.conv2(x, edge_index, edge_weight))
        # Global pooling if predicting next best node for batch
        return self.fc(x)
