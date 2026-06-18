# Dashboard Layout & Visual Guide

## Desktop View (3-Column Layout)

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                    COLD CHAIN INTEGRITY TRACKER                   CONNECTED │
│                Fleet-Wide Real-Time Monitoring System            SYSTEM OK   │
└─────────────────────────────────────────────────────────────────────────────┘

┌────────────────┬────────────────┬────────────────┬────────────────┐
│ Active         │ On Time        │ High Risk      │ Spoilage       │
│ Shipments      │                │ (Temp/Humid)   │ Critical       │
│ 1,438          │ 1,321          │ 12             │ 5              │
└────────────────┴────────────────┴────────────────┴────────────────┘

┌──────────────────┬──────────────────┬──────────────────┐
│                  │                  │                  │
│    ALERTS        │   TEMPERATURE    │    VEHICLE       │
│    ────────      │   & HUMIDITY     │    STATUS        │
│                  │   ──────────     │    ──────────    │
│ ⚠ Active Alerts  │                  │                  │
│ • Temperature    │  Temp Gauge      │ 🏃 RUNNING       │
│   (if any)       │  (Circular)      │    Engine        │
│ • Fuel           │                  │                  │
│   (if any)       │  Humidity Gauge  │ FUEL DETAILS     │
│ • Emergency      │  (Circular)      │ ──────────────   │
│   (if any)       │                  │ Level: 45%       │
│                  │                  │ Range: 250 km    │
│ GPS LOCATION     │                  │                  │
│ ────────────     │                  │                  │
│ Lat: 12.73°     │                  │                  │
│ Lon: 77.70°     │                  │                  │
│ [View on Map]   │                  │                  │
│                  │                  │                  │
└──────────────────┴──────────────────┴──────────────────┘

TPMS - TIRE PRESSURE MONITORING
┌──────────────┬──────────────┬──────────────┬──────────────┐
│ TIRE 1       │ TIRE 2       │ TIRE 3       │ TIRE 4       │
├──────────────┼──────────────┼──────────────┼──────────────┤
│ Pressure:    │ Pressure:    │ Pressure:    │ Pressure:    │
│ 210 kPa      │ 210 kPa      │ 210 kPa      │ 210 kPa      │
│              │              │              │              │
│ Temp: 32°C   │ Temp: 32°C   │ Temp: 32°C   │ Temp: 32°C   │
│              │              │              │              │
│ ✓ NORMAL     │ ✓ NORMAL     │ ✓ NORMAL     │ ✓ NORMAL     │
└──────────────┴──────────────┴──────────────┴──────────────┘

CHARTS SECTION
┌──────────────────────────┬──────────────────────────┐
│ TEMPERATURE TREND        │ SPOILAGE RISK FORECAST   │
│ ────────────────────     │ ──────────────────────   │
│                          │                          │
│ Line Chart               │ Bar Chart                │
│ (20-point history)       │ (8-hour forecast)        │
│                          │                          │
│ 35°C ┐                   │ 100% ┐                   │
│      │╱╲                 │      │ ▓▓ ▓▓             │
│ 25°C │  ╲                │  50% │ ▓▓ ▓▓ ▓▓ ▓▓       │
│      │   ╲╱──            │      │                   │
│ 15°C │                   │  0%  └─────────────────  │
│      └──────────────     │      0h  3h  6h 9h...   │
│      0m  10m  20m...     │                          │
└──────────────────────────┴──────────────────────────┘
```

---

## Tablet View (2-Column Layout)

```
┌────────────────────────────────────────────────┐
│   COLD CHAIN INTEGRITY TRACKER     CONNECTED   │
└────────────────────────────────────────────────┘

┌──────────────┬──────────────┬──────────────┐
│ Active: 1438 │ On Time: 1321│ High Risk: 12│
└──────────────┴──────────────┴──────────────┘

┌─────────────────────┬─────────────────────┐
│      ALERTS         │   TEMPERATURE       │
│                     │      GAUGE          │
│  ⚠ Active Alerts    │                     │
│                     │   Temperature       │
│  GPS LOCATION       │   Humidity          │
│  Lat: 12.73°       │                     │
│  Lon: 77.70°       │                     │
└─────────────────────┴─────────────────────┘

┌─────────────────────┬─────────────────────┐
│   VEHICLE STATUS    │   FUEL DETAILS      │
│                     │                     │
│  🏃 RUNNING         │  Level: 45%        │
│                     │  Range: 250 km      │
└─────────────────────┴─────────────────────┘

TPMS - TIRE PRESSURE
┌─────────────┬─────────────┐
│  TIRE 1     │  TIRE 2     │
├─────────────┼─────────────┤
│ P: 210 kPa  │ P: 210 kPa  │
│ T: 32°C     │ T: 32°C     │
│ ✓ NORMAL    │ ✓ NORMAL    │
└─────────────┴─────────────┘
┌─────────────┬─────────────┐
│  TIRE 3     │  TIRE 4     │
├─────────────┼─────────────┤
│ P: 210 kPa  │ P: 210 kPa  │
│ T: 32°C     │ T: 32°C     │
│ ✓ NORMAL    │ ✓ NORMAL    │
└─────────────┴─────────────┘

┌────────────────────────────────┐
│  TEMPERATURE TREND             │
│  Line Chart                    │
└────────────────────────────────┘

┌────────────────────────────────┐
│  SPOILAGE RISK FORECAST        │
│  Bar Chart                     │
└────────────────────────────────┘
```

---

## Mobile View (Single Column)

```
┌──────────────────────────┐
│ COLD CHAIN TRACKER       │
│ CONNECTED                │
└──────────────────────────┘

┌──────────────┐
│ Active: 1438 │
└──────────────┘

┌──────────────┐
│ On Time: 1321│
└──────────────┘

┌──────────────┐
│High Risk: 12 │
└──────────────┘

┌──────────────┐
│Spoilage: 5   │
└──────────────┘

┌──────────────┐
│   ALERTS     │
│              │
│⚠ Temp Alert │
└──────────────┘

┌──────────────┐
│ GPS LOCATION │
│              │
│ Lat: 12.73°  │
│ Lon: 77.70°  │
│[View on Map] │
└──────────────┘

┌──────────────┐
│  TEMPERATURE │
│    GAUGE     │
│              │
│    28°C      │
└──────────────┘

┌──────────────┐
│   HUMIDITY   │
│    GAUGE     │
│              │
│    65%       │
└──────────────┘

┌──────────────┐
│ VEHICLE STAT.│
│              │
│🏃 RUNNING    │
│              │
│Fuel: 45%     │
│Range: 250 km │
└──────────────┘

┌──────────────┐
│ TIRE 1       │
│              │
│P: 210 kPa    │
│T: 32°C       │
│✓ NORMAL      │
└──────────────┘

[Tire 2, 3, 4 similarly]

┌──────────────┐
│ TEMP TREND   │
│              │
│ Line Chart   │
└──────────────┘

┌──────────────┐
│ FORECAST     │
│              │
│ Bar Chart    │
└──────────────┘
```

---

## Component Color Codes

### Status Indicators

**Green (#10b981) - NORMAL**
```
✓ All systems operating within normal parameters
• Temperature: ≤ 5°C
• Humidity: ≤ 80%
• Tire Pressure: Within range
• Emergency: Normal
```

**Yellow (#eab308) - WARNING**
```
⚠ Attention required - Parameters approaching limits
• Temperature: 5-8°C
• Humidity: 80-90%
• Tire Pressure: Slightly abnormal
• Low fuel: < 50%
```

**Red (#ef4444) - CRITICAL**
```
✗ Immediate action required - Parameters out of range
• Temperature: > 8°C (spoilage risk!)
• Humidity: > 90%
• Tire Pressure: Dangerously abnormal
• Emergency: TRIGGERED
• Low fuel: < 20%
```

---

## Interactive Elements

### Clickable Areas
- **"View on Map" Button**: Opens Google Maps with GPS coordinates
- **Header Status**: Shows connection details on hover
- **Gauge Charts**: Interactive tooltips on hover
- **Alert Cards**: Pulsing animation indicates criticality

### Real-time Updates
- Temperature values update as they arrive
- Chart animates with new data points
- Gauge fills update smoothly
- Alert colors change based on severity
- Connection indicator shows live status

---

## Data Flow Visualization

```
ESP32 Hardware
├── DHT11 (Temp/Humidity)
├── BMP180 (Pressure - replicated for 4 tires)
├── HC-SR04 (Fuel Level)
├── GPS Module (Location)
├── Engine Switch (Vehicle Status)
└── SOS Button (Emergency)
         ↓
    MQTT Topics
┌─────────┬──────────┬──────────┬──────────┬──────────┐
│ Storage │ Vehicle  │ GPS      │ TPMS     │ Alerts   │
├─────────┼──────────┼──────────┼──────────┼──────────┤
│ Temp    │ Status   │ Location │ Pressure │ Temp     │
│ Humidity│ Fuel %   │          │ Temp     │ Fuel     │
│         │ Distance │          │ Status   │Emergency │
└─────────┴──────────┴──────────┴──────────┴──────────┘
         ↓
    HiveMQ Broker
         ↓
    Node-RED Backend
         ↓
    WebSocket Server
         ↓
    Dashboard
┌──────────────────────────────────────────┐
│ Header | Metrics | Alerts | Gauges       │
│ GPS | Vehicle | Fuel | TPMS | Charts     │
└──────────────────────────────────────────┘
```

---

## Key UI Patterns

### Card Component
```
┌────────────────────────────┐
│ Title                    ◆ │
├────────────────────────────┤
│                            │
│    Large Value           │
│    Unit                  │
│                            │
└────────────────────────────┘
```

### Gauge Component
```
        Top
    ╱─────────╲
   ╱           ╲
  │  Percentage │
  │      Value  │
   ╲           ╱
    ╲─────────╱
     Status
```

### Tire Card Component
```
┌──────────────┐
│ TIRE 1    ✓  │
├──────────────┤
│ Pressure:210 │
│ Temp:32°C    │
│ ✓ NORMAL     │
└──────────────┘
```

### Alert Card Component
```
┌────────────────────────────┐
│ ⚠  Temperature Alert      │
├────────────────────────────┤
│                            │
│ Temp exceeds 8°C         │
│ High spoilage risk!       │
│                            │
└────────────────────────────┘
(Pulsing background)
```

---

## Animation Examples

### Pulse Animation (Critical State)
```
Frame 1: Opacity 1.0 (Visible)
Frame 2: Opacity 0.7 (Dim)
Frame 3: Opacity 1.0 (Visible)
Duration: 2 seconds, infinite loop
```

### Smooth Transition
```
From: Background #slate-800
To: Background #slate-700 (on hover)
Duration: 300ms
Easing: ease-in-out
```

### Chart Line Animation
```
Creates smooth line drawing effect
Points plot from left to right
Duration: 1000ms
Repeated on data update
```

---

## Responsive Breakpoints

### Mobile (< 768px)
- Single column layout
- Stack all sections vertically
- Larger touch targets
- Simplified charts

### Tablet (768px - 1024px)
- Two-column layout
- Grid gauges 2x2
- Medium text size
- Balanced spacing

### Desktop (> 1024px)
- Three-column layout
- Optimized spacing
- Full-featured charts
- Professional appearance

---

## Accessibility Features

- High contrast color scheme
- Clear icon + text combinations
- Semantic HTML structure
- Keyboard navigation support
- Screen reader friendly
- ARIA labels where applicable
- Focus visible states

---

## Performance Metrics Displayed

- **Connection Status**: Live indicator
- **System Status**: Health check
- **Data Freshness**: Real-time updates
- **Alert Count**: Active alerts badge
- **Chart History**: 20-point rolling window
- **Forecast Horizon**: 8-hour projection

---

**Visual Design**: Modern Industrial IoT
**User Experience**: Professional Monitoring Dashboard
**Responsive**: Fully adaptive to all screen sizes
**Accessibility**: WCAG compliant
**Performance**: Real-time updates with minimal latency
