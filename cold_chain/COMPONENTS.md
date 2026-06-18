# Component Documentation

## Overview
This document provides detailed information about each component in the Cold Chain Integrity Tracker dashboard.

---

## Header Component

**File**: `src/components/Header.jsx`

### Purpose
Displays the application title, connection status, and system status at the top of the dashboard.

### Props
- `isConnected` (boolean): WebSocket connection status
- `systemStatus` (string): System health status ("SECURE", "WARNING", "CRITICAL")

### Features
- Sticky positioning
- Gradient background with backdrop blur
- Connection indicator with pulse animation
- Real-time status display
- Responsive design

### Example Usage
```jsx
<Header isConnected={isConnected} systemStatus="SECURE" />
```

---

## MetricCard Component

**File**: `src/components/MetricCard.jsx`

### Purpose
Generic card component for displaying metric values with status indicators.

### Props
- `title` (string): Card title
- `value` (string|number): Metric value
- `unit` (string, optional): Unit of measurement
- `icon` (React Component, optional): Icon to display
- `status` (string): "normal", "warning", or "critical"
- `alert` (string, optional): Alert message text

### Status Styling
- **normal**: Cyan border, hover effect
- **warning**: Yellow border, bottom glow
- **critical**: Red border, pulsing animation

### Example Usage
```jsx
<MetricCard
  title="High Risk (Temp/Humidity)"
  value="12"
  status="warning"
  icon={AlertIcon}
/>
```

---

## GaugeChart Component

**File**: `src/components/GaugeChart.jsx`

### Purpose
Circular gauge visualization for metrics like temperature and humidity.

### Props
- `title` (string): Chart title
- `value` (number): Current value
- `max` (number): Maximum value for scale
- `unit` (string): Unit of measurement
- `warning` (number, optional): Warning threshold percentage
- `critical` (number, optional): Critical threshold percentage

### Color Logic
- **Green** (0-70%): Normal operation
- **Yellow** (70-90%): Warning state
- **Red** (90%+): Critical state

### Example Usage
```jsx
<GaugeChart
  title="Temperature"
  value={28}
  max={50}
  unit="°C"
  warning={5}
  critical={8}
/>
```

---

## TireCard Component

**File**: `src/components/TireCard.jsx`

### Purpose
Displays individual tire pressure and temperature with status indicator.

### Props
- `tireNumber` (number): Tire number (1-4)
- `pressure` (number|string): Tire pressure in kPa
- `temperature` (number|string): Tire temperature in °C
- `status` (string): "normal", "warning", or "critical"

### Status Icons
- ✓ Green circle: Normal
- ⚠ Yellow triangle: Warning
- ✗ Red circle: Critical

### Example Usage
```jsx
<TireCard
  tireNumber={1}
  pressure={210}
  temperature={35}
  status="normal"
/>
```

---

## AlertsPanel Component

**File**: `src/components/AlertsPanel.jsx`

### Purpose
Displays all active system alerts with color-coded severity levels.

### Props
- `alerts` (object): Alert messages
  - `temp_alert`: Temperature alert text
  - `fuel_alert`: Fuel alert text
  - `emergency`: Emergency status ("NORMAL" or "TRIGGERED")

### Alert Types
1. **Temperature Alert**: Red, high priority
2. **Fuel Alert**: Yellow, medium priority
3. **Emergency Alert**: Red when triggered, green when normal

### Features
- Pulsing animation for active alerts
- All systems normal message when no alerts
- Icon-based severity indication
- Scrollable for multiple alerts

### Example Usage
```jsx
<AlertsPanel
  alerts={{
    temp_alert: "Temperature exceeds 8°C",
    fuel_alert: "Low fuel warning",
    emergency: "TRIGGERED"
  }}
/>
```

---

## TemperatureChart Component

**File**: `src/components/TemperatureChart.jsx`

### Purpose
Line chart showing temperature trends over time.

### Props
- `data` (array, optional): Array of temperature readings
  - Format: `[{ time: "12m", temperature: 25 }, ...]`
  - If empty, generates mock data

### Features
- 20-point history
- Real-time updates
- Cyan line chart
- Interactive tooltips
- Responsive to container width

### Example Usage
```jsx
<TemperatureChart data={temperatureHistory} />
```

---

## GPSCard Component

**File**: `src/components/GPSCard.jsx`

### Purpose
Displays current GPS location with fallback to default coordinates.

### Props
- `latitude` (string|number, optional): Current latitude
- `longitude` (string|number, optional): Current longitude
- `accuracy` (number, optional): GPS accuracy in meters

### Features
- Default coordinates fallback
- "View on Map" button opens Google Maps
- GPS unavailable warning
- Monospace font for coordinates
- Copy-paste friendly layout

### Default Coordinates
- Latitude: 12.731590
- Longitude: 77.708040
- Location: Bangalore, India

### Example Usage
```jsx
<GPSCard
  latitude={data.gps?.latitude}
  longitude={data.gps?.longitude}
/>
```

---

## VehicleStatusCard Component

**File**: `src/components/VehicleStatusCard.jsx`

### Purpose
Displays engine status and fuel information.

### Props
- `status` (string): "RUNNING" or "STOPPED"
- `fuel_distance` (number|string): Remaining range in km
- `fuel_status` (number): Fuel percentage (0-100)

### Fuel Status Colors
- **CRITICAL** (< 20%): Red
- **LOW** (20-50%): Yellow
- **ADEQUATE** (> 50%): Green

### Features
- Power indicator icon
- Animated indicator dot
- Fuel level progress bar
- Range display
- Real-time updates

### Example Usage
```jsx
<VehicleStatusCard
  status={data.vehicle_status}
  fuel_distance={data.fuel_distance}
  fuel_status={parseFloat(data.fuel_status)}
/>
```

---

## ForecastChart Component

**File**: `src/components/ForecastChart.jsx`

### Purpose
Bar chart for spoilage risk forecast or other trend predictions.

### Props
- `title` (string): Chart title
- `data` (array, optional): Forecast data
  - Format: `[{ time: "0h", value: 25 }, ...]`
  - If empty, generates mock data

### Features
- 8-bar forecast visualization
- Green bars for positive metrics
- Time labels
- Interactive tooltips
- Responsive sizing

### Example Usage
```jsx
<ForecastChart title="Spoilage Risk Forecast" data={forecastData} />
```

---

## App Component

**File**: `src/App.jsx`

### Purpose
Main application component orchestrating WebSocket connection and data distribution.

### State Management
- `data`: Object storing all sensor readings
- `isConnected`: WebSocket connection status
- `temperatureHistory`: Array of last 20 temperature readings

### WebSocket Flow
1. Connects to `ws://127.0.0.1:1880/ws/coldchain`
2. Listens for incoming messages
3. Parses JSON and updates state
4. Distributes data to child components
5. Maintains reconnection on close

### Data Structure Example
```javascript
{
  temperature: "28.5",
  humidity: "65",
  vehicle_status: "RUNNING",
  fuel_status: "45",
  fuel_distance: "250",
  gps: { latitude: "12.731590", longitude: "77.708040" },
  tire1_pressure: "210",
  tire1_temp: "32",
  tire1_status: "normal",
  // ... tire2-4 data ...
  temp_alert: "Temperature exceeds 8°C",
  fuel_alert: null,
  emergency: "NORMAL"
}
```

### Component Hierarchy
```
App
├── Header
├── Top Stats Section
│   ├── MetricCard (Active Shipments)
│   ├── MetricCard (On Time)
│   ├── MetricCard (High Risk)
│   └── MetricCard (Spoilage Critical)
├── Main Dashboard Grid
│   ├── Left Column
│   │   ├── AlertsPanel
│   │   └── GPSCard
│   ├── Middle Column
│   │   ├── GaugeChart (Temperature)
│   │   └── GaugeChart (Humidity)
│   └── Right Column
│       ├── VehicleStatusCard
│       └── Fuel Details Card
├── TPMS Section
│   ├── TireCard 1
│   ├── TireCard 2
│   ├── TireCard 3
│   └── TireCard 4
└── Charts Section
    ├── TemperatureChart
    └── ForecastChart
```

---

## Styling & Tailwind Classes

### Common Utility Classes Used

**Backgrounds & Borders**:
- `bg-slate-900`: Dark background
- `border-cyan-500/30`: Semi-transparent cyan border
- `bg-slate-800/50`: Semi-transparent dark background

**Typography**:
- `text-cyan-400`: Cyan text
- `text-gray-400`: Gray text
- `font-semibold`: Semi-bold font weight

**Layout**:
- `grid grid-cols-1 lg:grid-cols-3`: Responsive grid
- `gap-6`: Gap between grid items
- `flex items-center justify-between`: Flex layout

**Effects**:
- `backdrop-blur-md`: Background blur
- `hover:shadow-lg`: Hover shadow
- `animate-pulse`: Pulsing animation
- `transition-all`: Smooth transitions

---

## Integration Points

### Adding a New Sensor
1. Create a new component in `src/components/`
2. Import in `App.jsx`
3. Add state mapping for the sensor data
4. Render component in the appropriate grid section
5. Add WebSocket data handling for the new topic

### Modifying Alert Thresholds
Edit component files and update the threshold logic:
```javascript
// Example: Temperature threshold
if (temp > 8) return "critical";
if (temp > 5) return "warning";
return "normal";
```

### Changing Colors
Update `tailwind.config.js` with custom color values or modify inline Tailwind classes.

---

## Performance Optimization

### Current Optimizations
- WebSocket instead of REST polling
- Component memoization ready
- Efficient state updates
- Lazy chart rendering

### Recommended Improvements
- Implement React.memo for static components
- Use useCallback for event handlers
- Implement virtual scrolling for long lists
- Add service worker for offline support

---

## Accessibility Features

- Semantic HTML structure
- Color contrast compliance
- Icon + text labels
- Keyboard navigation ready
- ARIA labels where applicable

---

## Browser Compatibility

- Chrome/Edge 90+: Full support
- Firefox 88+: Full support
- Safari 14+: Full support
- Mobile browsers: Full responsive support
