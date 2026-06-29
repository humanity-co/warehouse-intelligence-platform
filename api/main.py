from fastapi import FastAPI, Depends, HTTPException, Security
from fastapi.middleware.cors import CORSMiddleware
from api.routers import forecast, inventory, vision, slotting, routing, anomaly, maintenance, copilot, events

app = FastAPI(
    title="Warehouse Intelligence Platform API",
    description="AI-first WMS Central Nervous System",
    version="1.0.0"
)

# CORS for Next.js frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include Routers
app.include_router(forecast.router, prefix="/api/v1/forecast", tags=["Temporal Intelligence"])
app.include_router(inventory.router, prefix="/api/v1/inventory", tags=["Decision Intelligence"])
app.include_router(vision.router, prefix="/api/v1/vision", tags=["Perceptual Intelligence"])
app.include_router(slotting.router, prefix="/api/v1/slotting", tags=["Spatial Intelligence"])
app.include_router(routing.router, prefix="/api/v1/routing", tags=["Routing Intelligence"])
app.include_router(anomaly.router, prefix="/api/v1/anomaly", tags=["Vigilance Intelligence"])
app.include_router(maintenance.router, prefix="/api/v1/maintenance", tags=["Equipment Intelligence"])
app.include_router(copilot.router, prefix="/api/v1/copilot", tags=["Conversational Intelligence"])
app.include_router(events.router, prefix="/api/v1/events", tags=["System Events"])

@app.get("/health")
async def health_check():
    return {"status": "operational", "version": "1.0.0"}
