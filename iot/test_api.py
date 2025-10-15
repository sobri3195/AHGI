"""
AHGI IoT Backend - API Tests
Automated testing untuk semua endpoints
"""

import requests
import time
from datetime import datetime

BASE_URL = "http://localhost:8000"
API_URL = f"{BASE_URL}/api"

class Colors:
    GREEN = '\033[92m'
    RED = '\033[91m'
    YELLOW = '\033[93m'
    BLUE = '\033[94m'
    END = '\033[0m'

def log_success(message):
    print(f"{Colors.GREEN}✅ {message}{Colors.END}")

def log_error(message):
    print(f"{Colors.RED}❌ {message}{Colors.END}")

def log_info(message):
    print(f"{Colors.BLUE}ℹ️  {message}{Colors.END}")

def log_warning(message):
    print(f"{Colors.YELLOW}⚠️  {message}{Colors.END}")

def test_health_check():
    """Test health check endpoint"""
    print("\n" + "="*60)
    print("TEST 1: Health Check")
    print("="*60)
    
    try:
        response = requests.get(BASE_URL, timeout=5)
        if response.status_code == 200:
            data = response.json()
            log_success(f"Server is running - Version: {data.get('version')}")
            return True
        else:
            log_error(f"Unexpected status code: {response.status_code}")
            return False
    except Exception as e:
        log_error(f"Health check failed: {e}")
        return False

def test_get_all_devices():
    """Test getting all devices"""
    print("\n" + "="*60)
    print("TEST 2: Get All Devices")
    print("="*60)
    
    try:
        response = requests.get(f"{API_URL}/devices")
        if response.status_code == 200:
            data = response.json()
            log_success(f"Retrieved {data['count']} devices")
            
            summary = data['summary']
            log_info(f"Total: {summary['total']}, Active: {summary['active']}, "
                    f"Idle: {summary['idle']}, Offline: {summary['offline']}")
            
            return True
        else:
            log_error(f"Failed with status {response.status_code}")
            return False
    except Exception as e:
        log_error(f"Test failed: {e}")
        return False

def test_get_specific_device():
    """Test getting specific device"""
    print("\n" + "="*60)
    print("TEST 3: Get Specific Device")
    print("="*60)
    
    device_id = "SPB-001"
    
    try:
        response = requests.get(f"{API_URL}/devices/{device_id}")
        if response.status_code == 200:
            data = response.json()
            device = data['data']
            log_success(f"Retrieved device: {device['name']} ({device['id']})")
            log_info(f"Status: {device['status']}, Battery: {device['battery']}%, "
                    f"Location: {device['location']}")
            return True
        else:
            log_error(f"Failed with status {response.status_code}")
            return False
    except Exception as e:
        log_error(f"Test failed: {e}")
        return False

def test_filter_devices():
    """Test device filtering"""
    print("\n" + "="*60)
    print("TEST 4: Filter Devices")
    print("="*60)
    
    try:
        # Filter by status
        response = requests.get(f"{API_URL}/devices", params={"status": "ACTIVE"})
        if response.status_code == 200:
            data = response.json()
            log_success(f"Found {data['count']} ACTIVE devices")
        else:
            log_error("Status filter failed")
            return False
        
        # Filter by location
        response = requests.get(f"{API_URL}/devices", params={"location": "Jakarta"})
        if response.status_code == 200:
            data = response.json()
            log_success(f"Found {data['count']} devices in Jakarta")
        else:
            log_error("Location filter failed")
            return False
        
        return True
    except Exception as e:
        log_error(f"Test failed: {e}")
        return False

def test_update_device():
    """Test updating device"""
    print("\n" + "="*60)
    print("TEST 5: Update Device")
    print("="*60)
    
    device_id = "SPB-001"
    update_data = {"battery": 90}
    
    try:
        response = requests.patch(
            f"{API_URL}/devices/{device_id}",
            json=update_data
        )
        if response.status_code == 200:
            data = response.json()
            log_success(f"Device updated - Battery: {data['data']['battery']}%")
            return True
        else:
            log_error(f"Update failed with status {response.status_code}")
            return False
    except Exception as e:
        log_error(f"Test failed: {e}")
        return False

def test_send_command():
    """Test sending command to device"""
    print("\n" + "="*60)
    print("TEST 6: Send Command to Device")
    print("="*60)
    
    device_id = "SPB-001"
    commands = ["sync", "restart", "calibrate"]
    
    try:
        for command in commands:
            payload = {
                "device_id": device_id,
                "command": command,
                "parameters": {}
            }
            
            response = requests.post(
                f"{API_URL}/devices/{device_id}/command",
                json=payload
            )
            
            if response.status_code == 200:
                data = response.json()
                log_success(f"Command '{command}' executed successfully")
            else:
                log_error(f"Command '{command}' failed")
                return False
            
            time.sleep(0.5)  # Small delay between commands
        
        return True
    except Exception as e:
        log_error(f"Test failed: {e}")
        return False

def test_get_alerts():
    """Test getting alerts"""
    print("\n" + "="*60)
    print("TEST 7: Get Alerts")
    print("="*60)
    
    try:
        # All alerts
        response = requests.get(f"{API_URL}/alerts")
        if response.status_code == 200:
            data = response.json()
            log_success(f"Retrieved {data['count']} alerts")
            log_info(f"Unacknowledged: {data['unacknowledged']}")
        else:
            log_error("Getting alerts failed")
            return False
        
        # Filter unacknowledged
        response = requests.get(f"{API_URL}/alerts", params={"acknowledged": "false"})
        if response.status_code == 200:
            data = response.json()
            log_success(f"Found {data['count']} unacknowledged alerts")
            
            # Show first alert
            if data['data']:
                alert = data['data'][0]
                log_info(f"Latest: [{alert['severity'].upper()}] {alert['message']}")
        else:
            log_error("Filtering alerts failed")
            return False
        
        return True
    except Exception as e:
        log_error(f"Test failed: {e}")
        return False

def test_acknowledge_alert():
    """Test acknowledging alert"""
    print("\n" + "="*60)
    print("TEST 8: Acknowledge Alert")
    print("="*60)
    
    try:
        # Get unacknowledged alerts
        response = requests.get(f"{API_URL}/alerts", params={"acknowledged": "false"})
        if response.status_code == 200:
            data = response.json()
            if data['data']:
                alert_id = data['data'][0]['id']
                
                # Acknowledge it
                response = requests.post(f"{API_URL}/alerts/{alert_id}/acknowledge")
                if response.status_code == 200:
                    log_success(f"Alert {alert_id} acknowledged")
                    return True
                else:
                    log_error("Acknowledge failed")
                    return False
            else:
                log_warning("No unacknowledged alerts to test")
                return True
        else:
            log_error("Getting alerts failed")
            return False
    except Exception as e:
        log_error(f"Test failed: {e}")
        return False

def test_get_summary():
    """Test getting system summary"""
    print("\n" + "="*60)
    print("TEST 9: Get System Summary")
    print("="*60)
    
    try:
        response = requests.get(f"{API_URL}/summary")
        if response.status_code == 200:
            data = response.json()
            summary = data['data']
            
            log_success("System summary retrieved")
            log_info(f"Total Devices: {summary['total']}")
            log_info(f"Active: {summary['active']}")
            log_info(f"Idle: {summary['idle']}")
            log_info(f"Offline: {summary['offline']}")
            log_info(f"Avg Battery: {summary['avgBattery']}%")
            log_info(f"Critical Alerts: {summary['criticalAlerts']}")
            
            return True
        else:
            log_error(f"Failed with status {response.status_code}")
            return False
    except Exception as e:
        log_error(f"Test failed: {e}")
        return False

def test_add_and_delete_device():
    """Test adding and deleting device"""
    print("\n" + "="*60)
    print("TEST 10: Add and Delete Device")
    print("="*60)
    
    test_device = {
        "id": "TEST-001",
        "name": "Test Device",
        "type": "Smart Pillbox",
        "status": "ACTIVE",
        "battery": 100,
        "lastSync": datetime.now().isoformat(),
        "location": "Test Location",
        "stats": {
            "opened": 0,
            "missed": 0
        }
    }
    
    try:
        # Add device
        response = requests.post(f"{API_URL}/devices", json=test_device)
        if response.status_code == 200:
            log_success(f"Device {test_device['id']} added")
        else:
            log_error("Adding device failed")
            return False
        
        time.sleep(1)
        
        # Delete device
        response = requests.delete(f"{API_URL}/devices/{test_device['id']}")
        if response.status_code == 200:
            log_success(f"Device {test_device['id']} deleted")
            return True
        else:
            log_error("Deleting device failed")
            return False
            
    except Exception as e:
        log_error(f"Test failed: {e}")
        return False

def run_all_tests():
    """Run all tests"""
    print("""
    ╔════════════════════════════════════════════════════════╗
    ║                                                        ║
    ║          🧪 AHGI IoT Backend API Tests                ║
    ║          Automated testing suite                       ║
    ║                                                        ║
    ╚════════════════════════════════════════════════════════╝
    """)
    
    tests = [
        ("Health Check", test_health_check),
        ("Get All Devices", test_get_all_devices),
        ("Get Specific Device", test_get_specific_device),
        ("Filter Devices", test_filter_devices),
        ("Update Device", test_update_device),
        ("Send Command", test_send_command),
        ("Get Alerts", test_get_alerts),
        ("Acknowledge Alert", test_acknowledge_alert),
        ("Get Summary", test_get_summary),
        ("Add and Delete Device", test_add_and_delete_device),
    ]
    
    results = []
    
    for test_name, test_func in tests:
        try:
            result = test_func()
            results.append((test_name, result))
        except Exception as e:
            log_error(f"Test '{test_name}' crashed: {e}")
            results.append((test_name, False))
        
        time.sleep(0.5)  # Small delay between tests
    
    # Summary
    print("\n" + "="*60)
    print("TEST SUMMARY")
    print("="*60)
    
    passed = sum(1 for _, result in results if result)
    failed = len(results) - passed
    
    for test_name, result in results:
        status = f"{Colors.GREEN}PASSED{Colors.END}" if result else f"{Colors.RED}FAILED{Colors.END}"
        print(f"  {test_name:<30} {status}")
    
    print("\n" + "="*60)
    if failed == 0:
        log_success(f"All {passed} tests passed!")
    else:
        log_error(f"{failed} test(s) failed, {passed} passed")
    print("="*60 + "\n")
    
    return failed == 0

if __name__ == "__main__":
    try:
        success = run_all_tests()
        exit(0 if success else 1)
    except KeyboardInterrupt:
        print("\n\n⚠️  Tests interrupted by user\n")
        exit(130)
    except requests.exceptions.ConnectionError:
        print("\n" + "="*60)
        log_error("Cannot connect to IoT Backend")
        print("="*60)
        print("\nPlease start the IoT backend first:")
        print("  cd iot")
        print("  python run.py\n")
        exit(1)

