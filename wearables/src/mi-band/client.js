/**
 * AHGI Wearables - Xiaomi Mi Band Integration
 * Passive health monitoring via Mi Band devices
 */

const noble = require('noble');
const EventEmitter = require('events');

// Mi Band Service UUIDs
const MI_BAND_SERVICE = 'fee0';
const HEART_RATE_SERVICE = '180d';
const BATTERY_SERVICE = '180f';

// Characteristic UUIDs
const HEART_RATE_CHAR = '2a37';
const STEPS_CHAR = '0000ff06-0000-1000-8000-00805f9b34fb';
const BATTERY_CHAR = '2a19';

class MiBandClient extends EventEmitter {
  constructor(deviceId) {
    super();
    this.deviceId = deviceId;
    this.device = null;
    this.connected = false;
    this.services = {};
    this.characteristics = {};
  }

  /**
   * Scan for Mi Band devices
   */
  static async scan(timeoutMs = 10000) {
    return new Promise((resolve, reject) => {
      const devices = [];
      
      noble.on('discover', (peripheral) => {
        const name = peripheral.advertisement.localName;
        if (name && name.startsWith('Mi Band')) {
          devices.push({
            id: peripheral.id,
            name: name,
            address: peripheral.address,
            rssi: peripheral.rssi
          });
        }
      });
      
      noble.startScanning([], false);
      
      setTimeout(() => {
        noble.stopScanning();
        resolve(devices);
      }, timeoutMs);
    });
  }

  /**
   * Connect to Mi Band device
   */
  async connect() {
    return new Promise((resolve, reject) => {
      noble.on('discover', async (peripheral) => {
        if (peripheral.id === this.deviceId) {
          noble.stopScanning();
          
          try {
            await this._connectToPeripheral(peripheral);
            this.connected = true;
            this.emit('connected');
            resolve();
          } catch (error) {
            reject(error);
          }
        }
      });
      
      noble.startScanning();
    });
  }

  async _connectToPeripheral(peripheral) {
    this.device = peripheral;
    
    await new Promise((resolve, reject) => {
      peripheral.connect((error) => {
        if (error) reject(error);
        else resolve();
      });
    });
    
    // Discover services
    const services = await this._discoverServices();
    const characteristics = await this._discoverCharacteristics(services);
    
    console.log('Mi Band connected successfully');
  }

  async _discoverServices() {
    return new Promise((resolve, reject) => {
      this.device.discoverServices([], (error, services) => {
        if (error) reject(error);
        else {
          services.forEach(service => {
            this.services[service.uuid] = service;
          });
          resolve(services);
        }
      });
    });
  }

  async _discoverCharacteristics(services) {
    const allCharacteristics = [];
    
    for (const service of services) {
      const characteristics = await new Promise((resolve, reject) => {
        service.discoverCharacteristics([], (error, chars) => {
          if (error) reject(error);
          else resolve(chars);
        });
      });
      
      characteristics.forEach(char => {
        this.characteristics[char.uuid] = char;
        allCharacteristics.push(char);
      });
    }
    
    return allCharacteristics;
  }

  /**
   * Get heart rate
   */
  async getHeartRate() {
    const char = this.characteristics[HEART_RATE_CHAR];
    if (!char) throw new Error('Heart rate characteristic not found');
    
    return new Promise((resolve, reject) => {
      char.read((error, data) => {
        if (error) reject(error);
        else {
          const heartRate = data.readUInt8(1);
          resolve(heartRate);
        }
      });
    });
  }

  /**
   * Monitor heart rate continuously
   */
  async monitorHeartRate(intervalMs = 5000) {
    const char = this.characteristics[HEART_RATE_CHAR];
    if (!char) throw new Error('Heart rate characteristic not found');
    
    // Enable notifications
    await new Promise((resolve, reject) => {
      char.subscribe((error) => {
        if (error) reject(error);
        else resolve();
      });
    });
    
    char.on('data', (data) => {
      const heartRate = data.readUInt8(1);
      this.emit('heartRate', heartRate);
    });
    
    console.log('Heart rate monitoring started');
  }

  /**
   * Get step count
   */
  async getSteps() {
    const char = this.characteristics[STEPS_CHAR];
    if (!char) throw new Error('Steps characteristic not found');
    
    return new Promise((resolve, reject) => {
      char.read((error, data) => {
        if (error) reject(error);
        else {
          const steps = data.readUInt32LE(0);
          resolve(steps);
        }
      });
    });
  }

  /**
   * Get battery level
   */
  async getBattery() {
    const char = this.characteristics[BATTERY_CHAR];
    if (!char) throw new Error('Battery characteristic not found');
    
    return new Promise((resolve, reject) => {
      char.read((error, data) => {
        if (error) reject(error);
        else {
          const battery = data.readUInt8(0);
          resolve(battery);
        }
      });
    });
  }

  /**
   * Monitor accelerometer for cough detection
   */
  async monitorAccelerometer() {
    // Mi Band accelerometer monitoring
    // Detects sudden movements that might indicate coughing
    
    const ACCEL_CHAR = '00000002-0000-3512-2118-0009af100700';
    const char = this.characteristics[ACCEL_CHAR];
    
    if (!char) {
      console.warn('Accelerometer not available on this device');
      return;
    }
    
    await new Promise((resolve, reject) => {
      char.subscribe((error) => {
        if (error) reject(error);
        else resolve();
      });
    });
    
    char.on('data', (data) => {
      // Parse accelerometer data
      const x = data.readInt16LE(0);
      const y = data.readInt16LE(2);
      const z = data.readInt16LE(4);
      
      // Calculate magnitude
      const magnitude = Math.sqrt(x * x + y * y + z * z);
      
      // Detect sudden movement (potential cough)
      if (magnitude > 15000) { // Threshold for cough-like movement
        this.emit('possibleCough', {
          magnitude,
          x, y, z,
          timestamp: new Date().toISOString()
        });
      }
    });
    
    console.log('Accelerometer monitoring started for cough detection');
  }

  /**
   * Get sleep data
   */
  async getSleepData() {
    // Mi Band sleep data
    const SLEEP_CHAR = '0000ff07-0000-1000-8000-00805f9b34fb';
    const char = this.characteristics[SLEEP_CHAR];
    
    if (!char) throw new Error('Sleep data not available');
    
    return new Promise((resolve, reject) => {
      char.read((error, data) => {
        if (error) reject(error);
        else {
          // Parse sleep data
          const sleepData = this._parseSleepData(data);
          resolve(sleepData);
        }
      });
    });
  }

  _parseSleepData(data) {
    // Simplified sleep data parsing
    return {
      totalSleep: data.readUInt16LE(0), // minutes
      deepSleep: data.readUInt16LE(2),  // minutes
      lightSleep: data.readUInt16LE(4), // minutes
      awake: data.readUInt16LE(6)       // minutes
    };
  }

  /**
   * Set vibration alert
   */
  async vibrate(pattern = 'single') {
    const VIBRATE_CHAR = '0000ff05-0000-1000-8000-00805f9b34fb';
    const char = this.characteristics[VIBRATE_CHAR];
    
    if (!char) throw new Error('Vibration not available');
    
    const patterns = {
      single: Buffer.from([0x01]),
      double: Buffer.from([0x02]),
      triple: Buffer.from([0x03]),
      long: Buffer.from([0x04])
    };
    
    const vibrateData = patterns[pattern] || patterns.single;
    
    return new Promise((resolve, reject) => {
      char.write(vibrateData, false, (error) => {
        if (error) reject(error);
        else resolve();
      });
    });
  }

  /**
   * Disconnect device
   */
  async disconnect() {
    if (this.device && this.connected) {
      await new Promise((resolve) => {
        this.device.disconnect(() => {
          this.connected = false;
          this.emit('disconnected');
          resolve();
        });
      });
    }
  }

  /**
   * Get comprehensive health data
   */
  async getHealthSnapshot() {
    try {
      const [heartRate, steps, battery, sleepData] = await Promise.all([
        this.getHeartRate().catch(() => null),
        this.getSteps().catch(() => null),
        this.getBattery().catch(() => null),
        this.getSleepData().catch(() => null)
      ]);
      
      return {
        heartRate,
        steps,
        battery,
        sleepData,
        timestamp: new Date().toISOString(),
        deviceId: this.deviceId
      };
    } catch (error) {
      console.error('Error getting health snapshot:', error);
      throw error;
    }
  }
}

module.exports = MiBandClient;

