# Cold Chain Integrity Tracker - React Frontend

A modern, professional IoT dashboard for real-time cold chain monitoring using React, WebSocket, and Tailwind CSS.

## 🚀 Project Overview

This is a professional industrial logistics monitoring dashboard for the Smart Cold Chain Integrity Tracker system. It provides real-time monitoring of:

- **Cold Storage Conditions**: Temperature and humidity tracking with alerts
- **Vehicle Status**: Engine running status and fuel monitoring
- **GPS Tracking**: Real-time vehicle location
- **TPMS System**: Tire pressure monitoring for all 4 tires
- **Emergency System**: SOS button triggering and emergency alerts
- **Real-time Alerts**: Temperature, fuel, and emergency alerts

## 📋 Features

### 1. **Real-time WebSocket Integration**
- Live data streaming from Node-RED backend
- Automatic reconnection handling
- Connection status indicator

### 2. **Professional Dashboard UI**
- Dark futuristic IoT theme
- Glassmorphism design elements
- Responsive grid layout
- Smooth animations and transitions

### 3. **Component Architecture**
- Reusable modular components
- Tailwind CSS styling
- Interactive gauges and charts
- Real-time data updates

### 4. **Key Metrics Display**
- Active shipments counter
- On-time deliveries
- High-risk shipments
- Spoilage critical alerts

### 5. **Advanced Monitoring**
- Temperature and humidity gauges
- Tire pressure monitoring (4 tires)
- GPS location display
- Fuel level and range
- Vehicle status indicator

### 6. **Alert System**
- Temperature alerts
- Fuel alerts
- Emergency alerts
- Blinking critical alerts

## 🛠️ Tech Stack

- **React 19**: Modern UI library
- **Vite**: Lightning-fast build tool
- **Tailwind CSS**: Utility-first CSS framework
- **Recharts**: React charting library
- **Lucide React**: Icon library
- **WebSocket**: Real-time data communication
- **Leaflet**: Map visualization (for future GPS map integration)

## 📦 Installation & Setup

### Prerequisites
- Node.js 16+ and npm

### Step 1: Install Dependencies

```bash
npm install --legacy-peer-deps
```

The `--legacy-peer-deps` flag is used because lucide-react has a peer dependency on React 16-18, but the project uses React 19.

### Step 2: Start Development Server

```bash
npm run dev
```

The dashboard will be available at `http://localhost:5173`

### Step 3: Build for Production

```bash
npm run build
```

Output will be in the `dist` folder.

### Step 4: Preview Production Build

```bash
npm run preview
```

## 🏗️ Project Structure

```
src/
├── components/
│   ├── Header.jsx              # Top navigation with status
│   ├── MetricCard.jsx          # Reusable metric display card
│   ├── GaugeChart.jsx          # Circular gauge for temp/humidity
│   ├── TireCard.jsx            # Individual tire monitoring card
│   ├── AlertsPanel.jsx         # Active alerts display
│   ├── TemperatureChart.jsx    # Temperature trend chart
│   ├── GPSCard.jsx             # GPS location display
│   ├── VehicleStatusCard.jsx   # Vehicle engine status
│   ├── ForecastChart.jsx       # Spoilage risk forecast
│   └── index.js                # Component exports
├── App.jsx                      # Main application component
├── App.css                      # Application-specific styles
├── index.css                    # Global Tailwind styles
└── main.jsx                     # Entry point
```

## 🔌 WebSocket Integration

The dashboard connects to a Node-RED WebSocket server at `ws://127.0.0.1:1880/ws/coldchain`

### Expected Message Formats

**Simple Value**:
```json
{
  "topic": "temperature",
  "value": "31.7"
}
```

**GPS Data**:
```json
{
  "topic": "gps",
  "value": {
    "latitude": "12.731590",
    "longitude": "77.708040"
  }
}
```

**TPMS Data**:
```json
{
  "topic": "tpms",
  "value": {
    "sensor": "coldchain/tire1/pressure",
    "reading": "13.21"
  }
}
```

## 📊 Data Topics Received

The dashboard listens to these MQTT topics (via WebSocket):

**Storage Monitoring**:
- `temperature` - Current temperature (°C)
- `humidity` - Current humidity (%)

**Vehicle Status**:
- `vehicle_status` - "RUNNING" or "STOPPED"
- `fuel_status` - Fuel level (0-100%)
- `fuel_distance` - Range (km)

**GPS Data**:
- `gps` - Object with latitude and longitude

**TPMS (Tire Pressure)**:
- `tire1_pressure`, `tire2_pressure`, `tire3_pressure`, `tire4_pressure` - PSI
- `tire1_temp`, `tire2_temp`, `tire3_temp`, `tire4_temp` - °C
- `tire1_status`, `tire2_status`, `tire3_status`, `tire4_status` - "normal", "warning", "critical"

**Alerts**:
- `temp_alert` - High temperature alert message
- `fuel_alert` - Low fuel alert message
- `emergency` - "NORMAL" or "TRIGGERED"

## 🎨 Design Features

### Color Scheme
- **Primary**: Cyan (#06b6d4)
- **Secondary**: Blue (#3b82f6)
- **Success**: Green (#10b981)
- **Warning**: Yellow (#eab308)
- **Danger**: Red (#ef4444)
- **Background**: Dark slate (#0f172a to #1e293b)

### Responsive Design
- Mobile-first approach
- Responsive grid layouts
- Breakpoints for tablet and desktop
- Touch-friendly interface elements

### Animations
- Smooth transitions
- Pulsing alerts for critical status
- Fade-in effects on load
- Hover effects on interactive elements

## 🚨 Alert Status Indicators

**Normal** (Green):
- Temperature: ≤ 5°C
- Humidity: ≤ 80%
- Tire Pressure: Within normal range

**Warning** (Yellow):
- Temperature: 5-8°C
- Humidity: 80-90%
- Tire Pressure: Slightly high/low

**Critical** (Red):
- Temperature: > 8°C
- Humidity: > 90%
- Tire Pressure: Dangerously high/low
- Emergency: TRIGGERED

## 🔄 Component Communication Flow

```
WebSocket Stream
    ↓
App.jsx (State Management)
    ↓
    ├─→ Header (Connection Status)
    ├─→ MetricCards (KPIs)
    ├─→ Gauges (Temperature/Humidity)
    ├─→ TireCards (TPMS Data)
    ├─→ AlertsPanel (Active Alerts)
    ├─→ GPSCard (Location)
    ├─→ VehicleStatusCard (Engine Status)
    ├─→ TemperatureChart (Trends)
    └─→ ForecastChart (Predictions)
```

## ⚙️ Configuration

### Change WebSocket Server Address

Edit `src/App.jsx`:
```javascript
const ws = new WebSocket("ws://YOUR_SERVER:PORT/ws/coldchain");
```

### Customize Thresholds

Edit component files to adjust alert thresholds:
- `TemperatureChart.jsx` - Temperature warning/critical levels
- `GaugeChart.jsx` - Gauge warning/critical percentages
- `TireCard.jsx` - Tire pressure status logic

## 🐛 Troubleshooting

### Dependencies Installation Issues
If you encounter peer dependency errors, use:
```bash
npm install --legacy-peer-deps --no-save
```

### WebSocket Connection Failed
1. Ensure Node-RED server is running at the specified address
2. Check WebSocket URL in `App.jsx`
3. Verify MQTT broker is publishing data
4. Check browser console for connection errors

### Build Issues
1. Clear node_modules and reinstall:
   ```bash
   rm -r node_modules package-lock.json
   npm install --legacy-peer-deps
   ```
2. Ensure Tailwind CSS is properly configured
3. Check that all imports are correct

## 📱 Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🔒 Production Considerations

1. **SSL/TLS**: Use `wss://` for secure WebSocket connections
2. **Authentication**: Add token-based authentication to WebSocket
3. **Rate Limiting**: Implement rate limiting on backend
4. **Error Logging**: Set up error tracking (Sentry, etc.)
5. **Performance**: Monitor bundle size and optimize as needed
6. **Caching**: Implement service workers for offline capability

## 📈 Future Enhancements

- [ ] Live map integration with Leaflet/Mapbox
- [ ] Historical data analytics and reporting
- [ ] Machine learning predictions for spoilage
- [ ] Multi-shipment dashboard view
- [ ] Custom alert thresholds per shipment
- [ ] Export reports (PDF/CSV)
- [ ] Real-time notifications (push/email)
- [ ] Integration with logistics APIs

## 📝 Notes

- The dashboard requires an active WebSocket connection to Node-RED
- Temperature threshold for cold chain violation: > 8°C
- All timestamps are in local time
- GPS uses default coordinates if signal is unavailable
- TPMS data uses single BMP180 sensor replicated for all 4 tires

## 🤝 Contributing

For feature requests or bug reports, please create an issue or contact the development team.

## 📄 License

This project is part of the Smart Cold Chain Integrity Tracker system.
