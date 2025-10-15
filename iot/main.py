"""
AHGI IoT Backend
FastAPI server untuk mengelola perangkat IoT medis
Real-time monitoring, control, dan data sync
"""

from fastapi import FastAPI, HTTPException, WebSocket, WebSocketDisconnect
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from pydantic import BaseModel
from typing import List, Optional, Dict
from datetime import datetime, timedelta
import asyncio
import json
from enum import Enum

# Initialize FastAPI
app = FastAPI(
    title="AHGI IoT Backend",
    description="IoT Device Management & Real-time Monitoring",
    version="1.0.0"
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify exact origins
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Enums
class DeviceStatus(str, Enum):
    ACTIVE = "ACTIVE"
    IDLE = "IDLE"
    OFFLINE = "OFFLINE"
    ERROR = "ERROR"

class DeviceType(str, Enum):
    SMART_PILLBOX = "Smart Pillbox"
    SPUTUM_TRACKER = "Sputum Tracker"
    DIGITAL_STETHOSCOPE = "Digital Stethoscope"
    SCREENING_BOOTH = "Screening Booth"
    TEMPERATURE_SCANNER = "Temperature Scanner"
    OXYGEN_MONITOR = "Oxygen Monitor"

# Pydantic Models
class DeviceStats(BaseModel):
    opened: Optional[int] = 0
    missed: Optional[int] = 0
    collected: Optional[int] = 0
    delivered: Optional[int] = 0
    tested: Optional[int] = 0
    recordings: Optional[int] = 0
    screenings: Optional[int] = 0
    measurements: Optional[int] = 0

class Device(BaseModel):
    id: str
    name: str
    type: DeviceType
    status: DeviceStatus
    battery: int
    lastSync: datetime
    location: str
    stats: DeviceStats
    firmware: Optional[str] = "1.0.0"
    signal_strength: Optional[int] = 100
    uptime: Optional[str] = "0d 0h"

class DeviceUpdate(BaseModel):
    status: Optional[DeviceStatus] = None
    battery: Optional[int] = None
    location: Optional[str] = None
    stats: Optional[DeviceStats] = None

class DeviceCommand(BaseModel):
    device_id: str
    command: str  # "sync", "restart", "update_firmware", "calibrate"
    parameters: Optional[Dict] = {}

class Alert(BaseModel):
    id: str
    device_id: str
    device_name: str
    type: str  # "low_battery", "offline", "missed_dose", "error"
    message: str
    severity: str  # "low", "medium", "high", "critical"
    timestamp: datetime
    acknowledged: bool = False

# In-memory database (in production, use PostgreSQL/MongoDB)
devices_db: Dict[str, Device] = {
    "SPB-001": Device(
        id="SPB-001",
        name="Smart Pillbox",
        type=DeviceType.SMART_PILLBOX,
        status=DeviceStatus.ACTIVE,
        battery=87,
        lastSync=datetime.now() - timedelta(minutes=2),
        location="Jakarta Utara",
        stats=DeviceStats(opened=14, missed=2),
        firmware="2.1.3",
        signal_strength=95,
        uptime="5d 12h"
    ),
    "SST-001": Device(
        id="SST-001",
        name="Sputum Tracker",
        type=DeviceType.SPUTUM_TRACKER,
        status=DeviceStatus.ACTIVE,
        battery=92,
        lastSync=datetime.now() - timedelta(minutes=5),
        location="Surabaya",
        stats=DeviceStats(collected=8, delivered=7, tested=6),
        firmware="1.8.2",
        signal_strength=88,
        uptime="12d 3h"
    ),
    "DST-001": Device(
        id="DST-001",
        name="Digital Stethoscope",
        type=DeviceType.DIGITAL_STETHOSCOPE,
        status=DeviceStatus.IDLE,
        battery=65,
        lastSync=datetime.now() - timedelta(hours=1),
        location="Bandung",
        stats=DeviceStats(recordings=24),
        firmware="3.0.1",
        signal_strength=72,
        uptime="8d 18h"
    ),
    "SBH-001": Device(
        id="SBH-001",
        name="Screening Booth",
        type=DeviceType.SCREENING_BOOTH,
        status=DeviceStatus.ACTIVE,
        battery=100,
        lastSync=datetime.now(),
        location="Medan",
        stats=DeviceStats(screenings=156),
        firmware="2.5.0",
        signal_strength=100,
        uptime="3d 6h"
    ),
    "SPB-002": Device(
        id="SPB-002",
        name="Smart Pillbox",
        type=DeviceType.SMART_PILLBOX,
        status=DeviceStatus.OFFLINE,
        battery=12,
        lastSync=datetime.now() - timedelta(days=2),
        location="Makassar",
        stats=DeviceStats(opened=6, missed=8),
        firmware="2.1.0",
        signal_strength=0,
        uptime="0d 0h"
    ),
    "DST-002": Device(
        id="DST-002",
        name="Digital Stethoscope",
        type=DeviceType.DIGITAL_STETHOSCOPE,
        status=DeviceStatus.ACTIVE,
        battery=78,
        lastSync=datetime.now() - timedelta(minutes=15),
        location="Yogyakarta",
        stats=DeviceStats(recordings=42),
        firmware="3.0.1",
        signal_strength=82,
        uptime="15d 9h"
    ),
}

alerts_db: List[Alert] = [
    Alert(
        id="alert-1",
        device_id="SPB-002",
        device_name="Smart Pillbox",
        type="offline",
        message="Device has been offline for 2 days",
        severity="critical",
        timestamp=datetime.now() - timedelta(hours=2),
        acknowledged=False
    ),
    Alert(
        id="alert-2",
        device_id="SPB-002",
        device_name="Smart Pillbox",
        type="low_battery",
        message="Battery critically low (12%)",
        severity="high",
        timestamp=datetime.now() - timedelta(hours=3),
        acknowledged=False
    ),
    Alert(
        id="alert-3",
        device_id="SPB-001",
        device_name="Smart Pillbox",
        type="missed_dose",
        message="2 doses missed today",
        severity="medium",
        timestamp=datetime.now() - timedelta(minutes=30),
        acknowledged=False
    ),
]

# WebSocket connections
active_connections: List[WebSocket] = []

# Helper Functions
def get_device_summary():
    """Get summary statistics of all devices"""
    total = len(devices_db)
    active = sum(1 for d in devices_db.values() if d.status == DeviceStatus.ACTIVE)
    idle = sum(1 for d in devices_db.values() if d.status == DeviceStatus.IDLE)
    offline = sum(1 for d in devices_db.values() if d.status == DeviceStatus.OFFLINE)
    
    avg_battery = sum(d.battery for d in devices_db.values()) / total if total > 0 else 0
    critical_alerts = sum(1 for a in alerts_db if not a.acknowledged and a.severity == "critical")
    
    return {
        "total": total,
        "active": active,
        "idle": idle,
        "offline": offline,
        "avgBattery": round(avg_battery, 1),
        "criticalAlerts": critical_alerts,
        "lastUpdated": datetime.now().isoformat()
    }

async def broadcast_update(message: dict):
    """Broadcast update to all WebSocket connections"""
    for connection in active_connections:
        try:
            await connection.send_json(message)
        except:
            active_connections.remove(connection)

# API Endpoints

@app.get("/")
async def root():
    """Health check endpoint"""
    return {
        "service": "AHGI IoT Backend",
        "status": "running",
        "version": "1.0.0",
        "timestamp": datetime.now().isoformat()
    }

@app.get("/api/devices", response_model=Dict)
async def get_devices(
    status: Optional[DeviceStatus] = None,
    location: Optional[str] = None,
    type: Optional[DeviceType] = None
):
    """Get all devices with optional filters"""
    devices = list(devices_db.values())
    
    # Apply filters
    if status:
        devices = [d for d in devices if d.status == status]
    if location:
        devices = [d for d in devices if location.lower() in d.location.lower()]
    if type:
        devices = [d for d in devices if d.type == type]
    
    return {
        "success": True,
        "data": devices,
        "summary": get_device_summary(),
        "count": len(devices),
        "timestamp": datetime.now().isoformat()
    }

@app.get("/api/devices/{device_id}", response_model=Dict)
async def get_device(device_id: str):
    """Get specific device by ID"""
    device = devices_db.get(device_id)
    if not device:
        raise HTTPException(status_code=404, detail="Device not found")
    
    return {
        "success": True,
        "data": device,
        "timestamp": datetime.now().isoformat()
    }

@app.post("/api/devices", response_model=Dict)
async def add_device(device: Device):
    """Add new device"""
    if device.id in devices_db:
        raise HTTPException(status_code=400, detail="Device already exists")
    
    devices_db[device.id] = device
    
    # Broadcast update
    await broadcast_update({
        "type": "device_added",
        "data": device.dict()
    })
    
    return {
        "success": True,
        "message": "Device added successfully",
        "data": device,
        "timestamp": datetime.now().isoformat()
    }

@app.patch("/api/devices/{device_id}", response_model=Dict)
async def update_device(device_id: str, update: DeviceUpdate):
    """Update device information"""
    device = devices_db.get(device_id)
    if not device:
        raise HTTPException(status_code=404, detail="Device not found")
    
    # Update fields
    if update.status:
        device.status = update.status
    if update.battery is not None:
        device.battery = update.battery
    if update.location:
        device.location = update.location
    if update.stats:
        device.stats = update.stats
    
    device.lastSync = datetime.now()
    
    # Broadcast update
    await broadcast_update({
        "type": "device_updated",
        "data": device.dict()
    })
    
    return {
        "success": True,
        "message": "Device updated successfully",
        "data": device,
        "timestamp": datetime.now().isoformat()
    }

@app.delete("/api/devices/{device_id}", response_model=Dict)
async def delete_device(device_id: str):
    """Delete device"""
    if device_id not in devices_db:
        raise HTTPException(status_code=404, detail="Device not found")
    
    device = devices_db.pop(device_id)
    
    # Broadcast update
    await broadcast_update({
        "type": "device_deleted",
        "data": {"id": device_id}
    })
    
    return {
        "success": True,
        "message": "Device deleted successfully",
        "data": device,
        "timestamp": datetime.now().isoformat()
    }

@app.post("/api/devices/{device_id}/command", response_model=Dict)
async def send_device_command(device_id: str, command: DeviceCommand):
    """Send command to device"""
    device = devices_db.get(device_id)
    if not device:
        raise HTTPException(status_code=404, detail="Device not found")
    
    # Process command
    result = await process_device_command(device, command)
    
    # Broadcast update
    await broadcast_update({
        "type": "command_executed",
        "data": {
            "device_id": device_id,
            "command": command.command,
            "result": result
        }
    })
    
    return {
        "success": True,
        "message": f"Command '{command.command}' executed",
        "result": result,
        "timestamp": datetime.now().isoformat()
    }

async def process_device_command(device: Device, command: DeviceCommand) -> Dict:
    """Process device command"""
    if command.command == "sync":
        device.lastSync = datetime.now()
        return {"status": "synced", "timestamp": device.lastSync.isoformat()}
    
    elif command.command == "restart":
        device.status = DeviceStatus.ACTIVE
        device.lastSync = datetime.now()
        return {"status": "restarted", "uptime": "0d 0h"}
    
    elif command.command == "update_firmware":
        version = command.parameters.get("version", "latest")
        device.firmware = version
        return {"status": "updated", "firmware": version}
    
    elif command.command == "calibrate":
        return {"status": "calibrated", "timestamp": datetime.now().isoformat()}
    
    else:
        return {"status": "unknown_command"}

@app.get("/api/alerts", response_model=Dict)
async def get_alerts(
    acknowledged: Optional[bool] = None,
    severity: Optional[str] = None
):
    """Get all alerts with optional filters"""
    alerts = alerts_db.copy()
    
    if acknowledged is not None:
        alerts = [a for a in alerts if a.acknowledged == acknowledged]
    if severity:
        alerts = [a for a in alerts if a.severity == severity]
    
    # Sort by timestamp (newest first)
    alerts.sort(key=lambda x: x.timestamp, reverse=True)
    
    return {
        "success": True,
        "data": alerts,
        "count": len(alerts),
        "unacknowledged": sum(1 for a in alerts_db if not a.acknowledged),
        "timestamp": datetime.now().isoformat()
    }

@app.post("/api/alerts/{alert_id}/acknowledge", response_model=Dict)
async def acknowledge_alert(alert_id: str):
    """Acknowledge an alert"""
    alert = next((a for a in alerts_db if a.id == alert_id), None)
    if not alert:
        raise HTTPException(status_code=404, detail="Alert not found")
    
    alert.acknowledged = True
    
    # Broadcast update
    await broadcast_update({
        "type": "alert_acknowledged",
        "data": alert.dict()
    })
    
    return {
        "success": True,
        "message": "Alert acknowledged",
        "data": alert,
        "timestamp": datetime.now().isoformat()
    }

@app.get("/api/summary", response_model=Dict)
async def get_summary():
    """Get overall system summary"""
    return {
        "success": True,
        "data": get_device_summary(),
        "timestamp": datetime.now().isoformat()
    }

# WebSocket endpoint for real-time updates
@app.websocket("/ws")
async def websocket_endpoint(websocket: WebSocket):
    """WebSocket connection for real-time device updates"""
    await websocket.accept()
    active_connections.append(websocket)
    
    try:
        # Send initial data
        await websocket.send_json({
            "type": "connected",
            "data": {
                "devices": [d.dict() for d in devices_db.values()],
                "summary": get_device_summary()
            }
        })
        
        # Keep connection alive and handle incoming messages
        while True:
            data = await websocket.receive_text()
            # Echo back or process commands
            await websocket.send_json({
                "type": "message_received",
                "data": data
            })
            
    except WebSocketDisconnect:
        active_connections.remove(websocket)

# Background task for simulating device updates
@app.on_event("startup")
async def startup_event():
    """Start background tasks"""
    asyncio.create_task(simulate_device_updates())
    asyncio.create_task(check_device_health())

async def simulate_device_updates():
    """Simulate periodic device updates"""
    while True:
        await asyncio.sleep(30)  # Every 30 seconds
        
        # Update random device
        import random
        device_id = random.choice(list(devices_db.keys()))
        device = devices_db[device_id]
        
        # Simulate battery drain
        if device.battery > 0 and device.status != DeviceStatus.OFFLINE:
            device.battery = max(0, device.battery - random.randint(0, 2))
        
        # Update last sync for active devices
        if device.status == DeviceStatus.ACTIVE:
            device.lastSync = datetime.now()
        
        # Broadcast update
        await broadcast_update({
            "type": "device_updated",
            "data": device.dict()
        })

async def check_device_health():
    """Check device health and generate alerts"""
    while True:
        await asyncio.sleep(60)  # Every 60 seconds
        
        for device in devices_db.values():
            # Check battery
            if device.battery < 20 and device.status != DeviceStatus.OFFLINE:
                alert = Alert(
                    id=f"alert-{datetime.now().timestamp()}",
                    device_id=device.id,
                    device_name=device.name,
                    type="low_battery",
                    message=f"Battery low ({device.battery}%)",
                    severity="high" if device.battery < 15 else "medium",
                    timestamp=datetime.now(),
                    acknowledged=False
                )
                if not any(a.device_id == device.id and a.type == "low_battery" and not a.acknowledged for a in alerts_db):
                    alerts_db.append(alert)
                    await broadcast_update({
                        "type": "alert_created",
                        "data": alert.dict()
                    })
            
            # Check offline status
            if (datetime.now() - device.lastSync).total_seconds() > 3600:  # 1 hour
                if device.status != DeviceStatus.OFFLINE:
                    device.status = DeviceStatus.OFFLINE
                    await broadcast_update({
                        "type": "device_offline",
                        "data": device.dict()
                    })

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(
        "main:app",
        host="0.0.0.0",
        port=8000,
        reload=True,
        log_level="info"
    )

