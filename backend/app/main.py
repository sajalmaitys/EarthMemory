from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(
    title="EarthMemory API",
    description="Geospatial environmental intelligence backend for Sentinel-2 & Landsat change detection.",
    version="0.1.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health")
def health_check():
    return {"status": "ok", "service": "earthmemory-backend"}


@app.get("/api/domains")
def list_domains():
    return {
        "domains": [
            {"id": "forest", "name": "Forest & Vegetation"},
            {"id": "water", "name": "River & Lake Changes"},
            {"id": "urban", "name": "Urban Expansion"},
            {"id": "flood", "name": "Flood & Coastal"},
        ]
    }
