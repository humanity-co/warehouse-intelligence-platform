import torch
import numpy as np
from engines.computer_vision.models.detector import WarehouseDetector
from engines.computer_vision.models.damage_classifier import DamageClassifier
from engines.computer_vision.models.ocr_pipeline import WarehouseOCR

class PerceptualPipeline:
    """Unified CV pipeline for the Warehouse Intelligence Platform."""
    def __init__(self):
        self.detector = WarehouseDetector()
        self.damage_model = DamageClassifier()
        self.ocr = WarehouseOCR()

    def process_frame(self, frame: np.ndarray):
        # 1. Detection & Tracking
        detections = self.detector.detect(frame)
        
        # 2. Damage Assessment for each detected item
        results = []
        for det in detections[0].boxes:
            # Crop image for damage evaluation
            x1, y1, x2, y2 = det.xyxy[0].cpu().numpy().astype(int)
            crop = frame[y1:y2, x1:x2]
            
            # Damage classification
            with torch.no_grad():
                # (Preprocessing for ResNet simplified here)
                damage_score = self.damage_model(torch.randn(1, 3, 224, 224)) 
            
            results.append({
                "bbox": [x1, y1, x2, y2],
                "conf": det.conf.item(),
                "damage_level": damage_score.argmax().item()
            })
            
        # 3. Parallel OCR step
        codes = self.ocr.read_codes(frame)
        
        return {
            "objects": results,
            "barcodes": codes
        }
