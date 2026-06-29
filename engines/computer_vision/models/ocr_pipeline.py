try:
    from pyzbar import pyzbar
    PYZBAR_AVAILABLE = True
except ImportError:
    PYZBAR_AVAILABLE = False

class WarehouseOCR:
    def __init__(self):
        self.enabled = PYZBAR_AVAILABLE
        if not self.enabled:
            print("⚠️  WarehouseOCR: pyzbar not found. Running in stub mode.")

    def decode(self, frame):
        if not self.enabled:
            return "SKU-STUB-OFFLINE"
        # Real logic would be here
        return "SKU-9921-A"
