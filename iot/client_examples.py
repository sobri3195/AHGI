"""
AHGI IoT API Client Examples
Contoh penggunaan API untuk integrasi dengan /apps dan /webs
"""

import requests
import json
from typing import Dict, List, Optional

class AHGIIoTClient:
    """
    Python client untuk AHGI IoT Backend
    Gunakan ini di /apps (Next.js) atau /webs (React) melalui API routes
    """
    
    def __init__(self, base_url: str = "http://localhost:8000"):
        self.base_url = base_url
        self.api_url = f"{base_url}/api"
    
    # ==================== Devices ====================
    
    def get_devices(self, status: Optional[str] = None, 
                   location: Optional[str] = None,
                   device_type: Optional[str] = None) -> Dict:
        """
        Get all devices with optional filters
        
        Example:
            client.get_devices(status="ACTIVE")
            client.get_devices(location="Jakarta")
        """
        params = {}
        if status:
            params['status'] = status
        if location:
            params['location'] = location
        if device_type:
            params['type'] = device_type
        
        response = requests.get(f"{self.api_url}/devices", params=params)
        return response.json()
    
    def get_device(self, device_id: str) -> Dict:
        """
        Get specific device by ID
        
        Example:
            device = client.get_device("SPB-001")
        """
        response = requests.get(f"{self.api_url}/devices/{device_id}")
        return response.json()
    
    def add_device(self, device_data: Dict) -> Dict:
        """
        Add new device
        
        Example:
            new_device = {
                "id": "SPB-003",
                "name": "Smart Pillbox",
                "type": "Smart Pillbox",
                "status": "ACTIVE",
                "battery": 100,
                "lastSync": "2025-01-11T10:00:00",
                "location": "Bandung",
                "stats": {"opened": 0, "missed": 0}
            }
            client.add_device(new_device)
        """
        response = requests.post(f"{self.api_url}/devices", json=device_data)
        return response.json()
    
    def update_device(self, device_id: str, update_data: Dict) -> Dict:
        """
        Update device information
        
        Example:
            client.update_device("SPB-001", {"battery": 75})
        """
        response = requests.patch(
            f"{self.api_url}/devices/{device_id}",
            json=update_data
        )
        return response.json()
    
    def delete_device(self, device_id: str) -> Dict:
        """
        Delete device
        
        Example:
            client.delete_device("SPB-003")
        """
        response = requests.delete(f"{self.api_url}/devices/{device_id}")
        return response.json()
    
    def send_command(self, device_id: str, command: str, 
                    parameters: Optional[Dict] = None) -> Dict:
        """
        Send command to device
        
        Commands: sync, restart, update_firmware, calibrate
        
        Example:
            client.send_command("SPB-001", "sync")
            client.send_command("SPB-001", "update_firmware", {"version": "2.2.0"})
        """
        payload = {
            "device_id": device_id,
            "command": command,
            "parameters": parameters or {}
        }
        response = requests.post(
            f"{self.api_url}/devices/{device_id}/command",
            json=payload
        )
        return response.json()
    
    # ==================== Alerts ====================
    
    def get_alerts(self, acknowledged: Optional[bool] = None,
                  severity: Optional[str] = None) -> Dict:
        """
        Get all alerts with filters
        
        Example:
            client.get_alerts(acknowledged=False)
            client.get_alerts(severity="critical")
        """
        params = {}
        if acknowledged is not None:
            params['acknowledged'] = str(acknowledged).lower()
        if severity:
            params['severity'] = severity
        
        response = requests.get(f"{self.api_url}/alerts", params=params)
        return response.json()
    
    def acknowledge_alert(self, alert_id: str) -> Dict:
        """
        Acknowledge an alert
        
        Example:
            client.acknowledge_alert("alert-1")
        """
        response = requests.post(
            f"{self.api_url}/alerts/{alert_id}/acknowledge"
        )
        return response.json()
    
    # ==================== Summary ====================
    
    def get_summary(self) -> Dict:
        """
        Get system summary
        
        Example:
            summary = client.get_summary()
            print(f"Total devices: {summary['data']['total']}")
        """
        response = requests.get(f"{self.api_url}/summary")
        return response.json()


# ==================== Usage Examples ====================

def example_basic_usage():
    """Basic usage example"""
    print("=" * 60)
    print("BASIC USAGE EXAMPLE")
    print("=" * 60)
    
    client = AHGIIoTClient()
    
    # Get all devices
    print("\n1. Getting all devices...")
    devices = client.get_devices()
    print(f"   Total devices: {devices['count']}")
    
    # Get summary
    print("\n2. Getting summary...")
    summary = client.get_summary()
    data = summary['data']
    print(f"   Total: {data['total']}")
    print(f"   Active: {data['active']}")
    print(f"   Offline: {data['offline']}")
    print(f"   Avg Battery: {data['avgBattery']}%")
    
    # Get specific device
    print("\n3. Getting specific device...")
    device = client.get_device("SPB-001")
    if device['success']:
        d = device['data']
        print(f"   {d['name']} ({d['id']})")
        print(f"   Status: {d['status']}")
        print(f"   Battery: {d['battery']}%")
        print(f"   Location: {d['location']}")


def example_device_management():
    """Device management example"""
    print("\n" + "=" * 60)
    print("DEVICE MANAGEMENT EXAMPLE")
    print("=" * 60)
    
    client = AHGIIoTClient()
    
    # Filter by status
    print("\n1. Getting ACTIVE devices...")
    active_devices = client.get_devices(status="ACTIVE")
    print(f"   Found {active_devices['count']} active devices")
    
    # Update device
    print("\n2. Updating device battery...")
    result = client.update_device("SPB-001", {"battery": 85})
    if result['success']:
        print(f"   ✅ Updated: {result['data']['battery']}%")
    
    # Send command
    print("\n3. Syncing device...")
    result = client.send_command("SPB-001", "sync")
    if result['success']:
        print(f"   ✅ Command executed: {result['result']}")


def example_alert_monitoring():
    """Alert monitoring example"""
    print("\n" + "=" * 60)
    print("ALERT MONITORING EXAMPLE")
    print("=" * 60)
    
    client = AHGIIoTClient()
    
    # Get unacknowledged alerts
    print("\n1. Getting unacknowledged alerts...")
    alerts = client.get_alerts(acknowledged=False)
    print(f"   Found {alerts['unacknowledged']} unacknowledged alerts")
    
    for alert in alerts['data'][:3]:  # Show first 3
        print(f"\n   [{alert['severity'].upper()}] {alert['type']}")
        print(f"   Device: {alert['device_name']} ({alert['device_id']})")
        print(f"   Message: {alert['message']}")
    
    # Acknowledge first alert
    if alerts['data']:
        alert_id = alerts['data'][0]['id']
        print(f"\n2. Acknowledging alert {alert_id}...")
        result = client.acknowledge_alert(alert_id)
        if result['success']:
            print(f"   ✅ Alert acknowledged")


def example_for_nextjs():
    """
    Example for Next.js API Route (/apps)
    
    Create: apps/src/app/api/iot/devices/route.ts
    """
    code = '''
// apps/src/app/api/iot/devices/route.ts
import { NextResponse } from 'next/server';

const IOT_API_URL = 'http://localhost:8000/api';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status');
    
    let url = `${IOT_API_URL}/devices`;
    if (status) url += `?status=${status}`;
    
    const response = await fetch(url);
    const data = await response.json();
    
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch devices' },
      { status: 500 }
    );
  }
}

export async function PATCH(request: Request) {
  try {
    const body = await request.json();
    const { deviceId, ...updateData } = body;
    
    const response = await fetch(
      `${IOT_API_URL}/devices/${deviceId}`,
      {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updateData)
      }
    );
    
    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to update device' },
      { status: 500 }
    );
  }
}
    '''
    
    print("\n" + "=" * 60)
    print("NEXT.JS API ROUTE EXAMPLE")
    print("=" * 60)
    print(code)


def example_for_react():
    """
    Example for React Service (/webs)
    
    Create: webs/src/services/iot.service.ts
    """
    code = '''
// webs/src/services/iot.service.ts
import axios from 'axios';

const IOT_API_URL = 'http://localhost:8000/api';

export const iotService = {
  // Devices
  getDevices: async (params?: { status?: string; location?: string }) => {
    const response = await axios.get(`${IOT_API_URL}/devices`, { params });
    return response.data;
  },
  
  getDevice: async (deviceId: string) => {
    const response = await axios.get(`${IOT_API_URL}/devices/${deviceId}`);
    return response.data;
  },
  
  updateDevice: async (deviceId: string, data: any) => {
    const response = await axios.patch(
      `${IOT_API_URL}/devices/${deviceId}`,
      data
    );
    return response.data;
  },
  
  sendCommand: async (deviceId: string, command: string, parameters?: any) => {
    const response = await axios.post(
      `${IOT_API_URL}/devices/${deviceId}/command`,
      { device_id: deviceId, command, parameters }
    );
    return response.data;
  },
  
  // Alerts
  getAlerts: async (acknowledged?: boolean) => {
    const params = acknowledged !== undefined ? { acknowledged } : {};
    const response = await axios.get(`${IOT_API_URL}/alerts`, { params });
    return response.data;
  },
  
  acknowledgeAlert: async (alertId: string) => {
    const response = await axios.post(
      `${IOT_API_URL}/alerts/${alertId}/acknowledge`
    );
    return response.data;
  },
  
  // Summary
  getSummary: async () => {
    const response = await axios.get(`${IOT_API_URL}/summary`);
    return response.data;
  }
};

// Usage in React component:
// import { iotService } from '@/services/iot.service';
// const { data } = await iotService.getDevices();
    '''
    
    print("\n" + "=" * 60)
    print("REACT SERVICE EXAMPLE")
    print("=" * 60)
    print(code)


def example_websocket():
    """WebSocket connection example"""
    code = '''
// WebSocket Connection for Real-time Updates

const ws = new WebSocket('ws://localhost:8000/ws');

ws.onopen = () => {
  console.log('✅ Connected to IoT Backend');
};

ws.onmessage = (event) => {
  const message = JSON.parse(event.data);
  
  switch(message.type) {
    case 'connected':
      console.log('Initial data:', message.data);
      // Update UI with initial device list
      break;
      
    case 'device_updated':
      console.log('Device updated:', message.data);
      // Update specific device in UI
      break;
      
    case 'device_added':
      console.log('New device:', message.data);
      // Add new device to UI
      break;
      
    case 'alert_created':
      console.log('New alert:', message.data);
      // Show notification
      break;
  }
};

ws.onerror = (error) => {
  console.error('WebSocket error:', error);
};

ws.onclose = () => {
  console.log('Disconnected from IoT Backend');
  // Attempt reconnection
};
    '''
    
    print("\n" + "=" * 60)
    print("WEBSOCKET EXAMPLE")
    print("=" * 60)
    print(code)


# ==================== Main ====================

if __name__ == "__main__":
    print("""
    ╔════════════════════════════════════════════════════════╗
    ║                                                        ║
    ║          🏥 AHGI IoT API Client Examples              ║
    ║          Integration code for /apps & /webs            ║
    ║                                                        ║
    ╚════════════════════════════════════════════════════════╝
    """)
    
    try:
        # Run examples
        example_basic_usage()
        example_device_management()
        example_alert_monitoring()
        
        # Show integration code
        example_for_nextjs()
        example_for_react()
        example_websocket()
        
        print("\n" + "=" * 60)
        print("✅ All examples completed!")
        print("=" * 60)
        print("\nNote: Make sure IoT backend is running on http://localhost:8000")
        print("Run: python run.py")
        print()
        
    except requests.exceptions.ConnectionError:
        print("\n" + "=" * 60)
        print("❌ ERROR: Cannot connect to IoT Backend")
        print("=" * 60)
        print("\nPlease start the IoT backend first:")
        print("  cd iot")
        print("  python run.py")
        print()
    except Exception as e:
        print(f"\n❌ Error: {e}\n")

