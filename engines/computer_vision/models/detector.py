try:
    from ultralytics import YOLO
    YOLO_AVAILABLE = True
except ImportError:
    YOLO_AVAILABLE = False

class WarehouseDetector:
    def __init__(self, model_path: str = "yolov8n.pt"):
        self.enabled = YOLO_AVAILABLE
        if self.enabled:
            try:
                self.model = YOLO(model_path)
            except:
                self.enabled = False
        
        if not self.enabled:
            print("⚠️  WarehouseDetector: ultralytics/YOLO not found or load failed. Running in stub mode.")

    def detect(self, frame):
        if not self.enabled:
            return []
        return self.model(frame)
