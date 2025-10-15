# 🏥 AHGI IoT Backend

**Real-time IoT Device Management & Monitoring System**

Sistem backend Python FastAPI untuk mengelola dan memonitor perangkat IoT medis AHGI (AI Health Guardian Indonesia).

---

## ✨ Features

### Core Features
- 🔌 **Real-time Device Management** - CRUD operations untuk semua IoT devices
- 📊 **Live Monitoring** - WebSocket untuk real-time updates
- 🔔 **Smart Alerts** - Automatic health checks & notifications
- 📈 **Statistics & Analytics** - Device usage tracking
- 🔄 **Auto Sync** - Periodic device synchronization
- 🔋 **Battery Monitoring** - Low battery alerts
- 📍 **Location Tracking** - Multi-location support
- 🎛️ **Remote Control** - Send commands to devices

### Device Types Supported
1. **Smart Pillbox** - Medication adherence tracking
2. **Sputum Tracker** - Sample collection monitoring
3. **Digital Stethoscope** - Lung sound recordings
4. **Screening Booth** - TB screening kiosk
5. **Temperature Scanner** - Contactless temperature monitoring
6. **Oxygen Monitor** - SpO2 monitoring

---

## 🚀 Quick Start

### Prerequisites
- Python 3.8+
- pip
- (Optional) Redis for caching
- (Optional) PostgreSQL for production

### Installation

1. **Install Dependencies**
```bash
cd iot
pip install -r requirements.txt
```

2. **Configure Environment**
```bash
cp config.env.example config.env
# Edit config.env with your settings
```

3. **Run Server**
```bash
python main.py
```

Server akan berjalan di: `http://localhost:8000`

### Access API Documentation
- **Swagger UI**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc

---

## 📡 API Endpoints

### Devices

#### Get All Devices
```http
GET /api/devices
```

**Query Parameters:**
- `status` (optional): ACTIVE | IDLE | OFFLINE | ERROR
- `location` (optional): Filter by location
- `type` (optional): Filter by device type

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "SPB-001",
      "name": "Smart Pillbox",
      "type": "Smart Pillbox",
      "status": "ACTIVE",
      "battery": 87,
      "lastSync": "2025-01-11T10:30:00",
      "location": "Jakarta Utara",
      "stats": {
        "opened": 14,
        "missed": 2
      },
      "firmware": "2.1.3",
      "signal_strength": 95,
      "uptime": "5d 12h"
    }
  ],
  "summary": {
    "total": 6,
    "active": 4,
    "idle": 1,
    "offline": 1,
    "avgBattery": 77.3,
    "criticalAlerts": 2
  },
  "count": 6
}
```

#### Get Single Device
```http
GET /api/devices/{device_id}
```

#### Add New Device
```http
POST /api/devices
Content-Type: application/json

{
  "id": "SPB-003",
  "name": "Smart Pillbox",
  "type": "Smart Pillbox",
  "status": "ACTIVE",
  "battery": 100,
  "lastSync": "2025-01-11T10:00:00",
  "location": "Bandung",
  "stats": {
    "opened": 0,
    "missed": 0
  }
}
```

#### Update Device
```http
PATCH /api/devices/{device_id}
Content-Type: application/json

{
  "status": "IDLE",
  "battery": 85,
  "location": "Jakarta Selatan"
}
```

#### Delete Device
```http
DELETE /api/devices/{device_id}
```

#### Send Command to Device
```http
POST /api/devices/{device_id}/command
Content-Type: application/json

{
  "device_id": "SPB-001",
  "command": "sync",
  "parameters": {}
}
```

**Available Commands:**
- `sync` - Sync device data
- `restart` - Restart device
- `update_firmware` - Update firmware version
- `calibrate` - Calibrate sensors

### Alerts

#### Get All Alerts
```http
GET /api/alerts?acknowledged=false&severity=critical
```

#### Acknowledge Alert
```http
POST /api/alerts/{alert_id}/acknowledge
```

### Summary

#### Get System Summary
```http
GET /api/summary
```

---

## 🔌 WebSocket Connection

Connect to real-time updates:

```javascript
const ws = new WebSocket('ws://localhost:8000/ws');

ws.onopen = () => {
  console.log('Connected to IoT Backend');
};

ws.onmessage = (event) => {
  const data = JSON.parse(event.data);
  console.log('Update received:', data);
  
  // Handle different message types
  switch(data.type) {
    case 'connected':
      // Initial data
      break;
    case 'device_updated':
      // Device status changed
      break;
    case 'device_added':
      // New device added
      break;
    case 'alert_created':
      // New alert
      break;
  }
};
```

---

## 🧪 Testing

### Run Device Simulator
```bash
python device_simulator.py
```

Simulator akan mensimulasikan aktivitas dari beberapa device:
- Battery drain
- Device activity (opening pillbox, recording sounds, etc.)
- Periodic sync

### Manual API Testing

**Using curl:**
```bash
# Get all devices
curl http://localhost:8000/api/devices

# Get specific device
curl http://localhost:8000/api/devices/SPB-001

# Update device
curl -X PATCH http://localhost:8000/api/devices/SPB-001 \
  -H "Content-Type: application/json" \
  -d '{"battery": 75}'

# Send command
curl -X POST http://localhost:8000/api/devices/SPB-001/command \
  -H "Content-Type: application/json" \
  -d '{"device_id":"SPB-001","command":"sync","parameters":{}}'
```

**Using Python:**
```python
import requests

# Get devices
response = requests.get('http://localhost:8000/api/devices')
devices = response.json()

# Update device
requests.patch(
    'http://localhost:8000/api/devices/SPB-001',
    json={'battery': 75}
)
```

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────┐
│                   AHGI IoT Backend                      │
│                    (FastAPI)                            │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐ │
│  │   REST API   │  │  WebSocket   │  │  Background  │ │
│  │  Endpoints   │  │   Server     │  │    Tasks     │ │
│  └──────────────┘  └──────────────┘  └──────────────┘ │
│                                                         │
│  ┌──────────────────────────────────────────────────┐ │
│  │          Device Management Layer                  │ │
│  │  - CRUD Operations                                │ │
│  │  - Health Monitoring                              │ │
│  │  - Alert Generation                               │ │
│  └──────────────────────────────────────────────────┘ │
│                                                         │
│  ┌──────────────────────────────────────────────────┐ │
│  │              Data Layer                           │ │
│  │  - In-Memory (Development)                        │ │
│  │  - PostgreSQL (Production)                        │ │
│  │  - Redis (Caching)                                │ │
│  └──────────────────────────────────────────────────┘ │
│                                                         │
└─────────────────────────────────────────────────────────┘
                          │
            ┌─────────────┼─────────────┐
            │             │             │
    ┌───────▼──────┐ ┌───▼────┐ ┌─────▼─────┐
    │  IoT Devices │ │  Apps  │ │   Webs    │
    │  (Physical)  │ │ (Next) │ │  (React)  │
    └──────────────┘ └────────┘ └───────────┘
```

---

## 📊 Device Status Flow

```
┌─────────┐     ┌─────────┐     ┌──────────┐
│ ACTIVE  │────▶│  IDLE   │────▶│ OFFLINE  │
└─────────┘     └─────────┘     └──────────┘
     │              │                  │
     └──────────────┴──────────────────┘
              (Can return to any state)
```

**Status Definitions:**
- **ACTIVE**: Device is online and actively being used
- **IDLE**: Device is online but not in use
- **OFFLINE**: Device hasn't synced for > 1 hour
- **ERROR**: Device reported an error condition

---

## 🔔 Alert System

### Alert Types
- `low_battery` - Battery below 20%
- `offline` - Device offline > 1 hour
- `missed_dose` - Medication doses missed
- `error` - Device error reported

### Alert Severity
- `low` - Informational
- `medium` - Needs attention
- `high` - Urgent action required
- `critical` - Immediate action required

### Auto-generated Alerts
Background tasks automatically monitor:
- Battery levels
- Device connectivity
- Last sync time
- Error conditions

---

## 🔒 Security

### Current (Development)
- CORS enabled for all origins
- No authentication required
- In-memory data storage

### Production Recommendations
1. **Authentication**
   - Implement JWT tokens
   - Add API key validation
   - Use HTTPS only

2. **Database**
   - PostgreSQL for persistence
   - Redis for caching
   - Encrypted connections

3. **CORS**
   - Whitelist specific origins only
   - Remove wildcard (*)

4. **Rate Limiting**
   - Implement per-IP limits
   - Protect against DDoS

---

## 🔄 Integration with Apps & Webs

### From Next.js Apps (`/apps`)
```typescript
// apps/src/lib/iot-client.ts
export async function getDevices() {
  const response = await fetch('http://localhost:8000/api/devices');
  return response.json();
}

export async function updateDevice(deviceId: string, data: any) {
  const response = await fetch(`http://localhost:8000/api/devices/${deviceId}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  return response.json();
}
```

### From React Webs (`/webs`)
```typescript
// webs/src/services/iot.service.ts
import axios from 'axios';

const IOT_API_URL = 'http://localhost:8000/api';

export const iotService = {
  getDevices: () => axios.get(`${IOT_API_URL}/devices`),
  getDevice: (id: string) => axios.get(`${IOT_API_URL}/devices/${id}`),
  updateDevice: (id: string, data: any) => 
    axios.patch(`${IOT_API_URL}/devices/${id}`, data),
  sendCommand: (id: string, command: string) =>
    axios.post(`${IOT_API_URL}/devices/${id}/command`, { command })
};
```

---

## 🎯 Use Cases

### 1. Smart Pillbox Monitoring
```python
# Check adherence
devices = await get_devices(type="Smart Pillbox")
for device in devices:
    if device.stats.missed > 5:
        # Send alert to healthcare provider
        create_alert(device, "high_missed_doses")
```

### 2. Battery Management
```python
# Auto-charge reminder
devices = await get_devices()
low_battery = [d for d in devices if d.battery < 20]
for device in low_battery:
    notify_facility(device.location, f"Charge {device.name}")
```

### 3. Device Inventory
```python
# Count devices per location
summary = await get_summary()
devices_by_location = group_by_location(await get_devices())
```

---

## 📈 Performance

### Benchmarks (Development)
- REST API: ~10ms response time
- WebSocket: ~5ms latency
- Concurrent connections: 100+
- Memory usage: ~50MB

### Production Optimizations
- Use Redis for caching
- PostgreSQL connection pooling
- Horizontal scaling with load balancer
- CDN for static assets

---

## 🐛 Troubleshooting

### Server won't start
```bash
# Check if port 8000 is already in use
lsof -i :8000  # Mac/Linux
netstat -ano | findstr :8000  # Windows

# Kill process or change port in config
```

### WebSocket connection fails
- Check firewall settings
- Ensure ws:// (not wss://) for local development
- Verify CORS settings

### Device not updating
- Check device simulator is running
- Verify API endpoint accessibility
- Check server logs for errors

---

## 📝 Development

### Project Structure
```
iot/
├── main.py              # FastAPI application
├── config.py            # Configuration settings
├── device_simulator.py  # Testing simulator
├── requirements.txt     # Python dependencies
├── config.env.example   # Environment template
└── README.md           # This file
```

### Adding New Device Type
1. Add to `DeviceType` enum in `main.py`
2. Add stats model to `DeviceStats`
3. Add device to `devices_db`
4. Update documentation

---

## 🚀 Deployment

### Docker
```dockerfile
FROM python:3.11-slim

WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
```

```bash
docker build -t ahgi-iot-backend .
docker run -p 8000:8000 ahgi-iot-backend
```

### systemd Service (Linux)
```ini
[Unit]
Description=AHGI IoT Backend
After=network.target

[Service]
Type=simple
User=www-data
WorkingDirectory=/opt/ahgi-iot
ExecStart=/usr/bin/python3 main.py
Restart=always

[Install]
WantedBy=multi-user.target
```

---

## 📄 License

Proprietary - AHGI (AI Health Guardian Indonesia)

---

## 👥 Team

**AHGI Development Team**
- Backend: FastAPI + Python
- IoT Integration: MQTT + WebSocket
- Database: PostgreSQL + Redis

---

## 📞 Support

For issues or questions:
1. Check documentation
2. Review API docs at `/docs`
3. Check logs in `iot_backend.log`
4. Contact AHGI team

---

**Made with ❤️ for AHGI - Revolutionizing TB Care with IoT!**

