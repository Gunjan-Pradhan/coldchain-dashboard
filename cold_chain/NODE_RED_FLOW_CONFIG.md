# Node-RED MQTT to WebSocket Flow Configuration

This document contains the Node-RED flow configuration for bridging MQTT to WebSocket.

## Flow as JSON

Copy this JSON into Node-RED and import it to get a complete working flow:

```json
[
  {
    "id": "mqtt_temp_sub",
    "type": "mqtt in",
    "z": "coldchain",
    "name": "Temperature",
    "topic": "coldchain/storage/temperature",
    "qos": "1",
    "datatype": "auto",
    "broker": "hivemq",
    "nl": false,
    "rap": false,
    "rh": 0,
    "x": 150,
    "y": 80,
    "wires": [["mqtt_format_func"]]
  },
  {
    "id": "mqtt_humidity_sub",
    "type": "mqtt in",
    "z": "coldchain",
    "name": "Humidity",
    "topic": "coldchain/storage/humidity",
    "qos": "1",
    "datatype": "auto",
    "broker": "hivemq",
    "nl": false,
    "rap": false,
    "rh": 0,
    "x": 150,
    "y": 120,
    "wires": [["mqtt_format_func"]]
  },
  {
    "id": "mqtt_gps_lat_sub",
    "type": "mqtt in",
    "z": "coldchain",
    "name": "GPS Latitude",
    "topic": "coldchain/gps/latitude",
    "qos": "1",
    "datatype": "auto",
    "broker": "hivemq",
    "nl": false,
    "rap": false,
    "rh": 0,
    "x": 150,
    "y": 200,
    "wires": [["gps_aggregation_func"]]
  },
  {
    "id": "mqtt_gps_lng_sub",
    "type": "mqtt in",
    "z": "coldchain",
    "name": "GPS Longitude",
    "topic": "coldchain/gps/longitude",
    "qos": "1",
    "datatype": "auto",
    "broker": "hivemq",
    "nl": false,
    "rap": false,
    "rh": 0,
    "x": 150,
    "y": 240,
    "wires": [["gps_aggregation_func"]]
  },
  {
    "id": "mqtt_format_func",
    "type": "function",
    "z": "coldchain",
    "name": "Format Message",
    "func": "// Extract the last part of topic as the key\nlet topicParts = msg.topic.split('/');\nlet key = topicParts[topicParts.length - 1];\n\nmsg.payload = {\n    topic: key,\n    value: msg.payload\n};\n\nreturn msg;",
    "outputs": 1,
    "noerr": 0,
    "initialize": "",
    "finalize": "",
    "libs": [],
    "x": 350,
    "y": 100,
    "wires": [["ws_out"]]
  },
  {
    "id": "gps_aggregation_func",
    "type": "function",
    "z": "coldchain",
    "name": "GPS Aggregation",
    "func": "// Store GPS values\nif (msg.topic === 'coldchain/gps/latitude') {\n    flow.set('gpsLat', msg.payload);\n    return null; // Don't send yet\n} else if (msg.topic === 'coldchain/gps/longitude') {\n    // Send complete GPS object\n    msg.payload = {\n        topic: 'gps',\n        value: {\n            latitude: flow.get('gpsLat') || '12.731590',\n            longitude: msg.payload\n        }\n    };\n    return msg;\n}\n\nreturn null;",
    "outputs": 1,
    "noerr": 0,
    "initialize": "",
    "finalize": "",
    "libs": [],
    "x": 350,
    "y": 220,
    "wires": [["ws_out"]]
  },
  {
    "id": "mqtt_vehicle_sub",
    "type": "mqtt in",
    "z": "coldchain",
    "name": "Vehicle Status",
    "topic": "coldchain/vehicle/status",
    "qos": "1",
    "datatype": "auto",
    "broker": "hivemq",
    "nl": false,
    "rap": false,
    "rh": 0,
    "x": 150,
    "y": 280,
    "wires": [["mqtt_format_func"]]
  },
  {
    "id": "mqtt_fuel_level_sub",
    "type": "mqtt in",
    "z": "coldchain",
    "name": "Fuel Level",
    "topic": "coldchain/fuel/status",
    "qos": "1",
    "datatype": "auto",
    "broker": "hivemq",
    "nl": false,
    "rap": false,
    "rh": 0,
    "x": 150,
    "y": 320,
    "wires": [["mqtt_format_func"]]
  },
  {
    "id": "mqtt_fuel_distance_sub",
    "type": "mqtt in",
    "z": "coldchain",
    "name": "Fuel Distance",
    "topic": "coldchain/fuel/distance",
    "qos": "1",
    "datatype": "auto",
    "broker": "hivemq",
    "nl": false,
    "rap": false,
    "rh": 0,
    "x": 150,
    "y": 360,
    "wires": [["mqtt_format_func"]]
  },
  {
    "id": "mqtt_tire_sub",
    "type": "mqtt in",
    "z": "coldchain",
    "name": "TPMS All",
    "topic": "coldchain/tire+/+",
    "qos": "1",
    "datatype": "auto",
    "broker": "hivemq",
    "nl": false,
    "rap": false,
    "rh": 0,
    "x": 150,
    "y": 440,
    "wires": [["mqtt_format_func"]]
  },
  {
    "id": "mqtt_alerts_sub",
    "type": "mqtt in",
    "z": "coldchain",
    "name": "Alerts & Emergency",
    "topic": "coldchain/alerts/#",
    "qos": "1",
    "datatype": "auto",
    "broker": "hivemq",
    "nl": false,
    "rap": false,
    "rh": 0,
    "x": 150,
    "y": 520,
    "wires": [["mqtt_format_func"]]
  },
  {
    "id": "emergency_sub",
    "type": "mqtt in",
    "z": "coldchain",
    "name": "Emergency",
    "topic": "coldchain/emergency",
    "qos": "1",
    "datatype": "auto",
    "broker": "hivemq",
    "nl": false,
    "rap": false,
    "rh": 0,
    "x": 150,
    "y": 560,
    "wires": [["mqtt_format_func"]]
  },
  {
    "id": "ws_out",
    "type": "websocket out",
    "z": "coldchain",
    "name": "WebSocket Out",
    "server": "websocket_server",
    "client": "",
    "x": 550,
    "y": 300,
    "wires": []
  },
  {
    "id": "websocket_server",
    "type": "websocket-listener",
    "path": "/ws/coldchain",
    "wholemsg": "false"
  },
  {
    "id": "hivemq",
    "type": "mqtt-broker",
    "name": "HiveMQ",
    "broker": "broker.hivemq.com",
    "port": "1883",
    "clientid": "",
    "autoconnect": true,
    "cleansession": false,
    "birthTopic": "",
    "birthQos": "0",
    "birthPayload": "",
    "closeTopic": "",
    "closeQos": "0",
    "closePayload": "",
    "willTopic": "",
    "willQos": "0",
    "willPayload": ""
  }
]
```

## Manual Setup Instructions

If you prefer to set up manually:

### 1. Configure MQTT Broker
- In Node-RED, go to **Manage palette** → **Install**
- Search and install: `node-red-contrib-mqtt-broker` (if not present)
- Double-click any MQTT node to configure server:
  - Broker: `broker.hivemq.com`
  - Port: `1883`

### 2. Add MQTT Subscribe Nodes
For each topic below, add an MQTT In node:
- `coldchain/storage/temperature`
- `coldchain/storage/humidity`
- `coldchain/vehicle/status`
- `coldchain/fuel/status`
- `coldchain/fuel/distance`
- `coldchain/gps/latitude`
- `coldchain/gps/longitude`
- `coldchain/tire+/+` (wildcard for all tires)
- `coldchain/alerts/#` (wildcard for all alerts)
- `coldchain/emergency`

### 3. Add Function Node for Message Formatting
```javascript
let topicParts = msg.topic.split('/');
let key = topicParts[topicParts.length - 1];

msg.payload = {
    topic: key,
    value: msg.payload
};

return msg;
```

### 4. Add GPS Aggregation Function (Optional but Recommended)
```javascript
if (msg.topic === 'coldchain/gps/latitude') {
    flow.set('gpsLat', msg.payload);
    return null;
} else if (msg.topic === 'coldchain/gps/longitude') {
    msg.payload = {
        topic: 'gps',
        value: {
            latitude: flow.get('gpsLat') || '12.731590',
            longitude: msg.payload
        }
    };
    return msg;
}
return null;
```

### 5. Connect All MQTT Nodes to Format Function
Wire all MQTT In nodes → Function Node

### 6. Add WebSocket Out Node
- Search for "websocket out"
- Configure path: `/ws/coldchain`
- Connect Format Function → WebSocket Out

### 7. Set Up WebSocket Listener
- Search for "websocket-listener"
- Configure path: `/ws/coldchain`

## Testing the Flow

### 1. Deploy the Flow
Click **Deploy** in Node-RED

### 2. Publish Test Messages
Use an MQTT client (like MQTTx or mosquitto_pub):

```bash
# Test temperature
mosquitto_pub -h broker.hivemq.com -t coldchain/storage/temperature -m "4.5"

# Test GPS
mosquitto_pub -h broker.hivemq.com -t coldchain/gps/latitude -m "12.731590"
mosquitto_pub -h broker.hivemq.com -t coldchain/gps/longitude -m "77.708040"

# Test tire pressure
mosquitto_pub -h broker.hivemq.com -t coldchain/tire1/pressure -m "34"
mosquitto_pub -h broker.hivemq.com -t coldchain/tire1/temp -m "28"
mosquitto_pub -h broker.hivemq.com -t coldchain/tire1/status -m "NORMAL"
```

### 3. Check Browser Console
Open React Dashboard and check console (F12):
```
WebSocket Connected
PARSED: { topic: 'temperature', value: '4.5' }
```

### 4. Verify Dashboard Updates
You should see real-time updates in:
- Temperature gauge
- Humidity gauge
- GPS map
- Tire pressure cards
- Fuel level indicator

## Advanced Configuration

### Message Filtering
Add a switch node to filter messages before WebSocket:
- Only send if value has changed
- Throttle frequency
- Validate data ranges

### Data Persistence
Add InfluxDB node to store historical data:
```javascript
msg.measurement = msg.payload.topic;
msg.payload = {
    value: msg.payload.value
};
return msg;
```

### Error Handling
Add catch nodes to handle disconnections:
```javascript
msg.payload = {
    topic: "error",
    message: msg.error.message
};
return msg;
```

## Troubleshooting

**MQTT Nodes show as Disconnected**
- Check broker address and port
- Verify internet connection
- Check firewall settings

**WebSocket shows no connections**
- Verify frontend WebSocket URL matches Node-RED path
- Check browser console for connection errors
- Ensure Node-RED is running

**Messages not appearing in dashboard**
- Check Node-RED debug nodes for incoming messages
- Verify topic names match exactly
- Check message format in debug output

## Performance Optimization

- Limit message frequency: Add a 1-second delay between updates
- Use QoS 1 for reliability without excessive overhead
- Keep WebSocket message payload under 1KB
- Archive old alerts periodically
