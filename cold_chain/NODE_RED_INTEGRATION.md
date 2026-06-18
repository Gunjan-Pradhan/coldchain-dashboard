# Smart Cold Chain Integrity Tracker - Node-RED Integration Guide

## System Overview
This document provides detailed instructions for setting up the complete system with ESP32, MQTT, Node-RED, and React Frontend.

## Architecture
```
ESP32 (sensors) → MQTT Broker → Node-RED (processing) → WebSocket → React Frontend (Dashboard)
```

## MQTT Broker Configuration
- **Broker**: broker.hivemq.com
- **Port**: 1883
- **Protocol**: MQTT v3.1.1

## MQTT Topics Reference

### Cold Storage Monitoring
| Topic | Description | Data Type | Example |
|-------|-------------|-----------|---------|
| `coldchain/storage/temperature` | Temperature reading from DHT11 | float | 4.5 |
| `coldchain/storage/humidity` | Humidity reading from DHT11 | float | 58.0 |

### Vehicle Status
| Topic | Description | Data Type | Example |
|-------|-------------|-----------|---------|
| `coldchain/vehicle/status` | Vehicle running status | string | "RUNNING" / "STOPPED" |
| `coldchain/fuel/status` | Fuel level percentage | float | 75.5 |
| `coldchain/fuel/distance` | Range in kilometers | integer | 240 |

### GPS Location
| Topic | Description | Data Type | Example |
|-------|-------------|-----------|---------|
| `coldchain/gps/latitude` | Vehicle latitude | string | "12.731590" |
| `coldchain/gps/longitude` | Vehicle longitude | string | "77.708040" |

### TPMS (Tire Pressure Monitoring System)
| Topic | Description | Data Type | Example |
|-------|-------------|-----------|---------|
| `coldchain/tire1/pressure` | Tire 1 pressure | float | 34 |
| `coldchain/tire1/temp` | Tire 1 temperature | float | 28.0 |
| `coldchain/tire1/status` | Tire 1 condition | string | "NORMAL" / "LOW" / "HIGH" |
| `coldchain/tire2/pressure` | Tire 2 pressure | float | 34 |
| `coldchain/tire2/temp` | Tire 2 temperature | float | 28.0 |
| `coldchain/tire2/status` | Tire 2 condition | string | "NORMAL" |
| `coldchain/tire3/pressure` | Tire 3 pressure | float | 34 |
| `coldchain/tire3/temp` | Tire 3 temperature | float | 28.0 |
| `coldchain/tire3/status` | Tire 3 condition | string | "NORMAL" |
| `coldchain/tire4/pressure` | Tire 4 pressure | float | 34 |
| `coldchain/tire4/temp` | Tire 4 temperature | float | 28.0 |
| `coldchain/tire4/status` | Tire 4 condition | string | "NORMAL" |

### Alerts
| Topic | Description | Data Type | Example |
|-------|-------------|-----------|---------|
| `coldchain/alerts/temperature` | Temperature alert | string | "HIGH_TEMP" / "NORMAL" |
| `coldchain/alerts/fuel` | Fuel alert | string | "LOW_FUEL" / "NORMAL" |
| `coldchain/emergency` | Emergency status | string | "TRIGGERED" / "NOT_TRIGGERED" |

## Node-RED Configuration

### WebSocket Output Node Setup
```
Node-RED Flow: MQTT Subscribers → Function Node → WebSocket Out
WebSocket Path: /ws/coldchain
```

### WebSocket Message Format

#### Standard Message Format
```json
{
  "topic": "temperature",
  "value": "31.7"
}
```

#### GPS Message Format
```json
{
  "topic": "gps",
  "value": {
    "latitude": "12.731590",
    "longitude": "77.708040"
  }
}
```

#### TPMS Message Format
```json
{
  "topic": "tpms",
  "value": {
    "sensor": "coldchain/tire1/pressure",
    "reading": "13.21"
  }
}
```

## Node-RED Flow Setup Instructions

### 1. Create MQTT Subscriber Nodes
Create separate MQTT In nodes for each topic:

**MQTT In Node Configuration:**
- Server: broker.hivemq.com:1883
- Topic: (see table above)
- QoS: 1
- Payload: string

**Nodes to create:**
- coldchain/storage/temperature
- coldchain/storage/humidity
- coldchain/vehicle/status
- coldchain/fuel/status
- coldchain/fuel/distance
- coldchain/gps/latitude
- coldchain/gps/longitude
- coldchain/tire1/pressure
- coldchain/tire1/temp
- coldchain/tire1/status
- coldchain/tire2/pressure
- coldchain/tire2/temp
- coldchain/tire2/status
- coldchain/tire3/pressure
- coldchain/tire3/temp
- coldchain/tire3/status
- coldchain/tire4/pressure
- coldchain/tire4/temp
- coldchain/tire4/status
- coldchain/alerts/temperature
- coldchain/alerts/fuel
- coldchain/emergency

### 2. Create Function Node for Message Formatting
```javascript
// Function Node: Format Message for WebSocket

// Extract topic name
let topic = msg.topic.split('/').slice(-1)[0];

// For GPS, combine latitude and longitude
if (msg.topic.includes('gps')) {
    msg.payload = {
        topic: 'gps',
        value: {
            latitude: msg.payload,
            longitude: 'to_be_updated'
        }
    };
} else {
    // Standard format
    msg.payload = {
        topic: topic,
        value: msg.payload
    };
}

return msg;
```

### 3. GPS Aggregation Logic
```javascript
// GPS Aggregation Function Node

// Store latitude temporarily if this is a latitude message
if (msg.topic.includes('latitude')) {
    flow.set('gpsLatitude', msg.payload);
} else if (msg.topic.includes('longitude')) {
    flow.set('gpsLongitude', msg.payload);
    
    // Send complete GPS object
    msg.payload = {
        topic: 'gps',
        value: {
            latitude: flow.get('gpsLatitude'),
            longitude: msg.payload
        }
    };
}

return msg;
```

### 4. WebSocket Out Node Configuration
- Path: `/ws/coldchain`
- Send to All Clients: enabled
- Output Format: Parsed JSON

## Frontend React Configuration

### WebSocket Connection (Already Implemented)
The React frontend automatically:
1. Connects to `ws://127.0.0.1:1880/ws/coldchain`
2. Parses incoming MQTT messages
3. Updates dashboard in real-time
4. Displays live GPS tracking with Leaflet

### Testing the Connection

#### 1. Start Node-RED
```bash
node-red
```

#### 2. Access Node-RED Dashboard
```
http://localhost:1880
```

#### 3. Start React Frontend
```bash
cd cold_chain
npm run dev
```

#### 4. Access Dashboard
```
http://localhost:5173
```

#### 5. Test MQTT Publishing
Use MQTT client to publish test data:

**Testing Temperature:**
```
Topic: coldchain/storage/temperature
Payload: 4.5
```

**Testing GPS:**
```
Topic: coldchain/gps/latitude
Payload: 12.731590
```
```
Topic: coldchain/gps/longitude
Payload: 77.708040
```

**Testing Tire Pressure:**
```
Topic: coldchain/tire1/pressure
Payload: 34
```

## Data Flow Example

### Temperature Alert Example
```
ESP32 Sensor → MQTT: coldchain/storage/temperature (4.5°C)
↓
Node-RED MQTT In → Function Node → Format Message
↓
Node-RED WebSocket Out → Send to Connected Clients
↓
React Frontend WebSocket Listener
↓
Update Dashboard Gauge & Charts
↓
Display on Dashboard
```

### GPS Update Example
```
GPS Module → MQTT: coldchain/gps/latitude (12.731590)
                  coldchain/gps/longitude (77.708040)
↓
Node-RED MQTT In → GPS Aggregation Function
↓
Combine into single JSON object
↓
Node-RED WebSocket Out
↓
React Frontend MapComponent
↓
Leaflet Map Updates with New Marker Position
```

## Debugging

### Check WebSocket Connection
Open Browser Console (F12) and look for:
```
WebSocket Connected
PARSED: { topic: 'temperature', value: '4.5' }
```

### MQTT Connection Status
In Node-RED, check MQTT In node status:
- Green (connected)
- Red (disconnected)
- Yellow (connecting)

### Common Issues

**Issue: WebSocket not connecting**
- Check Node-RED server is running
- Verify firewall allows port 1880
- Check console for connection errors

**Issue: No data appearing on dashboard**
- Verify MQTT topics match exactly
- Check MQTT broker connectivity
- Enable debug in Node-RED flow

**Issue: GPS map not updating**
- Confirm GPS latitude/longitude messages are being sent
- Check browser console for map errors
- Verify Leaflet CSS is loaded

## Data Validation Rules

### Temperature
- Range: -50°C to 50°C
- Alert if > 8°C (Critical)
- Warning if > 5°C

### Humidity
- Range: 0% to 100%
- Alert if > 90% (Critical)
- Warning if > 80%

### Fuel Level
- Range: 0% to 100%
- Alert if < 20% (Low Fuel Warning)

### Tire Pressure
- Range: 0 to 60 PSI
- Status: NORMAL / LOW / HIGH

### GPS Coordinates
- Valid latitude: -90 to 90
- Valid longitude: -180 to 180
- Fallback defaults: 12.731590, 77.708040

## Production Deployment

### Environment Variables
Create `.env` file:
```
VITE_WS_URL=ws://your-node-red-server:1880/ws/coldchain
VITE_MQTT_BROKER=your-mqtt-broker.com
```

### Update React Frontend
In `src/App.jsx`, line 26:
```javascript
const ws = new WebSocket(import.meta.env.VITE_WS_URL || "ws://127.0.0.1:1880/ws/coldchain");
```

### SSL/TLS Support
For production, use secure WebSocket:
```
wss://your-domain/ws/coldchain
```

Configure Node-RED for HTTPS and update frontend URL accordingly.

## Support & Monitoring

### Dashboard Features
- Real-time temperature & humidity monitoring
- Live vehicle tracking with GPS map
- TPMS pressure monitoring for all 4 tires
- Fuel level and range indicator
- Emergency SOS button status
- Live alert log with timestamps

### Performance Optimization
- WebSocket messages limited to 10 per second
- Dashboard updates throttled to 60 FPS
- Chart history limited to last 20 readings
- Alert log limited to last 10 alerts
