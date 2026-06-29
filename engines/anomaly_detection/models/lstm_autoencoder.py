import torch
import torch.nn as nn

class LSTMAutoencoder(nn.Module):
    """LSTM Autoencoder for sequential operational anomalies."""
    def __init__(self, n_features: int, embedding_dim: int = 64):
        super(LSTMAutoencoder, self).__init__()
        
        # Encoder
        self.encoder = nn.LSTM(n_features, embedding_dim, batch_first=True)
        # Decoder
        self.decoder = nn.LSTM(embedding_dim, n_features, batch_first=True)
        
    def forward(self, x):
        # x: [batch, seq_len, n_features]
        _, (hn, _) = self.encoder(x)
        # Reconstruct the sequence from the embedding
        reconstructed, _ = self.decoder(hn.repeat(1, x.size(1), 1))
        return reconstructed

def compute_anomaly_score(original, reconstructed):
    return torch.mean((original - reconstructed) ** 2, dim=(1, 2))
