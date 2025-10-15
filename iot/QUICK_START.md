# 🚀 AHGI IoT Backend - Quick Start Guide

Panduan cepat untuk menjalankan AHGI IoT Backend dalam hitungan menit!

---

## ⚡ Super Quick Start (1 Minute)

### Windows
```cmd
cd iot
start.bat
```

### Linux/Mac
```bash
cd iot
chmod +x start.sh
./start.sh
```

**That's it!** Server akan berjalan di `http://localhost:8000`

---

## 📋 Prerequisites

- **Python 3.8+** - [Download](https://python.org)
- **pip** (included with Python)
- **Internet connection** (untuk download dependencies)

### Check Python Version
```bash
python --version
# atau
python3 --version
```

Harus Python 3.8 atau lebih tinggi.

---

## 🎯 Installation Steps (Manual)

### 1. Navigate to iot folder
```bash
cd iot
```

### 2. Create virtual environment
```bash
# Windows
python -m venv venv

# Linux/Mac
python3 -m venv venv
```

### 3. Activate virtual environment
```bash
# Windows
venv\Scripts\activate

# Linux/Mac
source venv/bin/activate
```

### 4. Install dependencies
```bash
pip install -r requirements.txt
```

### 5. Run server
```bash
python run.py
```

---

## ✅ Verification

### 1. Check if server is running
Open browser: `http://localhost:8000`

You should see:
```json
{
  "service": "AHGI IoT Backend",
  "status": "running",
  "version": "1.0.0"
}
```

### 2. Open API Documentation
- **Swagger UI**: `http://localhost:8000/docs`
- **ReDoc**: `http://localhost:8000/redoc`

### 3. Test API
```bash
curl http://localhost:8000/api/devices
```

---

## 🧪 Testing

### Run Device Simulator (Optional)
```bash
# In a new terminal
cd iot
python device_simulator.py
```

This simulates real IoT devices:
- Battery drain
- Device activities
- Periodic sync

### Run Automated Tests
```bash
python test_api.py
```

### Run Client Examples
```bash
python client_examples.py
```

---

## 📡 API Quick Reference

### Get All Devices
```bash
curl http://localhost:8000/api/devices
```

### Get Specific Device
```bash
curl http://localhost:8000/api/devices/SPB-001
```

### Update Device
```bash
curl -X PATCH http://localhost:8000/api/devices/SPB-001 \
  -H "Content-Type: application/json" \
  -d '{"battery": 75}'
```

### Get Summary
```bash
curl http://localhost:8000/api/summary
```

### WebSocket (JavaScript)
```javascript
const ws = new WebSocket('ws://localhost:8000/ws');
ws.onmessage = (event) => console.log(JSON.parse(event.data));
```

---

## 🔧 Configuration

### Environment Variables
Copy `config.env.example` to `config.env`:
```bash
cp config.env.example config.env
```

Edit `config.env`:
```env
HOST=0.0.0.0
PORT=8000
DEBUG=True
```

---

## 🌐 Integration with Apps & Webs

### For Next.js (/apps)

Create `apps/src/app/api/iot/route.ts`:
```typescript
import { NextResponse } from 'next/server';

export async function GET() {
  const response = await fetch('http://localhost:8000/api/devices');
  const data = await response.json();
  return NextResponse.json(data);
}
```

### For React (/webs)

Create `webs/src/services/iot.service.ts`:
```typescript
import axios from 'axios';

export const iotService = {
  getDevices: () => axios.get('http://localhost:8000/api/devices'),
  getDevice: (id: string) => axios.get(`http://localhost:8000/api/devices/${id}`)
};
```

Usage in component:
```typescript
import { iotService } from '@/services/iot.service';

const { data } = await iotService.getDevices();
```

---

## 🐛 Troubleshooting

### Port 8000 already in use
```bash
# Change port in config.py or run with custom port
uvicorn main:app --port 8001
```

### Module not found errors
```bash
# Reinstall dependencies
pip install -r requirements.txt --force-reinstall
```

### Virtual environment issues
```bash
# Delete and recreate
rm -rf venv  # or rmdir /s venv on Windows
python -m venv venv
```

### Python version too old
Download latest Python from [python.org](https://python.org)

---

## 📊 Default Devices

The backend comes with 6 pre-configured devices:

1. **SPB-001** - Smart Pillbox (Active, Jakarta Utara)
2. **SST-001** - Sputum Tracker (Active, Surabaya)
3. **DST-001** - Digital Stethoscope (Idle, Bandung)
4. **SBH-001** - Screening Booth (Active, Medan)
5. **SPB-002** - Smart Pillbox (Offline, Makassar)
6. **DST-002** - Digital Stethoscope (Active, Yogyakarta)

---

## 🎯 Next Steps

1. ✅ **Run the server** - `python run.py`
2. ✅ **Test the API** - Visit `http://localhost:8000/docs`
3. ✅ **Run simulator** - `python device_simulator.py`
4. ✅ **Integrate with /apps** - Create API routes
5. ✅ **Integrate with /webs** - Create service layer
6. ✅ **Setup WebSocket** - Real-time updates
7. ✅ **Deploy to production** - Use Docker or systemd

---

## 📚 Documentation

- **Full README**: `README.md`
- **API Docs**: `http://localhost:8000/docs`
- **Client Examples**: `client_examples.py`
- **Configuration**: `config.py`

---

## 🆘 Need Help?

1. Check `README.md` for detailed docs
2. Run `python test_api.py` to verify setup
3. Check logs in console or `iot_backend.log`
4. Review examples in `client_examples.py`

---

## 🎉 You're Ready!

Server is running at: **http://localhost:8000**

Try it:
```bash
curl http://localhost:8000/api/summary
```

Happy coding! 🚀

---

**AHGI Team** - Revolutionizing TB Care with IoT!

