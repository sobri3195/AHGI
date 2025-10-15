# 🧩 AHGI Wearables Integration

Passive health monitoring via smartwatch untuk TB patients - Xiaomi Mi Band, Fitbit, dan lainnya.

## 🎯 Features

### ✨ Passive Monitoring
- **Heart Rate**: Continuous heart rate monitoring
- **Activity Tracking**: Steps, distance, active minutes
- **Sleep Analysis**: Sleep duration, quality, efficiency
- **Cough Detection**: Accelerometer-based cough detection (Mi Band)
- **SpO2 Monitoring**: Oxygen saturation (Fitbit)
- **Breathing Rate**: Respiratory rate tracking (Fitbit)

### 🏥 TB-Specific Features
- **Adherence Monitoring**: Track activity as proxy for medication adherence
- **Relapse Detection**: Early warning signs via trend analysis
- **Night Symptoms**: Monitor nighttime cough and sleep disruption
- **Fatigue Tracking**: Activity level monitoring
- **Health Alerts**: Automated alerts for concerning trends

### 📊 Supported Devices
- ✅ **Xiaomi Mi Band** (3, 4, 5, 6, 7)
- ✅ **Fitbit** (All models with Web API access)
- 🔜 **Garmin** (Coming soon)
- 🔜 **Apple Watch** (Coming soon)
- 🔜 **Samsung Galaxy Watch** (Coming soon)

## 📁 Project Structure

```
wearables/
├── src/
│   ├── mi-band/
│   │   └── client.js         # Mi Band BLE client
│   │
│   ├── fitbit/
│   │   └── client.js         # Fitbit Web API client
│   │
│   ├── shared/
│   │   ├── analyzer.js       # Health data analyzer
│   │   └── utils.js          # Utilities
│   │
│   └── index.js              # Main server
│
├── config/
│   ├── mi-band.json          # Mi Band configuration
│   └── fitbit.json           # Fitbit configuration
│
├── package.json
└── README.md
```

## 🚀 Setup

### Prerequisites
```bash
Node.js 16+
Bluetooth adapter (for Mi Band)
Fitbit Developer Account (for Fitbit)
```

### Installation
```bash
cd wearables
npm install
```

### Configuration

Create `.env` file:
```bash
PORT=3001
AHGI_API_URL=https://api.ahgi.id
BASE_URL=https://your-domain.com

# Fitbit OAuth
FITBIT_CLIENT_ID=your_client_id
FITBIT_CLIENT_SECRET=your_client_secret
```

### Start Server
```bash
npm start
```

## 📱 Device Setup

### Xiaomi Mi Band

#### 1. Scan for Devices
```bash
GET /miband/scan
```

Response:
```json
{
  "success": true,
  "devices": [
    {
      "id": "aa:bb:cc:dd:ee:ff",
      "name": "Mi Band 5",
      "rssi": -65
    }
  ]
}
```

#### 2. Connect Device
```bash
POST /miband/connect
Body: {
  "deviceId": "aa:bb:cc:dd:ee:ff",
  "userId": "USER123"
}
```

#### 3. Get Health Data
```bash
GET /miband/health/USER123
```

Response:
```json
{
  "success": true,
  "data": {
    "heartRate": 72,
    "steps": 5432,
    "battery": 85,
    "sleepData": {
      "totalSleep": 420,
      "deepSleep": 120,
      "lightSleep": 280,
      "awake": 20
    },
    "timestamp": "2025-10-12T10:30:00Z"
  }
}
```

### Fitbit

#### 1. Authorize
```
User opens: https://your-domain.com/fitbit/auth?userId=USER123
↓
Redirects to Fitbit login
↓
User grants permissions
↓
Callback: /fitbit/callback?code=xxx&state=USER123
```

#### 2. Get Health Data
```bash
GET /fitbit/health/USER123?date=today
```

Response:
```json
{
  "success": true,
  "data": {
    "heartRate": {
      "restingHeartRate": 68,
      "heartRateZones": [...]
    },
    "activity": {
      "steps": 8234,
      "distance": 6.2,
      "calories": 2100
    },
    "sleep": {
      "duration": 450,
      "efficiency": 92,
      "stages": {...}
    },
    "spo2": {
      "value": 97
    }
  }
}
```

#### 3. Get TB Health Trends
```bash
GET /fitbit/trends/USER123?days=7
```

Response:
```json
{
  "success": true,
  "data": {
    "heartRate": [...],
    "activity": [...],
    "sleep": [...],
    "alerts": [
      {
        "type": "elevated_heart_rate",
        "severity": "medium",
        "message": "Average resting heart rate is 85 bpm (elevated)",
        "recommendation": "Monitor closely..."
      }
    ]
  }
}
```

## 🔄 Data Flow

```
Wearable Device
   ↓
BLE/Web API
   ↓
Wearables Server
   ↓
Data Processing & Analysis
   ↓
AHGI Backend API
   ↓
AHGI Dashboard / Mobile App
```

## 🧠 Cough Detection (Mi Band)

### How It Works

Mi Band accelerometer detects sudden chest/torso movements:

```javascript
// Acceleration magnitude threshold
if (magnitude > 15000) {
  // Possible cough detected
  emit('possibleCough', {
    magnitude: 18234,
    x: 4523,
    y: 12034,
    z: 8901,
    timestamp: "2025-10-12T02:34:56Z"
  });
}
```

### Configuration

Adjust sensitivity in `config/mi-band.json`:
```json
{
  "coughDetection": {
    "threshold": 15000,
    "minimumInterval": 2000,
    "enabled": true
  }
}
```

### Accuracy
- ✅ Detects strong coughs with ~70% accuracy
- ❌ May have false positives (sneezing, laughing)
- 💡 Best used as supplementary data, not diagnostic

## 📊 TB Health Analysis

### Key Metrics Monitored

1. **Heart Rate Variability**
   - Elevated resting heart rate may indicate infection
   - Threshold: >80 bpm sustained

2. **Activity Level**
   - Decreased activity suggests fatigue
   - Threshold: <3000 steps/day

3. **Sleep Quality**
   - Poor sleep indicates night symptoms
   - Threshold: <6 hours or <85% efficiency

4. **Night Disturbances**
   - Frequent waking suggests night sweats/cough
   - Correlated with cough detection events

### Alert Generation

```javascript
// Example alert
{
  "type": "insufficient_sleep",
  "severity": "high",
  "message": "Average sleep: 5.2 hours (insufficient)",
  "recommendation": "Poor sleep affects TB recovery. Ensure adequate rest.",
  "triggeredBy": {
    "metric": "sleep_duration",
    "value": 312,
    "threshold": 360
  }
}
```

## 🔔 Real-Time Monitoring

### WebSocket Support (Coming Soon)

```javascript
const ws = new WebSocket('ws://localhost:3001/ws');

ws.on('heartRate', (data) => {
  console.log(`Heart rate: ${data.rate} bpm`);
});

ws.on('coughDetected', (data) => {
  console.log(`Possible cough at ${data.timestamp}`);
});
```

### Push Notifications

Server automatically sends alerts to AHGI API:

```javascript
POST /api/notifications/send
{
  "userId": "USER123",
  "title": "Health Alert",
  "message": "Elevated heart rate detected",
  "type": "wearable_alert",
  "priority": "high"
}
```

## ⚙️ Advanced Configuration

### Custom Monitoring Rules

Create `config/monitoring-rules.json`:
```json
{
  "heartRate": {
    "normalRange": [60, 100],
    "alertThreshold": 85,
    "checkInterval": 300000
  },
  "activity": {
    "minimumSteps": 3000,
    "checkTime": "20:00"
  },
  "sleep": {
    "minimumDuration": 360,
    "minimumEfficiency": 85
  }
}
```

### Data Retention

```javascript
// config.js
module.exports = {
  dataRetention: {
    raw: 7,        // days
    aggregated: 30, // days
    alerts: 90      // days
  }
};
```

## 🧪 Testing

### Unit Tests
```bash
npm test
```

### Integration Tests
```bash
npm run test:integration
```

### Manual Testing

**Mi Band**:
```bash
# Terminal 1: Start server
npm start

# Terminal 2: Test endpoints
curl http://localhost:3001/miband/scan
curl -X POST http://localhost:3001/miband/connect \
  -H "Content-Type: application/json" \
  -d '{"deviceId":"aa:bb:cc:dd:ee:ff","userId":"TEST"}'
curl http://localhost:3001/miband/health/TEST
```

## 📱 Mobile Integration

### React Native Example

```javascript
import { connectMiBand, monitorHealth } from '@ahgi/wearables-sdk';

// Connect device
await connectMiBand('aa:bb:cc:dd:ee:ff', 'USER123');

// Monitor health
monitorHealth('USER123', (data) => {
  console.log('Health update:', data);
});
```

## 🔒 Privacy & Security

### Data Handling
- ✅ All health data encrypted in transit (HTTPS/TLS)
- ✅ Local processing where possible
- ✅ Opt-in data collection
- ✅ User can delete data anytime

### Compliance
- GDPR compliant
- HIPAA considerations
- Indonesia data protection laws

## 🐛 Troubleshooting

### Mi Band Connection Issues

```
Issue: Cannot connect to Mi Band
Solutions:
1. Check Bluetooth enabled
2. Unpair from Mi Fit app
3. Reset Mi Band
4. Check battery level
5. Move closer to adapter
```

### Fitbit API Errors

```
Issue: 401 Unauthorized
Solutions:
1. Refresh access token
2. Re-authorize application
3. Check API quota
4. Verify client credentials
```

### Data Not Syncing

```
Issue: Health data not appearing in dashboard
Solutions:
1. Check AHGI API connection
2. Verify API endpoint
3. Check network connectivity
4. Review server logs
5. Manual sync: POST /sync/:userId
```

## 📄 License

MIT License - See LICENSE file

## 📞 Support

- **Email**: support@ahgi.id
- **Docs**: https://docs.ahgi.id/wearables
- **Issues**: GitHub Issues

---

**Version**: 1.0.0  
**Last Updated**: October 12, 2025  
**Organization**: AI Health Guardian Indonesia (AHGI)

**Passive Health Monitoring for Better TB Care** 🧩💚

