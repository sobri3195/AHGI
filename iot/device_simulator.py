"""
IoT Device Simulator
Simulate IoT device behavior for testing
"""

import asyncio
import aiohttp
import random
from datetime import datetime
from typing import Dict, List

class DeviceSimulator:
    def __init__(self, device_id: str, device_type: str, api_url: str = "http://localhost:8000"):
        self.device_id = device_id
        self.device_type = device_type
        self.api_url = api_url
        self.running = False
        self.battery = 100
        self.status = "ACTIVE"
        
    async def start(self):
        """Start device simulation"""
        self.running = True
        print(f"🚀 Starting {self.device_type} simulator ({self.device_id})")
        
        tasks = [
            self.sync_loop(),
            self.battery_drain_loop(),
            self.activity_loop()
        ]
        
        await asyncio.gather(*tasks)
    
    async def sync_loop(self):
        """Periodic sync with server"""
        while self.running:
            try:
                await self.sync_device()
                await asyncio.sleep(random.randint(60, 180))  # 1-3 minutes
            except Exception as e:
                print(f"❌ Sync error for {self.device_id}: {e}")
                await asyncio.sleep(30)
    
    async def battery_drain_loop(self):
        """Simulate battery drain"""
        while self.running:
            if self.battery > 0 and self.status == "ACTIVE":
                self.battery = max(0, self.battery - random.randint(1, 3))
                if self.battery < 20:
                    print(f"⚠️  Low battery warning: {self.device_id} ({self.battery}%)")
            await asyncio.sleep(random.randint(300, 600))  # 5-10 minutes
    
    async def activity_loop(self):
        """Simulate device activity"""
        while self.running:
            if self.status == "ACTIVE":
                await self.simulate_activity()
            await asyncio.sleep(random.randint(10, 30))  # 10-30 seconds
    
    async def sync_device(self):
        """Sync device with server"""
        async with aiohttp.ClientSession() as session:
            data = {
                "status": self.status,
                "battery": self.battery
            }
            
            try:
                async with session.patch(
                    f"{self.api_url}/api/devices/{self.device_id}",
                    json=data
                ) as response:
                    if response.status == 200:
                        print(f"✅ Synced {self.device_id}: Battery {self.battery}%")
                    else:
                        print(f"⚠️  Sync failed for {self.device_id}: {response.status}")
            except Exception as e:
                print(f"❌ Connection error for {self.device_id}: {e}")
    
    async def simulate_activity(self):
        """Simulate device-specific activity"""
        if self.device_type == "Smart Pillbox":
            await self.simulate_pillbox_activity()
        elif self.device_type == "Digital Stethoscope":
            await self.simulate_stethoscope_activity()
        elif self.device_type == "Screening Booth":
            await self.simulate_booth_activity()
    
    async def simulate_pillbox_activity(self):
        """Simulate smart pillbox opening/closing"""
        if random.random() < 0.3:  # 30% chance
            event = "opened" if random.random() < 0.9 else "missed"
            print(f"💊 Pillbox {self.device_id}: Dose {event}")
            
            async with aiohttp.ClientSession() as session:
                try:
                    # Get current stats
                    async with session.get(f"{self.api_url}/api/devices/{self.device_id}") as response:
                        if response.status == 200:
                            data = await response.json()
                            device = data.get("data", {})
                            stats = device.get("stats", {})
                            
                            # Update stats
                            if event == "opened":
                                stats["opened"] = stats.get("opened", 0) + 1
                            else:
                                stats["missed"] = stats.get("missed", 0) + 1
                            
                            # Send update
                            await session.patch(
                                f"{self.api_url}/api/devices/{self.device_id}",
                                json={"stats": stats}
                            )
                except Exception as e:
                    print(f"❌ Activity update error: {e}")
    
    async def simulate_stethoscope_activity(self):
        """Simulate stethoscope recording"""
        if random.random() < 0.2:  # 20% chance
            print(f"🩺 Stethoscope {self.device_id}: Recording lung sounds")
            
            async with aiohttp.ClientSession() as session:
                try:
                    async with session.get(f"{self.api_url}/api/devices/{self.device_id}") as response:
                        if response.status == 200:
                            data = await response.json()
                            device = data.get("data", {})
                            stats = device.get("stats", {})
                            stats["recordings"] = stats.get("recordings", 0) + 1
                            
                            await session.patch(
                                f"{self.api_url}/api/devices/{self.device_id}",
                                json={"stats": stats}
                            )
                except Exception as e:
                    print(f"❌ Recording update error: {e}")
    
    async def simulate_booth_activity(self):
        """Simulate screening booth usage"""
        if random.random() < 0.4:  # 40% chance
            print(f"🏥 Screening Booth {self.device_id}: Patient screening")
            
            async with aiohttp.ClientSession() as session:
                try:
                    async with session.get(f"{self.api_url}/api/devices/{self.device_id}") as response:
                        if response.status == 200:
                            data = await response.json()
                            device = data.get("data", {})
                            stats = device.get("stats", {})
                            stats["screenings"] = stats.get("screenings", 0) + 1
                            
                            await session.patch(
                                f"{self.api_url}/api/devices/{self.device_id}",
                                json={"stats": stats}
                            )
                except Exception as e:
                    print(f"❌ Screening update error: {e}")
    
    def stop(self):
        """Stop simulation"""
        self.running = False
        print(f"⏹️  Stopped {self.device_id}")

async def run_simulators():
    """Run multiple device simulators"""
    simulators = [
        DeviceSimulator("SPB-001", "Smart Pillbox"),
        DeviceSimulator("DST-001", "Digital Stethoscope"),
        DeviceSimulator("SBH-001", "Screening Booth"),
    ]
    
    try:
        await asyncio.gather(*[sim.start() for sim in simulators])
    except KeyboardInterrupt:
        print("\n⚠️  Stopping all simulators...")
        for sim in simulators:
            sim.stop()

if __name__ == "__main__":
    print("""
    ╔════════════════════════════════════════════════════════╗
    ║                                                        ║
    ║          🏥 AHGI IoT Device Simulator                 ║
    ║          Testing real device behavior                  ║
    ║                                                        ║
    ╚════════════════════════════════════════════════════════╝
    
    Press Ctrl+C to stop
    """)
    
    asyncio.run(run_simulators())

