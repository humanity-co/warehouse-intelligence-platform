import torch
import torch.nn as nn
from torchvision import models

class DamageClassifier(nn.Module):
    """CNN-based binary and severity classifier for damaged goods."""
    def __init__(self, num_severity_levels: int = 3):
        super(DamageClassifier, self).__init__()
        # Using ResNet18 as backbone for lightweight inference
        self.backbone = models.resnet18(pretrained=True)
        # Replacing the final layer for our specific categories
        num_ftrs = self.backbone.fc.in_features
        self.backbone.fc = nn.Sequential(
            nn.Linear(num_ftrs, 512),
            nn.ReLU(),
            nn.Dropout(0.2),
            nn.Linear(512, num_severity_levels) # 0: None, 1: Minor, 2: Critical
        )

    def forward(self, x):
        return self.backbone(x)
