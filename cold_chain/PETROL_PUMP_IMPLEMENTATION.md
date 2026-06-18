# Petrol Pump Real-Time Tracking - Implementation Guide

## Overview
This implementation adds real-time petrol pump tracking to the Cold Chain Dashboard using WebSocket updates and Leaflet maps.

## Features Implemented

### 1. **Petrol Pump Data Display** ✅
- Display all petrol pump markers on the live GPS map
- Custom petrol pump icons (yellow/gold color)
- Markers remain always visible on the map
- Popup information with station name and coordinates

### 2. **Real-Time Vehicle Tracking** ✅
- Vehicle marker moves in real-time based on WebSocket GPS updates
- Updates automatically as new GPS coordinates arrive
- Cyan-colored truck marker with glow effect

### 3. **Fuel Station Alert System** ✅
- Handles `fuel_station_alert` WebSocket topic
- Triggers 3 actions:
  - Popup alert banner with flashing "URGENT" indicator
  - Nearest petrol stations panel appears
  - Flashing fuel warning card in alerts

### 4. **Petrol Pump Highlighting During Low Fuel** ✅
- Petrol pump markers change color from gold to red during fuel alert
- Red highlighting indicates urgent need to refuel
- Animations and visual feedback for alert state

### 5. **Nearest Station Calculator** ✅
- Calculates distance from vehicle to each petrol pump
- Shows top 3 nearest stations sorted by distance
- Distance displayed in kilometers

### 6. **Industrial UI Appearance** ✅
- Monospace font for technical aesthetic
- Gradient backgrounds with cyan/blue theme
- Glowing borders and shadows
- Blinking animations for alerts
- Professional fleet logistics appearance

### 7. **WebSocket Integration** ✅
- Listens for `petrol_pumps` topic with pump data array
- Listens for `fuel_station_alert` topic for alerts
- Auto-clears fuel alerts after 15 seconds
- Real-time data sync across all components

### 8. **Multi-View Display** ✅
- Dashboard view: Compact petrol pump panel
- Fleet Map view: Full-size map with stations
- Responsive grid layouts

## WebSocket Data Formats

### Petrol Pumps Data
```json
{
  "topic": "petrol_pumps",
  "value": [
    {
      "name": "Petrol Pump 1",
      "latitude": 13.022450,
      "longitude": 77.714268
    },
    {
      "name": "Petrol Pump 2",
      "latitude": 12.975223,
      "longitude": 77.696832
    }
  ]
}
```

### Fuel Station Alert
```json
{
  "topic": "fuel_station_alert"
}
```

## Component Structure

### Modified Components
1. **MapComponent** (in App.jsx)
   - Added `petrolPumps` prop
   - Added `fuelAlertActive` prop
   - Dynamic petrol pump marker rendering
   - Color-coded icons based on alert state

2. **PetrolPumpPanel** (new inline function in App.jsx)
   - Calculates nearest stations using Haversine formula
   - Displays top 3 stations with distance
   - Responsive to fuel alert status
   - Industrial styling with blinking indicators

3. **App.jsx State Updates**
   - `petrolPumps`: Array of pump data
   - `fuelAlertActive`: Boolean for alert state
   - WebSocket handlers for both topics
   - Auto-clear timeout (15 seconds)

## Key Features

### Distance Calculation
Uses Haversine formula for accurate GPS distance:
```javascript
const calculateDistance = (lat1, lon1, lat2, lon2) => {
  const R = 6371; // Earth's radius in km
  // Calculates great-circle distance
}
```

### Visual Indicators
- **Yellow/Gold**: Normal petrol pump markers
- **Red**: During fuel alert (flashing animation)
- **Cyan**: Vehicle position (always highlighted)
- **Glow effects**: Enhanced visibility at night

### Alert Auto-Dismiss
- Fuel alerts automatically clear after 15 seconds
- Can be manually dismissed by clearing fuel state
- Prevents alert fatigue

### Real-Time Updates
- Maps update in real-time as GPS data arrives
- Petrol pump markers refresh instantly
- No page reload needed

## Dashboard Integration

### Dashboard Tab
- Compact "FUEL STATIONS" card showing 3 nearest stations
- Integrates with existing alerts panel
- Shows fuel status (LOW/NORMAL)

### Fleet Map Tab
- Expanded map view (450px height)
- Full petrol pump panel with all details
- Route information and delivery details
- Connected to same real-time data source

## Testing the Implementation

### Test 1: Petrol Pump Display
```json
Send via WebSocket:
{
  "topic": "petrol_pumps",
  "value": [
    {"name": "Shell", "latitude": 12.97, "longitude": 77.69},
    {"name": "BP", "latitude": 13.02, "longitude": 77.71}
  ]
}
Expected: Markers appear on map
```

### Test 2: Vehicle Movement
```json
Send GPS updates:
{
  "topic": "gps",
  "value": {"latitude": 12.95, "longitude": 77.70}
}
Expected: Vehicle marker moves
```

### Test 3: Fuel Alert
```json
Send alert:
{
  "topic": "fuel_station_alert"
}
Expected: 
- Petrol pump icons turn red
- Panel shows alert status
- Flashing animations appear
- Alert clears after 15 seconds
```

## Browser Compatibility
- Chrome/Edge: Full support
- Firefox: Full support
- Safari: Full support
- Leaflet maps: All modern browsers

## Performance Considerations
- Marker updates are optimized (remove old, add new)
- Distance calculations cached per update
- No memory leaks from event listeners
- Efficient ref management for Leaflet instances

## Future Enhancements
1. Add fuel pump pricing data
2. Show pump amenities (restrooms, food)
3. Route optimization between nearest stations
4. Historical fuel stop tracking
5. Integration with mapping services for directions
6. Support for multiple fuel types (Diesel, Petrol, CNG)
7. Real-time availability status from pumps

## Styling Notes
- Primary theme: Cyan (#00e5ff) with dark background
- Alert theme: Red (#ff4444) for urgent states
- Secondary colors: Gold (#ffc107) for pumps, Orange (#f97316) for warnings
- All animations use `blink` keyframe for consistency
- Monospace font for industrial appearance

## Files Modified
1. `src/App.jsx` - Main app with integrated PetrolPumpPanel and updated MapComponent
2. `src/components/MapComponent.jsx` - Updated with petrol pump support (optional, inline version in App.jsx)
3. `src/components/PetrolPumpPanel.jsx` - Separate component file (for reference)
4. `src/components/index.js` - Added PetrolPumpPanel export

## Deployment Notes
- No new dependencies added (uses existing Leaflet)
- WebSocket connection must be configured to port 1880
- GPS data must be provided in real-time via MQTT/Node-RED
- Test with mock WebSocket server before production
