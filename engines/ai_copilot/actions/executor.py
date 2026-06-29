import json

class ActionExecutor:
    """Translates NL intents into platform system calls."""
    def __init__(self, platform_api=None):
        self.api = platform_api

    def execute_intent(self, intent: str, params: dict):
        if intent == "trigger_reorder":
            return self._reorder(params.get("sku_id"), params.get("quantity"))
        elif intent == "start_audit":
            return self._audit(params.get("zone_id"))
        elif intent == "reroute_pickers":
            return self._reroute(params.get("obstacle_pos"))
        return {"status": "UNKNOWN_INTENT"}

    def _reorder(self, sku_id, quantity):
        return {"action": "PURCHASE_ORDER_CREATED", "sku_id": sku_id, "qty": quantity}

    def _audit(self, zone_id):
        return {"action": "CYCLE_COUNT_SCHEDULED", "zone_id": zone_id}

    def _reroute(self, obstacle):
        return {"action": "ROUTING_GRAPH_UPDATED", "avoid": obstacle}
