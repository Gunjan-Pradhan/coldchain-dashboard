# Quick Start Guide

## 🚀 Get Started in 5 Minutes

### 1. Install & Run
```bash
cd cold_chain
npm install --legacy-peer-deps
npm run dev
```

Open `http://localhost:5173` in your browser.

### 2. Connect to WebSocket
The dashboard automatically connects to `ws://127.0.0.1:1880/ws/coldchain`

Make sure your Node-RED backend is running and publishing data on MQTT topics.

### 3. Verify Connection
Look at the top-right corner of the dashboard:
- 🟢 **Green + Connected**: WebSocket is active
- 🔴 **Red + Disconnected**: WebSocket connection failed

Check browser console (F12) for connection details.

---

## 📊 Sample Data for Testing

### Send Test Messages via MQTT

**Using Node-RED or any MQTT client:**

Temperature:
```json
{
  "topic": "coldchain/storage/temperature",
  "payload": "28.5"
}
```

Humidity:
```json
{
  "topic": "coldchain/storage/humidity",
  "payload": "65"
}
```

Vehicle Status:
```json
{
  "topic": "coldchain/vehicle/status",
  "payload": "RUNNING"
}
```

Fuel Status:
```json
{
  "topic": "coldchain/fuel/status",
  "payload": "45"
}
```

Fuel Distance:
```json
{
  "topic": "coldchain/fuel/distance",
  "payload": "250"
}
```

GPS Latitude:
```json
{
  "topic": "coldchain/gps/latitude",
  "payload": "12.731590"
}
```

GPS Longitude:
```json
{
  "topic": "coldchain/gps/longitude",
  "payload": "77.708040"
}
```

Tire 1 Pressure:
```json
{
  "topic": "coldchain/tire1/pressure",
  "payload": "210"
}
```

Tire 1 Temperature:
```json
{
  "topic": "coldchain/tire1/temp",
  "payload": "32"
}
```

Temperature Alert (critical):
```json
{
  "topic": "coldchain/alerts/temperature",
  "payload": "Temperature exceeds 8°C - High spoilage risk!"
}
```

Emergency:
```json
{
  "topic": "coldchain/emergency",
  "payload": "TRIGGERED"
}
```

---

## 🎨 Dashboard Sections Overview

### 1. Header
- Project title and status
- Connection indicator
- System health status

### 2. Top Metrics
- Active Shipments: 1,438
- On Time: 1,321
- High Risk: 12
- Spoilage Critical: 5

### 3. Main Dashboard (3-Column Layout)

**Left Column:**
- Active Alerts Panel
- GPS Location Card

**Middle Column:**
- Temperature Gauge
- Humidity Gauge

**Right Column:**
- Vehicle Status
- Fuel Details

### 4. TPMS Section
- 4 Tire Cards (Tire 1-4)
- Each shows: Pressure, Temperature, Status

### 5. Charts
- Temperature Trend (Line Chart)
- Spoilage Risk Forecast (Bar Chart)

---

## 🔧 Customization Tips

### Change WebSocket Server

**File**: `src/App.jsx` (Line ~20)

```javascript
const ws = new WebSocket("ws://YOUR_IP:PORT/ws/coldchain");
```

### Adjust Temperature Alert Threshold

**File**: `src/App.jsx` (Search for `getTemperatureStatus`)

```javascript
const getTemperatureStatus = () => {
  const temp = parseFloat(data.temperature);
  if (isNaN(temp)) return "normal";
  if (temp > 8) return "critical";      // Change this value
  if (temp > 5) return "warning";       // Change this value
  return "normal";
};
```

### Modify Dashboard Layout

**File**: `src/App.jsx`

Change grid columns:
```jsx
<div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
  {/* Change lg:grid-cols-3 to lg:grid-cols-4, lg:grid-cols-2, etc. */}
</div>
```

### Change Color Scheme

**File**: `tailwind.config.js`

```javascript
colors: {
  cyan: {
    400: "#06b6d4",  // Change to your color
    500: "#06b6d4",
  },
}
```

### Add New Component

1. Create `src/components/NewComponent.jsx`
2. Add export to `src/components/index.js`
3. Import in `App.jsx`
4. Render in appropriate grid section

---

## 🐛 Common Issues & Solutions

### WebSocket Connection Failed

**Problem**: Dashboard shows "Disconnected"

**Solutions**:
1. Check if Node-RED is running
2. Verify WebSocket URL is correct
3. Check browser console for error details
4. Ensure firewall allows WebSocket

### No Data Showing

**Problem**: All metrics show "--"

**Solutions**:
1. Check if MQTT broker is publishing data
2. Verify topic names match exactly
3. Monitor WebSocket messages in browser DevTools
4. Check Network tab for WebSocket frames

### Build Errors

**Problem**: `npm run build` fails

**Solutions**:
1. Clear cache: `npm cache clean --force`
2. Reinstall: `rm -rf node_modules && npm install --legacy-peer-deps`
3. Check Node.js version: `node -v` (need 16+)

### Styling Issues

**Problem**: Tailwind classes not applying

**Solutions**:
1. Save file to trigger rebuild
2. Clear browser cache (Ctrl+Shift+Delete)
3. Check tailwind.config.js content paths
4. Verify class names are correct

---

## 📈 Performance Tips

### Optimize Bundle Size
```bash
npm run build
# Check dist folder size
```

### Enable Production Mode
```bash
npm run build    # Production build
npm run preview  # View production build locally
```

### Monitor Network
- Open DevTools (F12)
- Network tab → WebSocket
- Monitor message frequency
- Check payload sizes

---

## 🔒 Security Checklist

- [ ] Change default WebSocket server address in production
- [ ] Use `wss://` (secure WebSocket) for HTTPS
- [ ] Implement authentication tokens
- [ ] Validate all incoming data
- [ ] Use CORS headers appropriately
- [ ] Implement rate limiting
- [ ] Add error logging and monitoring

---

## 📱 Mobile Responsive

The dashboard is fully responsive:
- **Mobile**: Single column, stacked layout
- **Tablet**: 2-column grid
- **Desktop**: 3-column optimized layout

Test on mobile: F12 → Device Toolbar

---

## 🚢 Production Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Deploy to Netlify
```bash
npm run build
# Drag dist folder to Netlify
```

### Self-hosted (Apache/Nginx)
```bash
npm run build
# Copy dist folder to web server
```

### Environment Variables
Create `.env` file:
```
VITE_WEBSOCKET_URL=wss://your-domain.com/ws/coldchain
VITE_API_BASE_URL=https://your-domain.com/api
```

Use in code:
```javascript
const wsUrl = import.meta.env.VITE_WEBSOCKET_URL;
```

---

## 🎓 Learning Resources

### React
- [React Docs](https://react.dev)
- [Hooks Guide](https://react.dev/reference/react/hooks)

### Tailwind CSS
- [Tailwind Documentation](https://tailwindcss.com/docs)
- [Component Examples](https://tailwindui.com)

### WebSocket
- [MDN WebSocket Guide](https://developer.mozilla.org/en-US/docs/Web/API/WebSocket)
- [Socket.io Tutorial](https://socket.io/docs/)

### Recharts
- [Recharts Documentation](https://recharts.org)
- [Chart Examples](https://recharts.org/examples)

---

## 💡 Pro Tips

1. **Use Browser DevTools**: F12 → Console tab to debug WebSocket messages
2. **Hot Module Replacement**: Changes auto-reload in dev mode
3. **Component Reusability**: Use MetricCard for any simple metrics
4. **Responsive Testing**: Test on multiple devices with DevTools
5. **Performance**: Use React DevTools Profiler to identify bottlenecks

---

## 📞 Need Help?

1. Check browser console for errors (F12)
2. Review COMPONENTS.md for component details
3. Check SETUP_GUIDE.md for detailed documentation
4. Verify WebSocket messages in Network tab
5. Ensure data format matches expected structure

---

## ✅ Verification Checklist

Before going live:
- [ ] WebSocket connects successfully
- [ ] Data updates in real-time
- [ ] All alerts display correctly
- [ ] Mobile responsive
- [ ] No console errors
- [ ] Build completes without warnings
- [ ] Dashboard looks like the reference image
- [ ] All 9 components render

---

**Last Updated**: May 7, 2026
**Version**: 1.0.0
