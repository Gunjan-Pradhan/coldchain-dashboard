# WebSocket Data Flow & Real-Time Updates

## Overview
This document explains how data flows from ESP32/MQTT through Node-RED to the React dashboard via WebSocket.

## Complete Data Flow Architecture

```
┌──────────────┐
│   ESP32      │
│  (Sensors)   │
└──────┬───────┘
       │
       ├─ DHT11 (Temp/Humidity)
       ├─ BMP180 (Pressure/Temp)
       ├─ HC-SR04 (Fuel Level)
       ├─ GPS Module (Location)
       ├─ Engine Switch (Status)
       └─ SOS Button (Emergency)
       │
       ▼
┌──────────────────────────────────┐
│     MQTT Broker (HiveMQ)         │
│  broker.hivemq.com:1883          │
└──────────┬───────────────────────┘
           │
    Subscribes to all topics
           │
           ▼
┌──────────────────────────────────┐
│     Node-RED Server              │
│     (Processing Layer)            │
│  - MQTT In Nodes                 │
│  - Function Nodes (Format)       │
│  - WebSocket Out Node            │
└──────────┬───────────────────────┘
           │
    WebSocket: /ws/coldchain
           │
           ▼
┌──────────────────────────────────┐
│    React Frontend (Browser)      │
│    localhost:5173                │
│  - WebSocket Client              │
│  - State Management              │
│  - Component Re-rendering        │
└──────────┬───────────────────────┘
           │
           ▼
┌──────────────────────────────────┐
│    Live Dashboard Display        │
│  - Gauges                        │
│  - Maps                          │
│  - Charts                        │
│  - Alert Panels                  │
└──────────────────────────────────┘
```

## WebSocket Message Format

### Format 1: Simple Values
```json
{
  "topic": "temperature",
  "value": "31.7"
}
```

**Explanation:**
- `topic`: Key identifier for the data (temperature, humidity, fuel_status, etc.)
- `value`: Sensor reading as string or number

**React Binding:**
```javascript
// In App.jsx
setData((prev) => ({
  ...prev,
  [msg.topic]: msg.value  // Stores as data["temperature"] = "31.7"
}));
```

### Format 2: GPS Object
```json
{
  "topic": "gps",
  "value": {
    "latitude": "12.731590",
    "longitude": "77.708040"
  }
}
```

**Explanation:**
- `topic`: Identifies as GPS data
- `value`: Object containing latitude and longitude

**React Binding:**
```javascript
// In App.jsx
if (msg.topic === "gps" && typeof msg.value === "object") {
  setGpsData({
    latitude: msg.value.latitude || "12.731590",
    longitude: msg.value.longitude || "77.708040"
  });
}
```

### Format 3: TPMS Data (Optional)
```json
{
  "topic": "tpms",
  "value": {
    "sensor": "coldchain/tire1/pressure",
    "reading": "13.21"
  }
}
```

**Explanation:**
- `topic`: Identifies as TPMS data
- `value.sensor`: Specifies which tire/metric
- `value.reading`: The sensor value

**React Binding:**
```javascript
// If using TPMS format, extract to standard format
if (msg.topic === "tpms") {
  const sensorKey = msg.value.sensor.split('/').slice(-1)[0];
  setData((prev) => ({
    ...prev,
    [sensorKey]: msg.value.reading
  }));
}
```

## Data State Management in React

### Complete State Object
```javascript
const [data, setData] = useState({
  // Temperature & Humidity
  "coldchain/storage/temperature": "4.5",
  "coldchain/storage/humidity": "58",
  
  // Vehicle Status
  "coldchain/vehicle/status": "RUNNING",
  "coldchain/fuel/status": "75",
  "coldchain/fuel/distance": "240",
  
  // TPMS (Tire Pressure Monitoring)
  "coldchain/tire1/pressure": "34",
  "coldchain/tire1/temp": "28",
  "coldchain/tire1/status": "NORMAL",
  "coldchain/tire2/pressure": "34",
  "coldchain/tire2/temp": "28",
  "coldchain/tire2/status": "NORMAL",
  "coldchain/tire3/pressure": "34",
  "coldchain/tire3/temp": "28",
  "coldchain/tire3/status": "NORMAL",
  "coldchain/tire4/pressure": "34",
  "coldchain/tire4/temp": "28",
  "coldchain/tire4/status": "NORMAL",
  
  // Alerts
  "coldchain/alerts/temperature": "NORMAL",
  "coldchain/alerts/fuel": "NORMAL",
  "coldchain/emergency": "NOT_TRIGGERED"
});

const [gpsData, setGpsData] = useState({
  latitude: "12.731590",
  longitude: "77.708040"
});

const [alerts, setAlerts] = useState([
  {
    id: 1704067500000,
    message: "coldchain/alerts/temperature: HIGH_TEMP",
    timestamp: "09:15 AM",
    type: "temperature"
  }
]);
```

## Component Data Binding

### Temperature Gauge
```jsx
<GaugeChart
  title="TEMPERATURE"
  value={parseFloat(data["coldchain/storage/temperature"] || data.temperature) || 0}
  max={50}
  unit="°C"
  warning={5}
  critical={8}
/>
```

**Data Flow:**
1. MQTT publishes to `coldchain/storage/temperature`
2. Node-RED receives and formats: `{topic: "coldchain/storage/temperature", value: "4.5"}`
3. WebSocket sends to React
4. React receives and updates state: `data["coldchain/storage/temperature"] = "4.5"`
5. Component re-renders with new value
6. Gauge updates visually

### GPS Map Component
```jsx
<MapComponent 
  latitude={gpsData.latitude} 
  longitude={gpsData.longitude} 
/>
```

**Data Flow:**
1. MQTT publishes to `coldchain/gps/latitude` and `coldchain/gps/longitude`
2. Node-RED aggregates into single message: `{topic: "gps", value: {latitude: "12.731590", longitude: "77.708040"}}`
3. WebSocket sends to React
4. React receives and updates state: `gpsData = {latitude: "12.731590", longitude: "77.708040"}`
5. MapComponent receives props
6. Leaflet map updates marker position

### Tire Cards
```jsx
{tires.map((tire) => (
  <TireCard
    key={tire.number}
    tireNumber={tire.number}
    pressure={tire.pressure}
    temperature={tire.temperature}
    status={tire.status}
  />
))}

// Tires object created from data:
const tires = [1, 2, 3, 4].map((num) => ({
  number: num,
  pressure: data[`coldchain/tire${num}/pressure`],
  temperature: data[`coldchain/tire${num}/temp`],
  status: data[`coldchain/tire${num}/status`] || "normal",
}));
```

**Data Flow:**
1. MQTT publishes to 4 tire topics: `coldchain/tire1/pressure`, `coldchain/tire1/temp`, `coldchain/tire1/status`, etc.
2. Node-RED receives all and formats with full topic names
3. WebSocket sends each message individually
4. React updates state with each message
5. Tires array is reconstructed from state
6. Each TireCard re-renders with new values

### Alerts Panel
```jsx
<AlertsPanel
  alerts={{
    temp_alert: data["coldchain/alerts/temperature"],
    fuel_alert: data["coldchain/alerts/fuel"],
    emergency: data["coldchain/emergency"]
  }}
/>

// Plus dynamic alert log:
{alerts.length > 0 ? (
  alerts.map((alert) => (
    <div key={alert.id} className={alertStyle}>
      <span>{alert.message}</span>
      <span>{alert.timestamp}</span>
    </div>
  ))
) : (
  <div>No active alerts</div>
)}
```

**Data Flow:**
1. MQTT publishes alert messages
2. Node-RED detects alert topics and formats them
3. WebSocket sends alert data
4. React updates state in two places:
   - Main data object: `data["coldchain/alerts/temperature"] = "HIGH_TEMP"`
   - Alerts array: `alerts.push({...})`
5. AlertsPanel component receives props and displays
6. Dynamic log shows latest 10 alerts

## Real-Time Update Mechanism

### Step-by-Step Flow (Example: Temperature Update)

**1. Sensor Reading (ESP32)**
```cpp
float temp = readDHT11();  // 4.5°C
client.publish("coldchain/storage/temperature", String(temp).c_str());
```

**2. MQTT Broker Receives**
```
Topic: coldchain/storage/temperature
Payload: 4.5
QoS: 1
```

**3. Node-RED MQTT In Node Receives**
- Node name: "Temperature"
- Subscribes to: `coldchain/storage/temperature`
- Receives: `msg.payload = "4.5"`

**4. Node-RED Function Node Processes**
```javascript
let topicParts = msg.topic.split('/');
let key = topicParts[topicParts.length - 1];  // "temperature"

msg.payload = {
    topic: key,
    value: msg.payload  // "4.5"
};

return msg;
```

**5. Node-RED WebSocket Out Sends**
```json
{
  "topic": "temperature",
  "value": "4.5"
}
```

**6. React WebSocket Listener Receives**
```javascript
ws.onmessage = (event) => {
  const msg = JSON.parse(event.data);
  // msg = {topic: "temperature", value: "4.5"}
  
  setData((prev) => ({
    ...prev,
    [msg.topic]: msg.value
    // Sets data["temperature"] = "4.5"
  }));
};
```

**7. React Re-renders**
- GaugeChart receives `value={4.5}`
- Gauge needle animates to 4.5°C position
- Display updates instantly

**Total Latency**: 50-200ms (sensor → display)

## Performance Optimization Tips

### 1. Message Frequency Limiting
```javascript
// In Node-RED, add delay node
// Between MQTT In and Function Node
// Set to 1 second minimum between messages
```

### 2. Conditional Updates
```javascript
// Only update if value changed significantly
if (Math.abs(newValue - oldValue) > threshold) {
  setData(newValue);
}
```

### 3. Batch Updates
```javascript
// Group related updates together
setData((prev) => ({
  ...prev,
  temperature: msg1.value,
  humidity: msg2.value,
  fuel: msg3.value
}));
```

### 4. Memoization
```javascript
const MemoizedGauge = React.memo(GaugeChart);
// Prevents unnecessary re-renders
```

## Debugging WebSocket Communication

### 1. Browser Console Monitoring
```javascript
// Add to browser console (F12)
// When dashboard loads, you'll see:
"WebSocket Connected"
"PARSED: { topic: 'temperature', value: '4.5' }"
```

### 2. Node-RED Debug Nodes
```
Add "debug" node after each MQTT In
Shows: msg.payload = actual value received
```

### 3. Network Inspection (F12 → Network)
```
Filter: WS (WebSocket)
Shows: Messages sent/received with payload
```

### 4. React DevTools
```
Install React DevTools extension
Inspect component props in real-time
See state updates as they happen
```

## Fallback & Default Values

### Default Coordinates (No GPS Signal)
```javascript
const DEFAULT_LAT = 12.731590;   // Bengaluru
const DEFAULT_LNG = 77.708040;
```

### Default Display Values
```javascript
temperature: data["coldchain/storage/temperature"] || 0
humidity: data["coldchain/storage/humidity"] || 0
fuel_status: data["coldchain/fuel/status"] || "75"
vehicle_status: data["coldchain/vehicle/status"] || "RUNNING"
```

### Fallback Display
```jsx
{/* Shows loading state while waiting for data */}
<p>{data.temperature || "Loading..."}</p>
```

## Common Data Binding Patterns

### Pattern 1: Simple Direct Binding
```jsx
<span>{data["coldchain/vehicle/status"]}</span>
```

### Pattern 2: Parsed Number with Fallback
```jsx
<span>{parseFloat(data["coldchain/fuel/status"] || 0).toFixed(1)}%</span>
```

### Pattern 3: Conditional Styling
```jsx
<div className={
  data["coldchain/storage/temperature"] > 8 ? "text-red-500" : "text-green-500"
}>
  {data["coldchain/storage/temperature"]}°C
</div>
```

### Pattern 4: Array Mapping
```jsx
{[1,2,3,4].map(num => (
  <TireCard key={num} pressure={data[`coldchain/tire${num}/pressure`]} />
))}
```

### Pattern 5: Object Destructuring with Defaults
```jsx
const {
  temperature = 0,
  humidity = 0,
  fuel_status = 75
} = {
  temperature: data["coldchain/storage/temperature"],
  humidity: data["coldchain/storage/humidity"],
  fuel_status: data["coldchain/fuel/status"]
};
```

## Testing Data Flow

### Test 1: Verify WebSocket Connection
```
1. Open browser DevTools (F12)
2. Go to Console tab
3. Look for "WebSocket Connected" message
4. Should appear immediately on page load
```

### Test 2: Verify Message Reception
```
1. Console shows: "PARSED: { topic: 'temperature', value: '4.5' }"
2. Open DevTools Network tab
3. Filter: WS
4. Should see frames being sent/received
```

### Test 3: Verify Component Updates
```
1. Install React DevTools browser extension
2. Open Components tab
3. Expand App component
4. Watch props/state update as MQTT messages arrive
5. Changes happen in real-time without page refresh
```

### Test 4: Verify Map Updates
```
1. Publish new GPS coordinates
2. Map marker should move within 200ms
3. Coordinates display should update
4. No map reload needed
```

## Troubleshooting Data Binding Issues

| Issue | Cause | Solution |
|-------|-------|----------|
| Component shows default value | No data received | Check MQTT topics, Node-RED flow |
| Data not updating | WebSocket disconnected | Check connection, restart Node-RED |
| Delayed updates | Throttling too aggressive | Reduce delay in Node-RED |
| Wrong data displayed | Topic name mismatch | Verify exact topic names match |
| Map not updating | GPS data malformed | Check GPS message format |
| Gauge stuck | Value parsing failed | Verify value is numeric string |

## Summary

The dashboard receives real-time data through:
1. **ESP32** → Publishes sensor values to MQTT topics
2. **MQTT Broker** → Routes messages to subscribers
3. **Node-RED** → Formats messages for WebSocket
4. **WebSocket** → Sends data to React frontend
5. **React State** → Updates component data
6. **Components** → Re-render with new values
7. **Browser** → Displays updated dashboard

All updates are **instantaneous** (50-200ms latency) without page refresh!
