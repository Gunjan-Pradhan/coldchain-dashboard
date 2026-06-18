# Petrol Pump Feature - Quick Test Guide

## Quick Start Testing

### 1. Send Petrol Pump Data (One-Time)
```json
{
  "topic": "petrol_pumps",
  "value": [
    {
      "name": "Shell Bangalore",
      "latitude": 12.977500,
      "longitude": 77.710000
    },
    {
      "name": "BP Whitefield",
      "latitude": 12.954000,
      "longitude": 77.724000
    },
    {
      "name": "Caltex Koramangala",
      "latitude": 12.935000,
      "longitude": 77.625000
    }
  ]
}
```
**Result**: 3 petrol pump markers appear on the map with yellow/gold icons

---

### 2. Send GPS Updates (Continuous)
```json
{
  "topic": "gps",
  "value": {
    "latitude": 12.975000,
    "longitude": 77.714000
  }
}
```
**Result**: Vehicle marker (cyan) moves to new position, nearest stations update

---

### 3. Trigger Fuel Station Alert
```json
{
  "topic": "fuel_station_alert"
}
```
**Results**:
- Petrol pump icons turn RED 🚨
- Panel header shows "🚨 FUEL ALERT ACTIVE"
- "⚡ URGENT" indicator appears
- Alert message shown in history
- Alert clears after 15 seconds automatically

---

## What You'll See

### Dashboard Tab
```
┌─────────────────────────────┐
│    FUEL STATIONS            │
├─────────────────────────────┤
│ ⛽ NEAREST PETROL STATIONS   │
│                             │
│ ✓ Nearby fuel options:      │
│                             │
│ 📍 Shell Bangalore          │
│    12.9775, 77.7100         │
│    2.3 km away              │
│                             │
│ 📌 BP Whitefield            │
│    12.9540, 77.7240         │
│    4.1 km away              │
│                             │
│ 📍 Caltex Koramangala       │
│    12.9350, 77.6250         │
│    9.8 km away              │
└─────────────────────────────┘
```

### During Fuel Alert
```
┌─────────────────────────────┐
│    FUEL STATIONS            │
├─────────────────────────────┤
│ 🚨 FUEL ALERT ACTIVE ⚡URGENT│
│                             │
│ ⚠️ Find fuel station now!   │
│                             │
│ 🚨 Shell Bangalore (Alert)  │
│    12.9775, 77.7100         │
│    2.3 km away              │
│    [FLASHING]               │
│                             │
│ ⚠️ FUEL STATION ALERT       │
│   TRIGGERED                 │
└─────────────────────────────┘
```

---

## Map Behavior

### Petrol Pump Icons
- **Normal State**: Yellow/Gold pump icon (⛽)
- **Alert State**: Red pump icon (🚨), flashing animation
- **Popup Info**: Station name + coordinates

### Vehicle Marker
- **Always**: Cyan truck icon with glow
- **Centered**: Map follows vehicle in real-time
- **Popup**: Shows exact coordinates

---

## Feature Checklist

- [x] Display all petrol pumps as markers on map
- [x] Use custom petrol pump icons
- [x] Keep petrol pump markers always visible
- [x] Vehicle marker moves in real-time with GPS
- [x] Handle fuel_station_alert topic
- [x] Show popup alert during alert
- [x] Display nearest petrol stations panel
- [x] Flashing fuel warning card
- [x] Include station name, coordinates, popups
- [x] Use React Leaflet with real-time updates
- [x] Industrial fleet UI appearance
- [x] Highlight pumps during low fuel

---

## Node-RED Test Setup

```
[Inject] → [Function] → [WebSocket] → Dashboard
  ├─ Inject petrol pump data once
  ├─ Inject GPS updates every 5 seconds
  └─ Inject fuel alert to test
```

### Sample Node-RED Function (Petrol Pumps)
```javascript
msg.payload = {
  topic: "petrol_pumps",
  value: [
    {name: "Shell", latitude: 12.977500, longitude: 77.710000},
    {name: "BP", latitude: 12.954000, longitude: 77.724000}
  ]
};
return msg;
```

### Sample Node-RED Function (GPS Update)
```javascript
msg.payload = {
  topic: "gps",
  value: {
    latitude: 12.975000 + (Math.random() * 0.01),
    longitude: 77.714000 + (Math.random() * 0.01)
  }
};
return msg;
```

### Sample Node-RED Function (Fuel Alert)
```javascript
msg.payload = {
  topic: "fuel_station_alert"
};
return msg;
```

---

## Troubleshooting

### Problem: Petrol pumps not showing
- Check WebSocket connection in browser console
- Verify `petrol_pumps` topic is correct
- Check coordinates are valid GPS coordinates
- Ensure map is fully loaded

### Problem: Markers not updating
- Verify GPS data is being sent with correct topic
- Check that latitude/longitude are numbers
- Ensure WebSocket connection is alive

### Problem: Alert not triggering
- Send `fuel_station_alert` with exact topic name
- Check browser developer console for errors
- Alert auto-clears after 15 seconds - send again if testing

### Problem: Wrong colors for markers
- Yellow = normal pump state
- Red = fuel alert active
- Cyan = vehicle position
- If colors wrong, check CSS and animation settings

---

## Performance Notes
- Map redraws efficiently
- No lag with multiple markers
- Smooth real-time updates
- Auto-cleanup of old markers

---

## Next Steps
1. Connect to real MQTT data source
2. Add pump amenity information
3. Implement route optimization
4. Add historical tracking
5. Support multiple fuel types
