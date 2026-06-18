import { useEffect, useState, useRef, useCallback } from "react";
import {
  LayoutDashboard, Map, FileText, Gauge, Fuel as FuelIcon,
  BarChart3, AlertTriangle, AlertCircle, Settings, Bell, Activity
} from "lucide-react";

// ═══════════════════════════════════════════════════════════════════════════════
// ─── CIRCULAR GAUGE ───────────────────────────────────────────────────────────
// ═══════════════════════════════════════════════════════════════════════════════
function CircularGauge({ value, max, unit, color = "#00e5ff", size = 130 }) {
  const radius = 52, cx = size / 2, cy = size / 2;
  const startAngle = -220, endAngle = 40, totalAngle = endAngle - startAngle;
  const pct = Math.min(Math.max(value / max, 0), 1);
  const angle = startAngle + totalAngle * pct;
  const toRad = (deg) => (deg * Math.PI) / 180;
  const arcPath = (start, end, r) => {
    const s = { x: cx + r * Math.cos(toRad(start)), y: cy + r * Math.sin(toRad(start)) };
    const e = { x: cx + r * Math.cos(toRad(end)), y: cy + r * Math.sin(toRad(end)) };
    return `M ${s.x} ${s.y} A ${r} ${r} 0 ${end - start > 180 ? 1 : 0} 1 ${e.x} ${e.y}`;
  };
  const needleX = cx + 38 * Math.cos(toRad(angle));
  const needleY = cy + 38 * Math.sin(toRad(angle));
  const id = useRef(`g${Math.random().toString(36).substr(2, 6)}`).current;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <defs>
        <filter id={id}>
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      <path d={arcPath(startAngle, endAngle, radius)} fill="none" stroke="#1e3a4a" strokeWidth="10" strokeLinecap="round" />
      <path d={arcPath(startAngle, startAngle + totalAngle * pct, radius)} fill="none" stroke={color} strokeWidth="10" strokeLinecap="round" filter={`url(#${id})`} style={{ transition: "all 0.6s ease" }} />
      {[...Array(9)].map((_, i) => {
        const a = startAngle + (totalAngle / 8) * i;
        return <line key={i} x1={cx + 38 * Math.cos(toRad(a))} y1={cy + 38 * Math.sin(toRad(a))} x2={cx + 44 * Math.cos(toRad(a))} y2={cy + 44 * Math.sin(toRad(a))} stroke="#2a5a6a" strokeWidth={i % 4 === 0 ? 2 : 1} />;
      })}
      <line x1={cx} y1={cy} x2={needleX} y2={needleY} stroke={color} strokeWidth="2" strokeLinecap="round" filter={`url(#${id})`} style={{ transition: "all 0.6s ease" }} />
      <circle cx={cx} cy={cy} r="5" fill={color} />
      <text x={cx} y={cy + 18} textAnchor="middle" fill={color} fontSize="20" fontWeight="bold" fontFamily="'Courier New', monospace">{typeof value === "number" ? value.toFixed(1) : value}</text>
      <text x={cx} y={cy + 30} textAnchor="middle" fill="#7ecfdf" fontSize="9" fontFamily="monospace">{unit}</text>
    </svg>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// ─── MINI LINE CHART ──────────────────────────────────────────────────────────
// ═══════════════════════════════════════════════════════════════════════════════
function MiniLineChart({ data, color = "#00e5ff", height = 40, width = 130 }) {
  if (!data || data.length < 2) return (
    <svg width={width} height={height}><line x1="0" y1={height / 2} x2={width} y2={height / 2} stroke="#1e3a4a" strokeWidth="1" strokeDasharray="4" /></svg>
  );
  const vals = data.map((d) => d.value ?? 0);
  const minV = Math.min(...vals), maxV = Math.max(...vals) || 1;
  const pts = data.map((d, i) => {
    const x = (i / (data.length - 1)) * width;
    const y = height - (((d.value ?? 0) - minV) / (maxV - minV || 1)) * (height - 8) - 4;
    return `${x},${y}`;
  });
  const gradId = `cf${color.replace(/[^a-z0-9]/gi, "")}`;
  return (
    <svg width={width} height={height}>
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.3" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points={`0,${height} ${pts.join(" ")} ${width},${height}`} fill={`url(#${gradId})`} />
      <polyline points={pts.join(" ")} fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// ─── FUEL GAUGE ───────────────────────────────────────────────────────────────
// ═══════════════════════════════════════════════════════════════════════════════
function FuelGauge({ value = 75 }) {
  const pct = Math.min(Math.max(value, 0), 100);
  const cx = 70, cy = 70, r = 45;
  const startAngle = -220, totalAngle = 260;
  const toRad = (deg) => (deg * Math.PI) / 180;
  const arcPath = (start, end, radius) => {
    const s = { x: cx + radius * Math.cos(toRad(start)), y: cy + radius * Math.sin(toRad(start)) };
    const e = { x: cx + radius * Math.cos(toRad(end)), y: cy + radius * Math.sin(toRad(end)) };
    return `M ${s.x} ${s.y} A ${radius} ${radius} 0 ${end - start > 180 ? 1 : 0} 1 ${e.x} ${e.y}`;
  };
  const fuelAngle = startAngle + totalAngle * (pct / 100);
  const color = pct < 20 ? "#ff4444" : pct < 40 ? "#ffaa00" : "#00e5ff";
  return (
    <svg width="140" height="140" viewBox="0 0 140 140">
      <path d={arcPath(startAngle, startAngle + totalAngle, r)} fill="none" stroke="#1e3a4a" strokeWidth="12" strokeLinecap="round" />
      <path d={arcPath(startAngle, fuelAngle, r)} fill="none" stroke={color} strokeWidth="12" strokeLinecap="round" style={{ transition: "all 0.6s ease" }} />
      <text x={cx} y={cy - 4} textAnchor="middle" fill={color} fontSize="10" fontFamily="monospace" fontWeight="bold">FUEL LEVEL:</text>
      <text x={cx} y={cy + 14} textAnchor="middle" fill={color} fontSize="20" fontFamily="'Courier New', monospace" fontWeight="bold">{pct}%</text>
    </svg>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// ─── TIRE CARD ────────────────────────────────────────────────────────────────
// ═══════════════════════════════════════════════════════════════════════════════
function TireCard({ tireNumber, pressure, temperature, status }) {
  const p = pressure !== undefined && pressure !== null ? parseFloat(pressure) : null;
  const t = temperature !== undefined && temperature !== null ? parseFloat(temperature) : null;
  const pressureDisplay = p !== null ? p.toFixed(2) : "--";
  const temperatureDisplay = t !== null ? t.toFixed(2) : "--";
  const s = (status || "Normal").toString().toLowerCase();
  const isNormal = s.includes("normal"), isHigh = s.includes("high");
  const borderColor = isNormal ? "rgba(0,229,255,0.4)" : isHigh ? "rgba(239,68,68,0.6)" : "rgba(245,158,11,0.6)";
  const statusColor = isNormal ? "#00e5ff" : isHigh ? "#ef4444" : "#f59e0b";
  const statusLabel = isNormal ? "NORMAL" : isHigh ? "HIGH" : "LOW";
  return (
    <div style={{ borderRadius: "10px", border: `1px solid ${borderColor}`, background: "rgba(8,20,35,0.8)", padding: "12px", transition: "transform 0.2s, box-shadow 0.2s" }}
      onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 4px 20px rgba(0,229,255,0.15)"; }}
      onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = ""; }}>
      <p style={{ fontSize: "11px", fontWeight: "700", color: "#00e5ff", marginBottom: "10px", letterSpacing: "0.08em", fontFamily: "monospace" }}>TIRE {tireNumber}</p>
      {[["Pressure:", `${pressureDisplay} PSI`], ["Temperature:", `${temperatureDisplay}°C`]].map(([k, v]) => (
        <div key={k} style={{ display: "flex", justifyContent: "space-between", marginBottom: "5px" }}>
          <span style={{ fontSize: "10px", color: "#64748b", textTransform: "uppercase", letterSpacing: "0.05em" }}>{k}</span>
          <span style={{ fontSize: "10px", color: "#fff", fontWeight: "700" }}>{v}</span>
        </div>
      ))}
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <span style={{ fontSize: "10px", color: "#64748b", textTransform: "uppercase", letterSpacing: "0.05em" }}>Condition:</span>
        <span style={{ fontSize: "10px", color: statusColor, fontWeight: "700" }}>{statusLabel}</span>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// ─── MAP COMPONENT ────────────────────────────────────────────────────────────
// ═══════════════════════════════════════════════════════════════════════════════
function MapComponent({ latitude, longitude, petrolPumps = [], fuelAlertActive = false, fuelLow = false }) {
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markerRef = useRef(null);
  const petrolPumpMarkersRef = useRef({});
  const lat = parseFloat(latitude) || 13.012381;
  const lng = parseFloat(longitude) || 77.704024;
  
  useEffect(() => {
    if (!document.getElementById("leaflet-css")) {
      const link = document.createElement("link");
      link.id = "leaflet-css"; link.rel = "stylesheet";
      link.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
      document.head.appendChild(link);
    }
    if (!document.getElementById("blink-style")) {
      const style = document.createElement("style");
      style.id = "blink-style";
      style.innerHTML = `
        @keyframes blink { 0%, 50%, 100% { opacity: 1; } 25%, 75% { opacity: 0.3; } }
        @keyframes pump-pulse { 0% { transform: scale(1); } 50% { transform: scale(1.15); } 100% { transform: scale(1); } }
        .pump-blink { animation: blink 0.6s ease-in-out infinite !important; }
        .pump-pulse { animation: pump-pulse 0.8s ease-in-out infinite !important; }
      `;
      document.head.appendChild(style);
    }
    const initMap = () => {
      const L = window.L;
      if (!L || !mapRef.current || mapInstanceRef.current) return;
      const map = L.map(mapRef.current, { zoomControl: true, attributionControl: true }).setView([lat, lng], 14);
      mapInstanceRef.current = map;
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", { attribution: "© OpenStreetMap", maxZoom: 18 }).addTo(map);
      const truckIcon = L.divIcon({
        html: `<div style="width:38px;height:38px;background:rgba(0,229,255,0.15);border:2px solid #00e5ff;border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:0 0 16px #00e5ff88;">
          <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="#00e5ff">
            <path d="M20 8h-3V4H3c-1.1 0-2 .9-2 2v11h2c0 1.66 1.34 3 3 3s3-1.34 3-3h6c0 1.66 1.34 3 3 3s3-1.34 3-3h2v-5l-3-4zM6 18.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm13.5-9l1.96 2.5H17V9.5h2.5zm-1.5 9c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z"/>
          </svg></div>`,
        className: "", iconSize: [38, 38], iconAnchor: [19, 19],
      });
      markerRef.current = L.marker([lat, lng], { icon: truckIcon }).addTo(map);
    };
    if (window.L) { initMap(); return; }
    if (!document.getElementById("leaflet-js")) {
      const script = document.createElement("script");
      script.id = "leaflet-js"; script.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
      script.onload = initMap; document.head.appendChild(script);
    } else { const check = setInterval(() => { if (window.L) { clearInterval(check); initMap(); } }, 100); }
  }, []);
  
  useEffect(() => {
    if (mapInstanceRef.current && markerRef.current) {
      mapInstanceRef.current.setView([lat, lng], 14);
      markerRef.current.setLatLng([lat, lng]);
    }
  }, [lat, lng]);

  // Update petrol pump markers with emoji and blinking
  useEffect(() => {
    if (!mapInstanceRef.current) return;
    const L = window.L;
    if (!L) return;

    // Remove old markers
    Object.values(petrolPumpMarkersRef.current).forEach((marker) => mapInstanceRef.current.removeLayer(marker));
    petrolPumpMarkersRef.current = {};

    // Add new markers
    if (petrolPumps && petrolPumps.length > 0) {
      petrolPumps.forEach((pump, idx) => {
        const pLat = parseFloat(pump.latitude);
        const pLng = parseFloat(pump.longitude);

        if (!isNaN(pLat) && !isNaN(pLng)) {
          const shouldBlink = fuelAlertActive || fuelLow;
          const pumpColor = fuelAlertActive ? "#ff4444" : fuelLow ? "#ffc107" : "#34d399";
          const pumpIcon = L.divIcon({
            html: `<div class="${shouldBlink ? "pump-blink pump-pulse" : ""}" style="width:44px;height:44px;background:${fuelAlertActive ? "rgba(255,68,68,0.15)" : fuelLow ? "rgba(255,193,7,0.15)" : "rgba(52,211,153,0.15)"};border:2px solid ${pumpColor};border-radius:6px;display:flex;align-items:center;justify-content:center;box-shadow:0 0 ${shouldBlink ? "18px" : "10px"} ${fuelAlertActive ? "#ff444488" : fuelLow ? "#ffc10788" : "#34d39966"};transform-origin:center;">
              <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="${pumpColor}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M17 3a2.83 2.83 0 1 1 4 4L7.5 20.5a4 4 0 0 1-1.697.786l-2.383.565a1 1 0 0 1-1.196-1.196l.565-2.383A4 4 0 0 1 3.5 16.5L17 3z"/>
              </svg></div>`,
            className: "", iconSize: [44, 44], iconAnchor: [22, 22],
          });

          const marker = L.marker([pLat, pLng], { icon: pumpIcon })
            .addTo(mapInstanceRef.current)
            .bindPopup(`<div style="font-family:monospace;font-size:11px;color:#00e5ff;background:rgba(8,20,35,0.95);padding:8px;border-radius:4px;border:1px solid #00e5ff44;">
              <div style="font-weight:bold;margin-bottom:6px;color:#ffc107;">⛽ ${pump.name}</div>
              <div style="color:#34d399;margin:2px 0;">Lat: ${pLat.toFixed(6)}</div>
              <div style="color:#34d399;margin:2px 0;">Lng: ${pLng.toFixed(6)}</div>
              ${shouldBlink ? `<div style="margin-top:6px;color:#ff4444;font-weight:bold;">🚨 ${fuelLow ? "LOW FUEL" : "ALERT ACTIVE"}</div>` : "<div style='margin-top:6px;color:#34d399;'>✓ Available</div>"}
            </div>`);

          petrolPumpMarkersRef.current[`pump-${idx}`] = marker;
        }
      });
    }
  }, [petrolPumps, fuelAlertActive, fuelLow]);

  return <div ref={mapRef} style={{ width: "100%", height: "100%" }} />;
}

// ═══════════════════════════════════════════════════════════════════════════════
// ─── SIDEBAR ITEM ─────────────────────────────────────────────────────────────
// ═══════════════════════════════════════════════════════════════════════════════
function SidebarItem({ icon: Icon, label, active = false, badge = null, onClick = null }) {
  return (
    <button 
      onClick={onClick}
      style={{ width: "100%", display: "flex", alignItems: "center", gap: "10px", padding: "9px 12px", borderRadius: "8px", border: active ? "1px solid rgba(0,229,255,0.35)" : "1px solid transparent", cursor: "pointer", background: active ? "rgba(0,229,255,0.12)" : "transparent", color: active ? "#00e5ff" : "#94a3b8", transition: "all 0.2s", fontFamily: "monospace" }}
      onMouseEnter={e => { if (!active) { e.currentTarget.style.background = "rgba(255,255,255,0.05)"; e.currentTarget.style.color = "#e2e8f0"; } }}
      onMouseLeave={e => { if (!active) { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "#94a3b8"; } }}>
      <Icon style={{ width: "15px", height: "15px", flexShrink: 0 }} />
      <span style={{ fontSize: "13px", fontWeight: "500", flex: 1, textAlign: "left" }}>{label}</span>
      {badge && <span style={{ fontSize: "10px", background: "#f97316", color: "#fff", padding: "2px 6px", borderRadius: "4px", fontWeight: "700" }}>{badge}</span>}
    </button>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// ─── ALERTS PANEL ─────────────────────────────────────────────────────────────
// ═══════════════════════════════════════════════════════════════════════════════
function AlertsPanel({ liveAlerts, temperature, humidity, fuelLow, isEmergency }) {
  const getSeverityColor = (sev) =>
    sev === "CRITICAL" ? "#ff3b3b" : sev === "WARNING" ? "#ffae00" : "#00ff88";

  const getAlertIcon = (type) =>
    type === "emergency" ? "🆘" : type === "temperature" ? "🌡️" : type === "fuel" ? "⛽" : type === "humidity" ? "💧" : "⚠️";

  // Always-visible status rows
  const staticRows = [
    {
      id: "temp",
      icon: "🌡️",
      label: `TEMP: ${temperature.toFixed(1)}°C (${temperature > 8 ? "CRITICAL" : temperature > 5 ? "WARNING" : "Normal"})`,
      sub: temperature > 8 ? "Exceeds safe limit >8°C" : "Within safe range <8°C",
      severity: temperature > 8 ? "CRITICAL" : temperature > 5 ? "WARNING" : "NORMAL",
      blink: temperature > 8,
      time: "09:15 AM",
    },
    {
      id: "fuel",
      icon: "⛽",
      label: `LOW FUEL: (${fuelLow ? "ACTIVE" : "OK"})`,
      sub: fuelLow ? "Fuel below 20% threshold" : "Fuel level normal",
      severity: fuelLow ? "WARNING" : "NORMAL",
      blink: false,
      time: "08:30 AM",
    },
    {
      id: "hum",
      icon: "💧",
      label: `HUMIDITY: ${humidity.toFixed(1)}% (${humidity > 90 ? "CRITICAL" : humidity > 80 ? "WARNING" : "Normal"})`,
      sub: humidity > 90 ? "Critically high humidity" : humidity > 80 ? "Elevated humidity" : "Humidity normal",
      severity: humidity > 90 ? "CRITICAL" : humidity > 80 ? "WARNING" : "NORMAL",
      blink: humidity > 90,
      time: "08:00 AM",
    },
    {
      id: "sos",
      icon: "🆘",
      label: `SOS TRIGGERED: (${isEmergency ? "ACTIVE" : "OK"})`,
      sub: isEmergency ? "Emergency services notified" : "No emergency detected",
      severity: isEmergency ? "CRITICAL" : "NORMAL",
      blink: isEmergency,
      time: "07:45 AM",
    },
  ];

  const criticalCount = staticRows.filter((r) => r.severity === "CRITICAL").length +
    liveAlerts.filter((a) => a.severity === "CRITICAL").length;
  const warningCount = staticRows.filter((r) => r.severity === "WARNING").length +
    liveAlerts.filter((a) => a.severity === "WARNING").length;
  const totalActive = criticalCount + warningCount;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
      {/* ── Badge row ── */}
      <div style={{ display: "flex", gap: "6px", marginBottom: "10px", flexWrap: "wrap" }}>
        {criticalCount > 0 && (
          <div style={{ background: "rgba(255,59,59,0.2)", border: "1px solid rgba(255,59,59,0.5)", borderRadius: "5px", padding: "3px 9px", fontSize: "10px", fontWeight: "700", color: "#ff3b3b", animation: "blink 1.2s ease-in-out infinite", fontFamily: "monospace" }}>
            {criticalCount} CRITICAL
          </div>
        )}
        {warningCount > 0 && (
          <div style={{ background: "rgba(255,174,0,0.15)", border: "1px solid rgba(255,174,0,0.4)", borderRadius: "5px", padding: "3px 9px", fontSize: "10px", fontWeight: "700", color: "#ffae00", fontFamily: "monospace" }}>
            {warningCount} WARNING
          </div>
        )}
        {totalActive === 0 && (
          <div style={{ background: "rgba(0,255,136,0.1)", border: "1px solid rgba(0,255,136,0.3)", borderRadius: "5px", padding: "3px 9px", fontSize: "10px", fontWeight: "700", color: "#00ff88", fontFamily: "monospace" }}>
            ✓ ALL NOMINAL
          </div>
        )}
      </div>

      {/* ── Static status rows ── */}
      <div style={{ display: "flex", flexDirection: "column", gap: "6px", marginBottom: "10px" }}>
        {staticRows.map((a) => {
          const sc = getSeverityColor(a.severity);
          return (
            <div key={a.id} style={{ display: "grid", gridTemplateColumns: "18px 1fr auto", gap: "8px", padding: "9px 11px", background: `linear-gradient(135deg, ${sc}10 0%, transparent 100%)`, borderLeft: `3px solid ${sc}`, borderRadius: "7px", border: `1px solid ${sc}20`, alignItems: "center" }}>
              <span style={{ fontSize: "13px" }}>{a.icon}</span>
              <div>
                <div style={{ fontSize: "10px", color: a.blink ? sc : "#e2e8f0", fontWeight: "600", animation: a.blink ? "blink 0.8s ease-in-out infinite" : "none", fontFamily: "monospace", letterSpacing: "0.02em" }}>
                  {a.label}
                </div>
                <div style={{ fontSize: "9px", color: "#475569", marginTop: "1px" }}>{a.sub}</div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "3px" }}>
                <span style={{ background: sc, color: a.severity === "WARNING" ? "#000" : "#fff", padding: "1px 6px", borderRadius: "3px", fontSize: "8px", fontWeight: "700", letterSpacing: "0.05em", whiteSpace: "nowrap" }}>
                  {a.severity}
                </span>
                <span style={{ fontSize: "8px", color: "#334155" }}>{a.time}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* ── Divider + Live Alert Log header ── */}
      <div style={{ borderTop: "1px solid rgba(0,229,255,0.1)", paddingTop: "8px", marginBottom: "6px", display: "flex", alignItems: "center", gap: "5px" }}>
        <Activity style={{ width: "11px", height: "11px", color: "#00e5ff" }} />
        <span style={{ fontSize: "9px", color: "#475569", fontWeight: "700", letterSpacing: "0.1em", textTransform: "uppercase", fontFamily: "monospace" }}>Alert Log</span>
        {liveAlerts.length > 0 && <span style={{ marginLeft: "auto", fontSize: "9px", background: "rgba(0,229,255,0.15)", color: "#00e5ff", padding: "1px 6px", borderRadius: "3px", fontWeight: "700" }}>{liveAlerts.length}</span>}
      </div>

      {/* ── Live MQTT alert log ── */}
      <div style={{ maxHeight: "130px", overflowY: "auto", display: "flex", flexDirection: "column", gap: "5px" }}>
        {liveAlerts.length > 0 ? liveAlerts.map((a) => {
          const sc = getSeverityColor(a.severity);
          return (
            <div key={a.id} style={{ display: "grid", gridTemplateColumns: "16px 1fr auto", gap: "7px", padding: "7px 10px", background: `linear-gradient(135deg, ${sc}10 0%, transparent 100%)`, borderLeft: `2px solid ${sc}`, borderRadius: "6px", alignItems: "center" }}>
              <span style={{ fontSize: "11px" }}>{getAlertIcon(a.type)}</span>
              <span style={{ fontSize: "10px", color: a.severity === "CRITICAL" ? sc : "#cbd5e1", fontFamily: "monospace", animation: a.severity === "CRITICAL" ? "blink 1s ease-in-out infinite" : "none" }}>
                {a.message}
              </span>
              <span style={{ fontSize: "9px", color: "#334155", whiteSpace: "nowrap" }}>{a.timestamp}</span>
            </div>
          );
        }) : (
          <div style={{ textAlign: "center", padding: "14px", background: "rgba(0,255,136,0.04)", borderRadius: "7px", border: "1px dashed rgba(0,255,136,0.2)" }}>
            <div style={{ fontSize: "18px", marginBottom: "3px" }}>✓</div>
            <div style={{ color: "#00ff88", fontSize: "10px", fontWeight: "600", fontFamily: "monospace" }}>No live alerts</div>
          </div>
        )}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// ─── ENHANCED EMERGENCY ALERT POPUP ────────────────────────────────────────────
// ═══════════════════════════════════════════════════════════════════════════════
function EmergencyAlertPopup({ emergencyActive, gpsData }) {
  if (!emergencyActive) return null;
  
  return (
    <div style={{
      position: "fixed",
      inset: 0,
      zIndex: 10002,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: "rgba(0,0,0,0.95)",
      backdropFilter: "blur(12px)",
      animation: "fadeIn 0.3s ease-out"
    }}>
      {[1, 2, 3, 4].map(i => (
        <div key={`ring-${i}`} style={{
          position: "absolute",
          width: `${280 + i * 100}px`,
          height: `${280 + i * 100}px`,
          borderRadius: "50%",
          border: `2px solid rgba(255,0,0,${0.4 - i * 0.08})`,
          animation: `pulseRing 2s ease-out infinite`,
          animationDelay: `${i * 0.3}s`,
          pointerEvents: "none"
        }} />
      ))}
      <div style={{
        position: "relative",
        zIndex: 1,
        background: "linear-gradient(135deg, rgba(20,0,0,0.98), rgba(40,0,0,0.98))",
        border: "3px solid #ff0000",
        borderRadius: "24px",
        padding: "50px",
        maxWidth: "600px",
        width: "95%",
        maxHeight: "85vh",
        overflowY: "auto",
        textAlign: "center",
        boxShadow: "0 0 100px rgba(255,0,0,0.7), inset 0 0 50px rgba(255,0,0,0.1)",
        animation: "scaleIn 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)"
      }}>
        <div style={{
          position: "absolute",
          inset: 0,
          borderRadius: "24px",
          background: "linear-gradient(45deg, transparent 30%, rgba(255,0,0,0.1) 50%, transparent 70%)",
          animation: "shimmer 2s infinite",
          pointerEvents: "none"
        }} />
        <div style={{ position: "relative", zIndex: 2 }}>
          <div style={{ fontSize: "80px", marginBottom: "20px", animation: "spin 1s linear infinite", textShadow: "0 0 40px rgba(255,0,0,0.8)" }}>🚨</div>
          <div style={{ fontSize: "42px", fontWeight: "900", color: "#ff0000", letterSpacing: "3px", marginBottom: "10px", animation: "blink 0.8s ease-in-out infinite", textShadow: "0 0 30px rgba(255,0,0,0.9), 0 0 60px rgba(255,0,0,0.5)", fontFamily: "monospace" }}>EMERGENCY ALERT</div>
          <div style={{ fontSize: "18px", color: "#ff6666", letterSpacing: "2px", marginBottom: "30px", fontWeight: "700" }}>SOS SIGNAL DETECTED</div>
          <div style={{ display: "inline-block", background: "rgba(255,0,0,0.2)", border: "2px solid #ff0000", borderRadius: "12px", padding: "12px 24px", marginBottom: "30px", fontSize: "14px", fontWeight: "700", color: "#ff3333", animation: "pulse 1.5s ease-in-out infinite", letterSpacing: "1px" }}>
            ● ACTIVE - EMERGENCY PROTOCOL ENGAGED
          </div>
          <div style={{ height: "2px", background: "linear-gradient(90deg, transparent, #ff0000, transparent)", marginBottom: "30px" }} />
          <div style={{ background: "rgba(255,0,0,0.08)", border: "1px solid rgba(255,0,0,0.3)", borderRadius: "14px", padding: "25px", marginBottom: "30px" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
              <div style={{ textAlign: "center", padding: "15px", background: "rgba(255,0,0,0.05)", borderRadius: "10px", border: "1px solid rgba(255,0,0,0.15)" }}>
                <div style={{ fontSize: "11px", color: "#999", textTransform: "uppercase", letterSpacing: "1px", marginBottom: "8px", fontWeight: "700" }}>ACTIVATION TIME</div>
                <div style={{ fontSize: "16px", color: "#ff6666", fontWeight: "900", fontFamily: "monospace" }}>{new Date().toLocaleTimeString()}</div>
              </div>
              <div style={{ textAlign: "center", padding: "15px", background: "rgba(255,0,0,0.05)", borderRadius: "10px", border: "1px solid rgba(255,0,0,0.15)" }}>
                <div style={{ fontSize: "11px", color: "#999", textTransform: "uppercase", letterSpacing: "1px", marginBottom: "8px", fontWeight: "700" }}>VEHICLE STATUS</div>
                <div style={{ fontSize: "16px", color: "#ff6666", fontWeight: "900" }}>🚨 EMERGENCY</div>
              </div>
            </div>
            <div style={{ marginTop: "20px", padding: "15px", background: "rgba(255,0,0,0.05)", borderRadius: "10px", border: "1px solid rgba(255,0,0,0.15)", textAlign: "center" }}>
              <div style={{ fontSize: "11px", color: "#999", textTransform: "uppercase", letterSpacing: "1px", marginBottom: "8px", fontWeight: "700" }}>GPS LOCATION</div>
              <div style={{ fontSize: "13px", color: "#ff9999", fontFamily: "monospace", fontWeight: "700", lineHeight: "1.6" }}>
                📍 Lat: {gpsData?.latitude || "12.731590"}<br />
                📍 Lon: {gpsData?.longitude || "77.708040"}
              </div>
            </div>
          </div>
          <div style={{ background: "rgba(255,0,0,0.15)", border: "2px solid rgba(255,0,0,0.3)", borderRadius: "12px", padding: "20px", marginBottom: "30px" }}>
            <div style={{ fontSize: "12px", color: "#aaa", marginBottom: "12px", fontWeight: "700", letterSpacing: "1px", textTransform: "uppercase" }}>EMERGENCY ACTIONS INITIATED</div>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {[{ icon: "🚔", label: "POLICE", status: "Dispatched" }, { icon: "🚑", label: "AMBULANCE", status: "Dispatched" }, { icon: "📡", label: "GPS TRACKING", status: "Active" }, { icon: "🔔", label: "ALERTS SENT", status: "Delivered" }].map(action => (
                <div key={action.label} style={{ display: "flex", alignItems: "center", gap: "12px", padding: "10px", background: "rgba(255,0,0,0.08)", borderRadius: "8px", border: "1px solid rgba(255,0,0,0.2)" }}>
                  <span style={{ fontSize: "16px" }}>{action.icon}</span>
                  <div style={{ flex: 1, textAlign: "left" }}>
                    <div style={{ fontSize: "11px", color: "#ff6666", fontWeight: "700", letterSpacing: "0.5px" }}>{action.label}</div>
                  </div>
                  <div style={{ fontSize: "10px", color: "#22c55e", fontWeight: "700", background: "rgba(34,197,94,0.2)", padding: "4px 10px", borderRadius: "4px", border: "1px solid rgba(34,197,94,0.3)" }}>{action.status}</div>
                </div>
              ))}
            </div>
          </div>
          <div style={{ padding: "15px", background: "linear-gradient(135deg, rgba(255,0,0,0.2), rgba(255,0,0,0.05))", borderRadius: "10px", border: "1px solid rgba(255,0,0,0.3)", fontSize: "12px", color: "#ff9999", lineHeight: "1.6" }}>
            <div style={{ marginBottom: "8px", fontWeight: "700" }}>⚠ EMERGENCY MODE ACTIVE ⚠</div>
            <div style={{ fontSize: "11px", color: "#999" }}>Waiting for EMERGENCY OFF signal to close alert.<br />All emergency services have been notified.</div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// ─── EMERGENCY SOS POPUP ──────────────────────────────────────────────────────
// ═══════════════════════════════════════════════════════════════════════════════
function EmergencySOSPopup({ onClose }) {
  const [countdown, setCountdown] = useState(10);
  useEffect(() => {
    const t = setInterval(() => setCountdown(p => { if (p <= 1) { clearInterval(t); onClose(); return 0; } return p - 1; }), 1000);
    return () => clearInterval(t);
  }, [onClose]);
  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 10001, display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(0,0,0,0.9)", backdropFilter: "blur(8px)" }}>
      {[1, 2, 3].map(i => (
        <div key={i} style={{ position: "absolute", width: `${300 + i * 80}px`, height: `${300 + i * 80}px`, borderRadius: "50%", border: "2px solid rgba(255,59,59,0.3)", animation: "sosRing 2s ease-out infinite", animationDelay: `${i * 0.4}s`, pointerEvents: "none" }} />
      ))}
      <div style={{ background: "linear-gradient(135deg,#1a0000,#2d0000)", border: "2px solid #ff3b3b", borderRadius: "20px", padding: "40px", maxWidth: "480px", width: "90%", textAlign: "center", boxShadow: "0 0 80px rgba(255,59,59,0.6)", position: "relative", zIndex: 1 }}>
        <div style={{ width: "80px", height: "80px", borderRadius: "50%", background: "linear-gradient(135deg,#ff3b3b,#cc0000)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px", fontSize: "32px", boxShadow: "0 0 40px rgba(255,59,59,0.8)", animation: "sosPulse 1s ease-in-out infinite" }}>🆘</div>
        <div style={{ fontSize: "28px", fontWeight: "900", color: "#ff3b3b", letterSpacing: "4px", marginBottom: "6px", animation: "sosBlink 1s ease-in-out infinite", textShadow: "0 0 30px rgba(255,59,59,0.8)", fontFamily: "monospace" }}>EMERGENCY SOS</div>
        <div style={{ fontSize: "12px", color: "#ff9999", letterSpacing: "2px", textTransform: "uppercase", marginBottom: "28px" }}>Alert Dispatched Successfully</div>
        <div style={{ background: "rgba(255,59,59,0.1)", border: "1px solid rgba(255,59,59,0.3)", borderRadius: "14px", padding: "20px", marginBottom: "24px" }}>
          <div style={{ fontSize: "11px", color: "#aaa", marginBottom: "14px", fontWeight: "700", letterSpacing: "1px" }}>EMERGENCY MESSAGE SENT TO</div>
          {[["🚓", "Police", "Law enforcement dispatched"], ["🏥", "Hospital", "Medical team alerted"], ["👨‍👩‍👧", "Family", "Emergency contacts notified"]].map(([icon, label, desc]) => (
            <div key={label} style={{ display: "flex", alignItems: "center", gap: "12px", padding: "10px 14px", marginBottom: "6px", background: "rgba(255,59,59,0.08)", borderRadius: "8px", border: "1px solid rgba(255,59,59,0.2)" }}>
              <span style={{ fontSize: "20px" }}>{icon}</span>
              <div style={{ textAlign: "left" }}>
                <div style={{ fontSize: "13px", fontWeight: "700", color: "#fff" }}>{label}</div>
                <div style={{ fontSize: "10px", color: "#888" }}>{desc}</div>
              </div>
              <div style={{ marginLeft: "auto", width: "7px", height: "7px", borderRadius: "50%", background: "#00ff88", boxShadow: "0 0 8px #00ff88", animation: "sosPulse 1.5s infinite" }} />
            </div>
          ))}
        </div>
        <div style={{ fontSize: "11px", color: "#666", marginBottom: "20px" }}>GPS location has been shared with all emergency contacts.</div>
        <button onClick={onClose} style={{ background: "linear-gradient(135deg,#ff3b3b,#cc0000)", border: "none", borderRadius: "10px", padding: "12px 36px", color: "#fff", fontSize: "13px", fontWeight: "700", cursor: "pointer", letterSpacing: "1px", boxShadow: "0 4px 20px rgba(255,59,59,0.4)" }}>
          ACKNOWLEDGE ({countdown}s)
        </button>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// ─── EMERGENCY BANNER ─────────────────────────────────────────────────────────
// ═══════════════════════════════════════════════════════════════════════════════
function EmergencyBanner() {
  return (
    <div style={{ background: "linear-gradient(90deg,#ff0000,#cc0000,#ff0000,#cc0000,#ff0000)", backgroundSize: "400% 100%", animation: "emergencyScroll 3s linear infinite", padding: "12px 24px", borderRadius: "10px", marginBottom: "14px", display: "flex", alignItems: "center", justifyContent: "space-between", boxShadow: "0 0 40px rgba(255,0,0,0.6)", border: "1px solid #ff6666" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
        <span style={{ fontSize: "24px", animation: "sosBlink 0.8s ease-in-out infinite" }}>🆘</span>
        <div>
          <div style={{ fontSize: "15px", fontWeight: "900", color: "#fff", letterSpacing: "3px", fontFamily: "monospace" }}>⚠ EMERGENCY MODE ACTIVE ⚠</div>
          <div style={{ fontSize: "10px", color: "rgba(255,255,255,0.8)", marginTop: "2px" }}>GPS tracking active · Emergency services notified</div>
        </div>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
        <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#fff", animation: "sosBlink 0.8s ease-in-out infinite" }} />
        <span style={{ fontSize: "11px", fontWeight: "700", color: "#fff", letterSpacing: "1px" }}>LIVE</span>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// ─── HELPER: build sensor-derived alert entries ───────────────────────────────
// ═══════════════════════════════════════════════════════════════════════════════
function buildSensorAlerts(temperature, humidity, fuelLow, isEmergency) {
  const now = new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: true });
  const alerts = [];

  if (temperature > 8) {
    alerts.push({
      id: "sensor-temp-critical",
      message: `HIGH TEMP ALERT: ${temperature.toFixed(1)}°C exceeds safe limit (>8°C)`,
      timestamp: now,
      type: "temperature",
      severity: "CRITICAL",
      source: "sensor",
    });
  } else if (temperature > 5) {
    alerts.push({
      id: "sensor-temp-warning",
      message: `TEMP WARNING: ${temperature.toFixed(1)}°C approaching limit (>5°C)`,
      timestamp: now,
      type: "temperature",
      severity: "WARNING",
      source: "sensor",
    });
  }

  if (humidity > 90) {
    alerts.push({
      id: "sensor-hum-critical",
      message: `HIGH HUMIDITY ALERT: ${humidity.toFixed(1)}% critically elevated (>90%)`,
      timestamp: now,
      type: "humidity",
      severity: "CRITICAL",
      source: "sensor",
    });
  } else if (humidity > 80) {
    alerts.push({
      id: "sensor-hum-warning",
      message: `HUMIDITY WARNING: ${humidity.toFixed(1)}% elevated (>80%)`,
      timestamp: now,
      type: "humidity",
      severity: "WARNING",
      source: "sensor",
    });
  }

  if (fuelLow) {
    alerts.push({
      id: "sensor-fuel-warning",
      message: "LOW FUEL WARNING: Fuel level below 20% threshold",
      timestamp: now,
      type: "fuel",
      severity: "WARNING",
      source: "sensor",
    });
  }

  if (isEmergency) {
    alerts.push({
      id: "sensor-sos-critical",
      message: "🆘 SOS TRIGGERED: Emergency services have been notified",
      timestamp: now,
      type: "emergency",
      severity: "CRITICAL",
      source: "sensor",
    });
  }

  return alerts;
}

// ═══════════════════════════════════════════════════════════════════════════════
// ─── PETROL PUMP PANEL ────────────────────────────────────────────────────────
// ═══════════════════════════════════════════════════════════════════════════════
function PetrolPumpPanel({ petrolPumps = [], vehicleLocation = null, fuelLow = false, fuelAlertActive = false }) {
  const calculateDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371;
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLon = ((lon2 - lon1) * Math.PI) / 180;
    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  };

  let nearestPumps = [];
  if (vehicleLocation && petrolPumps.length > 0) {
    nearestPumps = petrolPumps
      .map((pump) => ({
        ...pump,
        distance: calculateDistance(parseFloat(vehicleLocation.latitude), parseFloat(vehicleLocation.longitude), parseFloat(pump.latitude), parseFloat(pump.longitude)),
      }))
      .sort((a, b) => a.distance - b.distance)
      .slice(0, 3);
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "8px", background: "linear-gradient(135deg, rgba(8,20,35,0.9) 0%, rgba(0,20,40,0.8) 100%)", border: `1px solid ${fuelAlertActive ? "rgba(255,68,68,0.6)" : "rgba(0,229,255,0.25)"}`, borderRadius: "8px", padding: "12px", transition: "all 0.3s ease" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "4px" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "20px", height: "20px", borderRadius: "50%", background: fuelAlertActive ? "rgba(255,68,68,0.2)" : "rgba(0,229,255,0.1)", border: `1px solid ${fuelAlertActive ? "rgba(255,68,68,0.6)" : "rgba(0,229,255,0.4)"}` }}>
          <span style={{ fontSize: "10px" }}>⛽</span>
        </div>
        <span style={{ fontSize: "11px", fontWeight: "700", color: fuelAlertActive ? "#ff4444" : "#00e5ff", letterSpacing: "0.05em", textTransform: "uppercase", fontFamily: "monospace" }}>{fuelAlertActive ? "🚨 FUEL ALERT ACTIVE" : "NEAREST PETROL STATIONS"}</span>
        {fuelAlertActive && <span style={{ fontSize: "11px", fontWeight: "700", color: "#ff4444", animation: "blink 0.8s ease-in-out infinite", marginLeft: "auto" }}>⚡ URGENT</span>}
      </div>
      <div style={{ fontSize: "9px", color: fuelAlertActive ? "#ff6666" : fuelLow ? "#ffaa00" : "#00e5ff", fontFamily: "monospace", marginBottom: "4px" }}>{fuelAlertActive ? "⚠️ Find fuel station immediately!" : fuelLow ? "⚠️ Fuel level low - nearby stations:" : "✓ Nearby fuel options:"}</div>
      {nearestPumps.length > 0 ? (
        <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
          {nearestPumps.map((pump, idx) => (
            <div key={`${pump.name}-${idx}`} style={{ display: "grid", gridTemplateColumns: "14px 1fr 40px", gap: "8px", padding: "8px 10px", background: fuelAlertActive ? "rgba(255,68,68,0.08)" : "rgba(0,229,255,0.05)", border: `1px solid ${fuelAlertActive ? "rgba(255,68,68,0.2)" : "rgba(0,229,255,0.15)"}`, borderRadius: "6px", alignItems: "center", transition: "all 0.2s ease" }} onMouseEnter={(e) => { e.currentTarget.style.background = fuelAlertActive ? "rgba(255,68,68,0.15)" : "rgba(0,229,255,0.1)"; e.currentTarget.style.borderColor = fuelAlertActive ? "rgba(255,68,68,0.4)" : "rgba(0,229,255,0.3)"; }} onMouseLeave={(e) => { e.currentTarget.style.background = fuelAlertActive ? "rgba(255,68,68,0.08)" : "rgba(0,229,255,0.05)"; e.currentTarget.style.borderColor = fuelAlertActive ? "rgba(255,68,68,0.2)" : "rgba(0,229,255,0.15)"; }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "center", fontSize: "11px", fontWeight: "700", color: fuelAlertActive ? "#ff4444" : "#00e5ff" }}>{idx === 0 && fuelAlertActive ? "🚨" : idx === 0 ? "📍" : idx === 1 ? "📌" : "📍"}</div>
              <div style={{ display: "flex", flexDirection: "column", gap: "1px" }}>
                <div style={{ fontSize: "9px", fontWeight: "700", color: "#e2e8f0", letterSpacing: "0.02em" }}>{pump.name}</div>
                <div style={{ fontSize: "8px", color: "#64748b" }}>{pump.latitude?.toFixed(4)}, {pump.longitude?.toFixed(4)}</div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "1px" }}>
                <div style={{ fontSize: "9px", fontWeight: "700", color: fuelAlertActive ? "#ff6666" : "#00e5ff" }}>{pump.distance.toFixed(1)} km</div>
                <div style={{ fontSize: "7px", color: "#475569" }}>away</div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div style={{ padding: "12px", textAlign: "center", fontSize: "9px", color: "#64748b", background: "rgba(255,255,255,0.02)", borderRadius: "6px", fontStyle: "italic" }}>{petrolPumps.length === 0 ? "No petrol pump data available" : "Calculating nearest stations..."}</div>
      )}
      {fuelAlertActive && <div style={{ marginTop: "4px", padding: "6px 8px", background: "rgba(255,68,68,0.15)", border: "1px solid rgba(255,68,68,0.3)", borderRadius: "4px", fontSize: "8px", color: "#ff6666", textAlign: "center", fontWeight: "700", animation: "blink 1s ease-in-out infinite", fontFamily: "monospace", letterSpacing: "0.05em" }}>⚠️ FUEL STATION ALERT TRIGGERED</div>}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// ─── MAIN APP ─────────────────────────────────────────────────────────────────
// ═══════════════════════════════════════════════════════════════════════════════
function App() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [data, setData] = useState({});
  const [isConnected, setIsConnected] = useState(false);
  const [tempHistory, setTempHistory] = useState(
    Array.from({ length: 10 }, (_, i) => ({ time: `${10 + i}:00`, value: 4 + Math.random() * 2 }))
  );
  const [humHistory, setHumHistory] = useState(
    Array.from({ length: 10 }, (_, i) => ({ time: `${10 + i}:00`, value: 55 + Math.random() * 8 }))
  );
  const [gpsData, setGpsData] = useState({ latitude: "13.012381", longitude: "77.704024" });
  const [liveAlerts, setLiveAlerts] = useState([]);
  const [petrolPumps, setPetrolPumps] = useState([]);
  const [fuelAlertActive, setFuelAlertActive] = useState(false);
  const [refuelingEvents, setRefuelingEvents] = useState([
    { time: "14:30", location: "Shell Bangalore", amount: 45, latitude: 12.977500, longitude: 77.710000, level: 100 },
    { time: "10:15", location: "BP Whitefield", amount: 50, latitude: 12.954000, longitude: 77.724000, level: 98 },
    { time: "06:00", location: "Caltex Koramangala", amount: 40, latitude: 12.935000, longitude: 77.625000, level: 95 },
  ]);

  // ── alertHistory: persisted log of all alerts (MQTT + sensor-derived) ──
  const [alertHistory, setAlertHistory] = useState(() => {
    try {
      const saved = localStorage.getItem("alertHistory");
      return saved ? JSON.parse(saved) : [];
    } catch { return []; }
  });

  const [alertBadge, setAlertBadge] = useState(0);
  const [showEmergencyPopup, setShowEmergencyPopup] = useState(false);
  const [emergencyActive, setEmergencyActive] = useState(false);
  const emergencyPopupShownRef = useRef(false);
  const prevEmergencyRef = useRef(false);
  const fuelAlertTimeoutRef = useRef(null);

  // Track which sensor-alert IDs are currently active so we can add/remove them
  const activeSensorAlertIdsRef = useRef(new Set());

  // ── WebSocket ────────────────────────────────────────────────────────────────
  useEffect(() => {
    const ws = new WebSocket("ws://127.0.0.1:1880/ws/coldchain");
    ws.onopen = () => setIsConnected(true);
    ws.onmessage = (event) => {
      try {
        const msg = JSON.parse(event.data);

        if (msg.topic === "emergency") {
          if (msg.value === "EMERGENCY ON") {
            setEmergencyActive(true);
            setShowEmergencyPopup(true);
          } else if (msg.value === "EMERGENCY OFF") {
            setEmergencyActive(false);
            setShowEmergencyPopup(false);
          }
          return;
        }

        // ── Handle petrol pump data ──
        if (msg.topic === "petrol_pumps" && Array.isArray(msg.value)) {
          setPetrolPumps(msg.value);
          return;
        }

        // ── Handle fuel station alert ──
        if (msg.topic === "fuel_station_alert") {
          setFuelAlertActive(true);
          
          // Clear previous timeout if exists
          if (fuelAlertTimeoutRef.current) {
            clearTimeout(fuelAlertTimeoutRef.current);
          }
          
          // Auto-clear alert after 15 seconds
          fuelAlertTimeoutRef.current = setTimeout(() => {
            setFuelAlertActive(false);
          }, 15000);

          // Add alert to history
          const newAlert = {
            id: Date.now(),
            message: "🚨 FUEL STATION ALERT: Low fuel detected! Nearest petrol stations highlighted.",
            timestamp: new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: true }),
            type: "fuel",
            severity: "CRITICAL",
            source: "fuel_alert",
          };
          setLiveAlerts((prev) => [newAlert, ...prev.slice(0, 9)]);
          setAlertHistory((prev) => {
            const updated = [newAlert, ...prev];
            try { localStorage.setItem("alertHistory", JSON.stringify(updated)); } catch {}
            return updated;
          });
          setAlertBadge((p) => p + 1);
          return;
        }

        if (msg.topic === "tpms" && msg.tireTopic) {
          setData((prev) => ({ ...prev, [msg.tireTopic]: msg.reading }));
          return;
        }

        if (msg.topic === "gps" || msg.topic === "vehicle/gps" || msg.topic === "coldchain/gps") {
          if (typeof msg.value === "object" && msg.value !== null) {
            setGpsData({ latitude: msg.value.latitude || "13.012381", longitude: msg.value.longitude || "77.704024" });
          } else if (typeof msg.value === "string") {
            try {
              const parsed = JSON.parse(msg.value);
              setGpsData({ latitude: parsed.latitude || "13.012381", longitude: parsed.longitude || "77.704024" });
            } catch (e) {
              console.log("Could not parse GPS value:", msg.value);
            }
          }
          return;
        }

        setData((prev) => ({ ...prev, [msg.topic]: msg.value }));
        if (msg.topic === "coldchain/storage/temperature" || msg.topic === "temperature") {
          setTempHistory((prev) => [...prev.slice(-19), { time: new Date().toLocaleTimeString(), value: parseFloat(msg.value) }]);
        }
        if (msg.topic === "coldchain/storage/humidity" || msg.topic === "humidity") {
          setHumHistory((prev) => [...prev.slice(-19), { time: new Date().toLocaleTimeString(), value: parseFloat(msg.value) }]);
        }
        if (["coldchain/alerts/temperature", "coldchain/alerts/fuel", "coldchain/emergency"].includes(msg.topic)) {
          const type = msg.topic.includes("emergency") ? "emergency" : msg.topic.includes("temperature") ? "temperature" : "fuel";
          const severity = type === "fuel" ? "WARNING" : "CRITICAL";
          const newAlert = {
            id: Date.now(),
            message: msg.value,
            timestamp: new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: true }),
            type,
            severity,
            source: "mqtt",
          };
          setLiveAlerts((prev) => [newAlert, ...prev.slice(0, 9)]);
          setAlertHistory((prev) => {
            const updated = [newAlert, ...prev];
            try { localStorage.setItem("alertHistory", JSON.stringify(updated)); } catch {}
            return updated;
          });
          setAlertBadge((p) => p + 1);
        }
      } catch (e) { console.log("WebSocket message error:", e); }
    };
    ws.onerror = () => setIsConnected(false);
    ws.onclose = () => setIsConnected(false);
    return () => {
      ws.close();
      if (fuelAlertTimeoutRef.current) clearTimeout(fuelAlertTimeoutRef.current);
    };
  }, []);

  // Derived values
  const temperature = parseFloat(data["coldchain/storage/temperature"] || data.temperature) || 4.5;
  const humidity = parseFloat(data["coldchain/storage/humidity"] || data.humidity) || 58;
  const vehicleStatus = data["coldchain/vehicle/status"] || data.vehicle_status || "RUNNING";
  const fuelDistance = parseFloat(data["coldchain/fuel/distance"] || data.fuel_distance) || 5.2;
  const fuelStatusRaw = data["coldchain/fuel/status"] || data.fuel_status || "Normal";
  const fuelPct = Math.max(0, Math.min(100, Math.round(((9.5 - fuelDistance) / (9.5 - 3.0)) * 100)));
  const fuelLow = fuelPct < 20 || fuelStatusRaw.includes("LOW");
  const isEmergency = (data["coldchain/emergency"] || "") === "EMERGENCY ON";

  // ── KEY FIX: sync sensor-derived alerts into alertHistory ──────────────────
  // Whenever the conditions that feed the dashboard AlertsPanel change,
  // compute which sensor alerts are currently active, then:
  //   • add any newly-active ones into alertHistory (once, no duplicates)
  //   • track IDs so we can recognise when conditions clear
  useEffect(() => {
    const currentSensorAlerts = buildSensorAlerts(temperature, humidity, fuelLow, isEmergency);
    const currentIds = new Set(currentSensorAlerts.map((a) => a.id));

    // Find alerts that just became active (not previously tracked)
    const newlyActive = currentSensorAlerts.filter(
      (a) => !activeSensorAlertIdsRef.current.has(a.id)
    );

    if (newlyActive.length > 0) {
      setAlertHistory((prev) => {
        // Avoid duplicate stable IDs
        const existingIds = new Set(prev.map((a) => a.id));
        const toAdd = newlyActive.filter((a) => !existingIds.has(a.id));
        if (toAdd.length === 0) return prev;
        const updated = [...toAdd, ...prev];
        try { localStorage.setItem("alertHistory", JSON.stringify(updated)); } catch {}
        return updated;
      });

      // Bump badge for newly active sensor alerts
      setAlertBadge((p) => p + newlyActive.length);

      // Also push into liveAlerts so the dashboard panel log shows them
      setLiveAlerts((prev) => {
        const existingIds = new Set(prev.map((a) => a.id));
        const toAdd = newlyActive.filter((a) => !existingIds.has(a.id));
        return toAdd.length > 0 ? [...toAdd, ...prev].slice(0, 10) : prev;
      });
    }

    // Update the ref to the current active set
    activeSensorAlertIdsRef.current = currentIds;
  }, [temperature, humidity, fuelLow, isEmergency]);

  // Emergency popup logic (unchanged)
  useEffect(() => {
    if (isEmergency && !prevEmergencyRef.current && !emergencyPopupShownRef.current) {
      emergencyPopupShownRef.current = true;
      setShowEmergencyPopup(true);
    }
    if (!isEmergency) emergencyPopupShownRef.current = false;
    prevEmergencyRef.current = isEmergency;
  }, [isEmergency]);

  const tempStatus = temperature > 8 ? "critical" : temperature > 5 ? "warning" : "normal";
  const humStatus = humidity > 90 ? "critical" : humidity > 80 ? "warning" : "normal";
  const tempColor = tempStatus === "critical" ? "#ff4444" : tempStatus === "warning" ? "#ffaa00" : "#00e5ff";
  const humColor = humStatus === "critical" ? "#ff4444" : humStatus === "warning" ? "#ffaa00" : "#22d3ee";

  const tires = [1, 2, 3, 4].map((num) => ({
    number: num,
    pressure: data[`coldchain/tire${num}/pressure`],
    temperature: data[`coldchain/tire${num}/temp`],
    status: data[`coldchain/tire${num}/status`] || "Normal",
  }));

  const card = (extra = {}) => ({
    background: "rgba(8,20,35,0.85)",
    border: "1px solid rgba(0,229,255,0.22)",
    borderRadius: "12px",
    backdropFilter: "blur(12px)",
    padding: "16px",
    position: "relative",
    overflow: "hidden",
    ...extra,
  });

  const cardTop = { position: "absolute", top: 0, left: 0, right: 0, height: "1px", background: "linear-gradient(90deg,transparent,rgba(0,229,255,0.4),transparent)" };
  const sectionTitle = { fontSize: "11px", fontWeight: "700", color: "#00e5ff", letterSpacing: "0.1em", textTransform: "uppercase", fontFamily: "monospace", margin: 0 };
  const menuBtn = { background: "none", border: "none", color: "#475569", cursor: "pointer", fontSize: "16px" };

  // ── Deduplicated combined alert list for the Alerts tab ──
  // Merges liveAlerts + alertHistory, removes dups by id, newest first
  const allAlertsDeduped = (() => {
    const combined = [...liveAlerts, ...alertHistory];
    const seen = new Set();
    return combined.filter((a) => {
      if (seen.has(a.id)) return false;
      seen.add(a.id);
      return true;
    });
  })();

  // Current sensor alerts (for the live dashboard panel badge counts)
  const currentSensorAlerts = buildSensorAlerts(temperature, humidity, fuelLow, isEmergency);

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "linear-gradient(135deg,#050d14 0%,#060e16 100%)", color: "#e2e8f0", fontFamily: "'Courier New', monospace" }}>

      <style>{`
        @keyframes blink       { 0%,100%{opacity:1}        50%{opacity:0.3} }
        @keyframes sosBlink    { 0%,100%{opacity:1}        50%{opacity:0.35} }
        @keyframes sosPulse    { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:0.7;transform:scale(1.1)} }
        @keyframes sosRing     { 0%{transform:scale(0.8);opacity:0.8} 100%{transform:scale(1.4);opacity:0} }
        @keyframes emergencyScroll { 0%{background-position:0% 50%} 100%{background-position:100% 50%} }
        @keyframes pulse       { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:0.6;transform:scale(0.9)} }
        @keyframes spinSlow    { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
        @keyframes fadeIn      { from{opacity:0} to{opacity:1} }
        @keyframes scaleIn     { from{opacity:0;transform:scale(0.8)} to{opacity:1;transform:scale(1)} }
        @keyframes pulseRing   { 0%{transform:scale(1);opacity:0.8} 100%{transform:scale(1.5);opacity:0} }
        @keyframes spin        { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
        @keyframes shimmer     { 0%{transform:translateX(-100%)} 100%{transform:translateX(100%)} }
        ::-webkit-scrollbar           { width:4px; height:4px }
        ::-webkit-scrollbar-track     { background:#050d14 }
        ::-webkit-scrollbar-thumb     { background:#0891b2; border-radius:4px }
        .leaflet-container            { background:#0a1628!important }
        .leaflet-tile                 { filter:brightness(0.65) saturate(0.4) hue-rotate(180deg)!important }
        .leaflet-control-attribution  { background:rgba(5,12,22,0.8)!important; color:#475569!important; font-size:9px!important }
        .leaflet-control-zoom a       { background:#0a1628!important; color:#00e5ff!important; border-color:rgba(0,229,255,0.3)!important }
      `}</style>

      <EmergencyAlertPopup emergencyActive={emergencyActive} gpsData={gpsData} />
      {showEmergencyPopup && <EmergencySOSPopup onClose={() => setShowEmergencyPopup(false)} />}

      {/* ── SIDEBAR ── */}
      <aside style={{ width: "200px", background: "rgba(5,12,22,0.95)", borderRight: "1px solid rgba(0,229,255,0.15)", padding: "16px 12px", display: "flex", flexDirection: "column", gap: "4px", flexShrink: 0 }}>
        <div style={{ padding: "8px 12px", marginBottom: "14px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "6px" }}>
            <LayoutDashboard style={{ width: "14px", height: "14px", color: "#00e5ff" }} />
            <span style={{ fontSize: "13px", fontWeight: "700", color: "#00e5ff", letterSpacing: "0.05em" }}>Dashboard</span>
          </div>
          {activeTab === "dashboard" && <span style={{ fontSize: "10px", background: "rgba(0,229,255,0.15)", color: "#00e5ff", border: "1px solid rgba(0,229,255,0.35)", padding: "1px 8px", borderRadius: "4px", fontWeight: "700" }}>Active</span>}
        </div>
        <SidebarItem icon={LayoutDashboard} label="Dashboard" active={activeTab === "dashboard"} onClick={() => setActiveTab("dashboard")} />
        <SidebarItem icon={Map} label="Fleet Map" active={activeTab === "fleet-map"} onClick={() => setActiveTab("fleet-map")} />
        <SidebarItem icon={FileText} label="Storage Log" active={activeTab === "storage-log"} onClick={() => setActiveTab("storage-log")} />
        <SidebarItem icon={Gauge} label="TPMS" active={activeTab === "tpms"} onClick={() => setActiveTab("tpms")} />
        <SidebarItem icon={FuelIcon} label="Fuel Logs" active={activeTab === "fuel-logs"} onClick={() => setActiveTab("fuel-logs")} />
        <SidebarItem icon={BarChart3} label="Reports" active={activeTab === "reports"} onClick={() => setActiveTab("reports")} />
        <SidebarItem icon={Bell} label="Alerts" active={activeTab === "alerts"} badge={alertBadge > 0 ? `${alertBadge} New` : null} onClick={() => { setActiveTab("alerts"); setAlertBadge(0); }} />
        <SidebarItem icon={AlertCircle} label="Emergency Status" active={activeTab === "emergency-status"} onClick={() => setActiveTab("emergency-status")} />
      </aside>

      {/* ── MAIN AREA ── */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>

        {/* HEADER */}
        <header style={{ background: "rgba(5,12,22,0.9)", borderBottom: "1px solid rgba(0,229,255,0.18)", padding: "10px 20px", display: "flex", alignItems: "center", justifyContent: "space-between", position: "sticky", top: 0, zIndex: 20 }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <span style={{ fontSize: "20px", animation: "spinSlow 12s linear infinite", display: "inline-block" }}>❄</span>
            <h1 style={{ margin: 0, fontSize: "14px", fontWeight: "700", color: "#fff", letterSpacing: "0.1em", textTransform: "uppercase" }}>Smart Cold Chain Integrity Tracker</h1>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: isConnected ? "#22c55e" : "#ef4444", boxShadow: `0 0 8px ${isConnected ? "#22c55e" : "#ef4444"}`, animation: "pulse 2s infinite" }} />
              <div>
                <p style={{ margin: 0, fontSize: "10px", fontWeight: "700", color: "#22c55e", lineHeight: 1.2 }}>LIVE CONNECTION</p>
                <p style={{ margin: 0, fontSize: "9px", color: "#64748b" }}>WebSocket: {isConnected ? "CONNECTED" : "DISCONNECTED"} (MQTT)</p>
              </div>
            </div>
            <div style={{ width: "1px", height: "28px", background: "rgba(0,229,255,0.2)" }} />
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <div style={{ width: "14px", height: "14px", border: "1px solid #22c55e", borderRadius: "3px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <div style={{ width: "7px", height: "7px", background: "#22c55e", borderRadius: "50%" }} />
              </div>
              <div>
                <p style={{ margin: 0, fontSize: "10px", fontWeight: "700", color: "#22c55e", lineHeight: 1.2 }}>SYSTEM STATUS:</p>
                <p style={{ margin: 0, fontSize: "9px", color: "#cbd5e1" }}>ACTIVE MONITORING (NOMINAL)</p>
              </div>
            </div>
            <div style={{ display: "flex", gap: "6px" }}>
              <button style={{ width: "28px", height: "28px", borderRadius: "50%", border: "1px solid rgba(0,229,255,0.3)", background: "transparent", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: "#64748b", fontSize: "13px" }}>👤</button>
              <button style={{ width: "28px", height: "28px", borderRadius: "50%", border: "1px solid rgba(0,229,255,0.3)", background: "transparent", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
                <Settings style={{ width: "13px", height: "13px", color: "#64748b" }} />
              </button>
            </div>
          </div>
        </header>

        <main style={{ flex: 1, overflowY: "auto", padding: "16px", display: "flex", flexDirection: "column", gap: "14px" }}>

          {isEmergency && <EmergencyBanner />}

          {/* ─── DASHBOARD TAB ─── */}
          {activeTab === "dashboard" && (
            <>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "14px" }}>
                {/* COLD STORAGE */}
                <div style={card()}>
                  <div style={cardTop} />
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
                    <h2 style={sectionTitle}>COLD STORAGE MONITORING</h2>
                    <button style={menuBtn}>⋯</button>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                      <p style={{ fontSize: "10px", color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: "700", marginBottom: "6px" }}>TEMPERATURE</p>
                      <CircularGauge value={temperature} max={50} unit="°C" color={tempColor} size={130} />
                      <p style={{ fontSize: "9px", color: "#475569", marginTop: "4px", textAlign: "center" }}>SAFE RANGE: &lt;8.0°C (DHT11)</p>
                      <div style={{ display: "flex", justifyContent: "space-between", width: "100%", marginTop: "5px", padding: "0 2px" }}>
                        <span style={{ fontSize: "9px", color: "#64748b" }}>Trend</span>
                        <span style={{ fontSize: "9px", fontWeight: "700", color: tempColor }}>✓ {tempStatus === "critical" ? "CRITICAL" : tempStatus === "warning" ? "WARNING" : "Normal"}</span>
                      </div>
                      <div style={{ marginTop: "5px", width: "100%", borderRadius: "4px", overflow: "hidden", border: "1px solid rgba(0,229,255,0.15)" }}>
                        <MiniLineChart data={tempHistory} color={tempColor} width={130} height={38} />
                      </div>
                      <p style={{ fontSize: "9px", marginTop: "5px", fontWeight: "700", color: tempStatus === "critical" ? "#ff4444" : "#475569", animation: tempStatus === "critical" ? "blink 0.8s ease-in-out infinite" : "none", textAlign: "center" }}>
                        ALERT: HIGH TEMP &gt;8°C ({tempStatus === "critical" ? "ACTIVE" : "OK"})
                      </p>
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                      <p style={{ fontSize: "10px", color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: "700", marginBottom: "6px" }}>HUMIDITY</p>
                      <CircularGauge value={humidity} max={100} unit="%" color={humColor} size={130} />
                      <p style={{ fontSize: "9px", color: "#475569", marginTop: "4px", textAlign: "center" }}>HUMIDITY (DHT11)</p>
                      <div style={{ display: "flex", justifyContent: "space-between", width: "100%", marginTop: "5px", padding: "0 2px" }}>
                        <span style={{ fontSize: "9px", color: "#64748b" }}>Trend</span>
                        <span style={{ fontSize: "9px", fontWeight: "700", color: humColor }}>✓ {humStatus === "critical" ? "CRITICAL" : humStatus === "warning" ? "WARNING" : "Normal"}</span>
                      </div>
                      <div style={{ marginTop: "5px", width: "100%", borderRadius: "4px", overflow: "hidden", border: "1px solid rgba(0,229,255,0.15)" }}>
                        <MiniLineChart data={humHistory} color={humColor} width={130} height={38} />
                      </div>
                      <p style={{ fontSize: "9px", marginTop: "5px", fontWeight: "700", color: humStatus === "critical" ? "#ff4444" : "#475569", animation: humStatus === "critical" ? "blink 0.8s ease-in-out infinite" : "none", textAlign: "center" }}>
                        ALERT: HIGH HUM &gt;90% ({humStatus === "critical" ? "ACTIVE" : "OK"})
                      </p>
                    </div>
                  </div>
                </div>

                {/* VEHICLE + FUEL */}
                <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                  <div style={card()}>
                    <div style={cardTop} />
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "10px" }}>
                      <h2 style={sectionTitle}>VEHICLE MONITORING</h2>
                      <button style={menuBtn}>⋯</button>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                      <svg style={{ width: "50px", height: "34px", flexShrink: 0, color: "#00e5ff" }} viewBox="0 0 24 24" fill="currentColor">
                        <path d="M20 8h-3V4H3c-1.1 0-2 .9-2 2v11h2c0 1.66 1.34 3 3 3s3-1.34 3-3h6c0 1.66 1.34 3 3 3s3-1.34 3-3h2v-5l-3-4zM6 18.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm13.5-9l1.96 2.5H17V9.5h2.5zm-1.5 9c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z" />
                      </svg>
                      <div style={{ display: "flex", alignItems: "center", gap: "8px", flex: 1 }}>
                        <div style={{ padding: "6px 14px", borderRadius: "6px", fontSize: "14px", fontWeight: "900", letterSpacing: "0.1em", fontFamily: "monospace", background: vehicleStatus === "RUNNING" ? "rgba(0,229,255,0.12)" : "rgba(239,68,68,0.12)", border: `1px solid ${vehicleStatus === "RUNNING" ? "rgba(0,229,255,0.5)" : "rgba(239,68,68,0.5)"}`, color: vehicleStatus === "RUNNING" ? "#00e5ff" : "#ef4444", boxShadow: vehicleStatus === "RUNNING" ? "0 0 14px rgba(0,229,255,0.2)" : "0 0 14px rgba(239,68,68,0.2)" }}>
                          {vehicleStatus === "RUNNING" ? "RUNNING" : "STOPPED"}
                        </div>
                        <div style={{ padding: "5px 8px", borderRadius: "5px", fontSize: "9px", fontWeight: "700", border: vehicleStatus !== "RUNNING" ? "1px solid rgba(239,68,68,0.5)" : "1px solid rgba(100,116,139,0.4)", color: vehicleStatus !== "RUNNING" ? "#ef4444" : "#64748b" }}>STOP</div>
                      </div>
                    </div>
                    <p style={{ fontSize: "9px", color: "#64748b", marginTop: "8px" }}>ENGINE SWITCH: <span style={{ color: "#22c55e", fontWeight: "700" }}>ON</span></p>
                  </div>
                  <div style={card({ flex: 1 })}>
                    <div style={cardTop} />
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
                      <h2 style={sectionTitle}>FUEL MONITORING</h2>
                      <button style={menuBtn}>⋯</button>
                    </div>
                    <div style={{ display: "flex", justifyContent: "center" }}>
                      <FuelGauge value={fuelPct} />
                    </div>
                    <p style={{ fontSize: "9px", color: "#64748b", textAlign: "center", margin: "4px 0" }}>DISTANCE: {Math.round(fuelPct * 3.2)} KM (ULTRASONIC)</p>
                    <div style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "10px", fontWeight: "700", color: fuelLow ? "#f97316" : "#22c55e", padding: "5px 10px", borderRadius: "6px", background: fuelLow ? "rgba(249,115,22,0.1)" : "rgba(34,197,94,0.06)", border: `1px solid ${fuelLow ? "rgba(249,115,22,0.3)" : "rgba(34,197,94,0.2)"}` }}>
                      <FuelIcon style={{ width: "12px", height: "12px" }} />
                      Low Fuel Warning ({fuelLow ? "ACTIVE" : "NORMAL"})
                    </div>
                  </div>
                </div>

                {/* GPS */}
                <div style={card()}>
                  <div style={cardTop} />
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "10px" }}>
                    <h2 style={sectionTitle}>GPS TRACKING</h2>
                    <button style={menuBtn}>⋯</button>
                  </div>
                  <div style={{ borderRadius: "8px", overflow: "hidden", height: "200px", border: "1px solid rgba(0,229,255,0.2)", marginBottom: "10px" }}>
                    <MapComponent latitude={gpsData.latitude} longitude={gpsData.longitude} petrolPumps={petrolPumps} fuelAlertActive={fuelAlertActive} fuelLow={fuelLow} />
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px", fontSize: "10px" }}>
                    <div>
                      <p style={{ color: "#475569", textTransform: "uppercase", letterSpacing: "0.06em", fontSize: "8px", marginBottom: "2px" }}>LATITUDE:</p>
                      <p style={{ color: "#00e5ff", fontWeight: "700", margin: 0 }}>{gpsData.latitude}</p>
                    </div>
                    <div>
                      <p style={{ color: "#475569", textTransform: "uppercase", letterSpacing: "0.06em", fontSize: "8px", marginBottom: "2px" }}>LONGITUDE:</p>
                      <p style={{ color: "#00e5ff", fontWeight: "700", margin: 0 }}>{gpsData.longitude}</p>
                    </div>
                  </div>
                  <p style={{ fontSize: "9px", color: "#22c55e", fontWeight: "700", marginTop: "8px", marginBottom: 0 }}>STATUS: GPS ACTIVE</p>
                </div>
              </div>

              {/* ROW 2 */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "14px" }}>
                {/* TPMS */}
                <div style={card()}>
                  <div style={cardTop} />
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
                    <h2 style={sectionTitle}>TPMS SECTION (TIRE PRESSURE)</h2>
                    <button style={menuBtn}>⋯</button>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
                    {tires.map((tire) => (
                      <TireCard key={tire.number} tireNumber={tire.number} pressure={tire.pressure} temperature={tire.temperature} status={tire.status} />
                    ))}
                  </div>
                </div>

                {/* ALERTS PANEL */}
                <div style={card({
                  border: isEmergency ? "1px solid rgba(255,59,59,0.45)" : "1px solid rgba(0,229,255,0.22)",
                  background: isEmergency ? "rgba(30,6,6,0.9)" : "rgba(8,20,35,0.85)",
                  boxShadow: isEmergency ? "0 0 30px rgba(255,0,0,0.1)" : "none",
                })}>
                  <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "1px", background: isEmergency ? "linear-gradient(90deg,transparent,rgba(255,59,59,0.5),transparent)" : "linear-gradient(90deg,transparent,rgba(0,229,255,0.4),transparent)" }} />
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
                    <h2 style={{ ...sectionTitle, display: "flex", alignItems: "center", gap: "6px", color: isEmergency ? "#ff3b3b" : "#00e5ff" }}>
                      <AlertTriangle style={{ width: "12px", height: "12px", color: "#f59e0b" }} />
                      ALERTS PANEL
                    </h2>
                    <button style={menuBtn}>⋯</button>
                  </div>
                  <p style={{ fontSize: "9px", color: "#475569", marginBottom: "10px", fontFamily: "monospace" }}>(Blinking text &amp; Critical markers)</p>
                  <AlertsPanel
                    liveAlerts={liveAlerts}
                    temperature={temperature}
                    humidity={humidity}
                    fuelLow={fuelLow}
                    isEmergency={isEmergency}
                    vehicleStatus={vehicleStatus}
                  />
                </div>

                {/* EMERGENCY */}
                <div style={card({
                  border: isEmergency ? "1px solid rgba(255,59,59,0.5)" : "1px solid rgba(239,68,68,0.2)",
                  background: isEmergency ? "rgba(30,4,4,0.92)" : "rgba(12,4,4,0.85)",
                  boxShadow: isEmergency ? "0 0 40px rgba(255,0,0,0.2),inset 0 0 40px rgba(255,0,0,0.04)" : "none",
                })}>
                  <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "1px", background: "linear-gradient(90deg,transparent,rgba(239,68,68,0.4),transparent)" }} />
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
                    <h2 style={{ ...sectionTitle, color: "#ef4444" }}>EMERGENCY SECTION</h2>
                    <button style={menuBtn}>⋯</button>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "12px" }}>
                    <div style={{ width: "96px", height: "96px", borderRadius: "50%", background: "rgba(160,0,0,0.2)", border: `3px solid ${isEmergency ? "#ff0000" : "rgba(239,68,68,0.6)"}`, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: isEmergency ? "0 0 50px rgba(255,0,0,0.7),0 0 100px rgba(255,0,0,0.3)" : "0 0 20px rgba(239,68,68,0.3)", animation: isEmergency ? "sosPulse 1s ease-in-out infinite" : "none" }}>
                      <div style={{ width: "76px", height: "76px", borderRadius: "50%", background: "radial-gradient(circle,#cc0000,#8b0000)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "inset 0 -3px 10px rgba(0,0,0,0.4)" }}>
                        <span style={{ color: "#fff", fontWeight: "900", fontSize: "17px", letterSpacing: "2px", fontFamily: "monospace" }}>SOS</span>
                      </div>
                    </div>
                    <p style={{ fontSize: "14px", fontWeight: "700", color: "#ef4444", letterSpacing: "0.15em", margin: 0 }}>EMERGENCY</p>
                    <div style={{ textAlign: "center" }}>
                      <p style={{ fontSize: "10px", color: "#64748b", textTransform: "uppercase", marginBottom: "4px", margin: "0 0 4px" }}>Status</p>
                      <p style={{ fontSize: "15px", fontWeight: "700", color: isEmergency ? "#ef4444" : "#22c55e", margin: 0, animation: isEmergency ? "blink 0.8s ease-in-out infinite" : "none", fontFamily: "monospace" }}>
                        {isEmergency ? "EMERGENCY ACTIVE" : "NOMINAL"}
                      </p>
                      <p style={{ fontSize: "9px", color: "#475569", margin: "3px 0 0" }}>({isEmergency ? "SOS TRIGGERED" : "NOT TRIGGERED"})</p>
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "6px" }}>
                      <p style={{ fontSize: "9px", color: "#475569", textTransform: "uppercase", letterSpacing: "0.08em", textAlign: "center", margin: 0 }}>SOS Triggered Indicator</p>
                      <div style={{ width: "28px", height: "28px", borderRadius: "5px", transform: "rotate(45deg)", background: isEmergency ? "linear-gradient(135deg,#ff4444,#cc0000)" : "linear-gradient(135deg,#00b4d8,#0077b6)", boxShadow: isEmergency ? "0 0 20px rgba(255,68,68,0.7)" : "0 0 10px rgba(0,180,216,0.4)", animation: isEmergency ? "blink 0.8s ease-in-out infinite" : "none" }} />
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* ─── FLEET MAP TAB ─── */}
          {activeTab === "fleet-map" && (
            <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              <div style={card()}>
                <div style={cardTop} />
                <h2 style={sectionTitle}>FLEET MAP - LIVE TRACKING</h2>
                <div style={{ borderRadius: "8px", overflow: "hidden", height: "450px", border: "1px solid rgba(0,229,255,0.2)", marginTop: "12px" }}>
                  <MapComponent latitude={gpsData.latitude} longitude={gpsData.longitude} petrolPumps={petrolPumps} fuelAlertActive={fuelAlertActive} fuelLow={fuelLow} />
                </div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "14px" }}>
                <div style={card()}>
                  <div style={cardTop} />
                  <h2 style={sectionTitle}>ROUTE INFORMATION</h2>
                  <div style={{ marginTop: "12px", display: "flex", flexDirection: "column", gap: "10px" }}>
                    {[
                      { label: "CURRENT POSITION", color: "#00e5ff", lines: [`Lat: ${gpsData.latitude}`, `Lon: ${gpsData.longitude}`] },
                      { label: "SOURCE LOCATION", color: "#22c55e", lines: ["📍 Cold Storage Facility", "Bangalore, Karnataka"] },
                      { label: "DESTINATION", color: "#f97316", lines: ["📍 Distribution Hub", "Chennai, Tamil Nadu"] },
                    ].map(({ label, color, lines }) => (
                      <div key={label} style={{ padding: "10px", background: `${color}12`, border: `1px solid ${color}30`, borderRadius: "6px" }}>
                        <p style={{ fontSize: "9px", color: "#475569", margin: "0 0 4px" }}>{label}</p>
                        {lines.map((l, i) => <p key={i} style={{ fontSize: "11px", color, fontWeight: "700", margin: i > 0 ? "2px 0 0" : 0 }}>{l}</p>)}
                      </div>
                    ))}
                  </div>
                </div>
                <div style={card()}>
                  <div style={cardTop} />
                  <h2 style={sectionTitle}>DELIVERY DETAILS</h2>
                  <div style={{ marginTop: "12px", display: "flex", flexDirection: "column", gap: "10px" }}>
                    {[
                      { label: "ESTIMATED TIME OF ARRIVAL", value: "04:35 PM", sub: "Estimated arrival time at destination", color: "#6366f1" },
                      { label: "TOTAL DISTANCE", value: "348 KM", sub: "Distance to destination", color: "#a78bfa" },
                      { label: "DISTANCE TRAVELED", value: "152 KM", sub: "From source to current position", color: "#22c55e" },
                    ].map(({ label, value, sub, color }) => (
                      <div key={label} style={{ padding: "12px", background: `${color}18`, border: `1px solid ${color}4d`, borderRadius: "6px" }}>
                        <p style={{ fontSize: "9px", color: "#475569", margin: "0 0 6px", fontWeight: "700", textTransform: "uppercase" }}>{label}</p>
                        <p style={{ fontSize: "20px", color, fontWeight: "900", margin: 0 }}>{value}</p>
                        <p style={{ fontSize: "9px", color: "#94a3b8", margin: "4px 0 0" }}>{sub}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <div style={card()}>
                  <div style={cardTop} />
                  <h2 style={sectionTitle}>FUEL STATIONS</h2>
                  <div style={{ marginTop: "12px" }}>
                    <PetrolPumpPanel petrolPumps={petrolPumps} vehicleLocation={gpsData} fuelLow={fuelLow} fuelAlertActive={fuelAlertActive} />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ─── STORAGE LOG TAB ─── */}
          {activeTab === "storage-log" && (
            <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              <div style={card()}>
                <div style={cardTop} />
                <h2 style={sectionTitle}>COLD STORAGE - TEMPERATURE & HUMIDITY LOGS</h2>
                <div style={{ marginTop: "14px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
                  {[
                    { title: "TEMPERATURE TREND", status: tempStatus, color: tempColor, history: tempHistory, current: temperature, unit: "°C", safeLabel: "<8.0°C ✓" },
                    { title: "HUMIDITY TREND", status: humStatus, color: humColor, history: humHistory, current: humidity, unit: "%", safeLabel: "50-70%" },
                  ].map(({ title, status, color, history, current, unit, safeLabel }) => (
                    <div key={title} style={{ padding: "14px", background: "rgba(17,24,39,0.6)", border: "1px solid rgba(0,229,255,0.2)", borderRadius: "8px" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
                        <h3 style={{ fontSize: "11px", fontWeight: "700", color: "#00e5ff", margin: 0, textTransform: "uppercase" }}>{title}</h3>
                        <span style={{ fontSize: "11px", color, fontWeight: "700", background: `${color}20`, padding: "2px 8px", borderRadius: "4px" }}>{status.toUpperCase()}</span>
                      </div>
                      <div style={{ marginBottom: "10px", borderRadius: "6px", overflow: "hidden", border: "1px solid rgba(0,229,255,0.15)" }}>
                        <MiniLineChart data={history} color={color} width={300} height={80} />
                      </div>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <div>
                          <p style={{ fontSize: "9px", color: "#475569", margin: 0 }}>Current</p>
                          <p style={{ fontSize: "18px", fontWeight: "900", color, margin: 0 }}>{current.toFixed(1)}{unit}</p>
                        </div>
                        <div style={{ textAlign: "right" }}>
                          <p style={{ fontSize: "9px", color: "#475569", margin: 0 }}>Safe Range</p>
                          <p style={{ fontSize: "13px", fontWeight: "700", color: "#22c55e", margin: 0 }}>{safeLabel}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div style={card()}>
                <div style={cardTop} />
                <h2 style={sectionTitle}>DETAILED HISTORY LOG</h2>
                <div style={{ marginTop: "12px", maxHeight: "300px", overflowY: "auto", display: "flex", flexDirection: "column", gap: "6px" }}>
                  {tempHistory.slice().reverse().map((entry, idx) => (
                    <div key={idx} style={{ padding: "10px", background: "rgba(0,229,255,0.05)", border: "1px solid rgba(0,229,255,0.15)", borderRadius: "6px", display: "grid", gridTemplateColumns: "80px 1fr 1fr", gap: "10px", alignItems: "center" }}>
                      <span style={{ fontSize: "10px", color: "#475569", fontWeight: "700" }}>{entry.time}</span>
                      <div>
                        <p style={{ fontSize: "9px", color: "#94a3b8", margin: 0 }}>TEMP</p>
                        <p style={{ fontSize: "11px", color: "#00e5ff", fontWeight: "700", margin: 0 }}>{entry.value.toFixed(1)}°C</p>
                      </div>
                      <div style={{ textAlign: "right" }}>
                        <span style={{ fontSize: "9px", color: entry.value > 8 ? "#ff4444" : "#22c55e", fontWeight: "700", background: entry.value > 8 ? "rgba(255,68,68,0.15)" : "rgba(34,197,94,0.15)", padding: "2px 6px", borderRadius: "3px" }}>
                          {entry.value > 8 ? "CRITICAL" : "NORMAL"}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ─── TPMS TAB ─── */}
          {activeTab === "tpms" && (
            <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              <div style={card()}>
                <div style={cardTop} />
                <h2 style={sectionTitle}>TIRE PRESSURE MONITORING SYSTEM (TPMS)</h2>
                <div style={{ marginTop: "14px", display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "12px" }}>
                  {tires.map((tire) => (
                    <div key={tire.number} style={{ padding: "16px", background: "rgba(0,229,255,0.08)", border: "1px solid rgba(0,229,255,0.25)", borderRadius: "8px", textAlign: "center" }}>
                      <div style={{ fontSize: "32px", marginBottom: "8px" }}>🛞</div>
                      <h3 style={{ fontSize: "11px", fontWeight: "700", color: "#00e5ff", margin: "0 0 12px", textTransform: "uppercase" }}>TIRE {tire.number}</h3>
                      <div style={{ padding: "10px", background: "rgba(17,24,39,0.8)", borderRadius: "6px", marginBottom: "10px", border: "1px solid rgba(0,229,255,0.15)" }}>
                        <p style={{ fontSize: "9px", color: "#475569", margin: "0 0 4px" }}>PRESSURE</p>
                        <p style={{ fontSize: "18px", color: "#00e5ff", fontWeight: "900", margin: 0 }}>{tire.pressure !== undefined && tire.pressure !== null ? parseFloat(tire.pressure).toFixed(2) : "--"}</p>
                        <p style={{ fontSize: "8px", color: "#64748b", margin: "2px 0 0" }}>PSI</p>
                      </div>
                      <div style={{ padding: "8px", background: "rgba(17,24,39,0.8)", borderRadius: "6px", marginBottom: "10px", border: "1px solid rgba(0,229,255,0.15)" }}>
                        <p style={{ fontSize: "9px", color: "#475569", margin: "0 0 4px" }}>TEMPERATURE</p>
                        <p style={{ fontSize: "16px", color: "#f59e0b", fontWeight: "900", margin: 0 }}>{tire.temperature !== undefined && tire.temperature !== null ? parseFloat(tire.temperature).toFixed(2) : "--"}°C</p>
                      </div>
                      <span style={{ fontSize: "10px", fontWeight: "700", color: tire.status === "Normal" ? "#22c55e" : "#ef4444", background: tire.status === "Normal" ? "rgba(34,197,94,0.15)" : "rgba(239,68,68,0.15)", padding: "4px 8px", borderRadius: "4px" }}>
                        {tire.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              <div style={card()}>
                <div style={cardTop} />
                <h2 style={sectionTitle}>TPMS SUMMARY & DIAGNOSTICS</h2>
                <div style={{ marginTop: "12px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                  <div style={{ padding: "12px", background: "rgba(34,197,94,0.1)", border: "1px solid rgba(34,197,94,0.3)", borderRadius: "6px" }}>
                    <p style={{ fontSize: "9px", color: "#475569", margin: "0 0 4px", fontWeight: "700" }}>OVERALL STATUS</p>
                    <p style={{ fontSize: "16px", color: "#22c55e", fontWeight: "900", margin: 0 }}>✓ NORMAL</p>
                    <p style={{ fontSize: "9px", color: "#94a3b8", margin: "4px 0 0" }}>All tires within safe parameters</p>
                  </div>
                  <div style={{ padding: "12px", background: "rgba(99,102,241,0.1)", border: "1px solid rgba(99,102,241,0.3)", borderRadius: "6px" }}>
                    <p style={{ fontSize: "9px", color: "#475569", margin: "0 0 4px", fontWeight: "700" }}>LAST CALIBRATION</p>
                    <p style={{ fontSize: "14px", color: "#6366f1", fontWeight: "700", margin: 0 }}>May 5, 2026</p>
                    <p style={{ fontSize: "9px", color: "#94a3b8", margin: "4px 0 0" }}>3 days ago</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ─── FUEL LOGS TAB ─── */}
          {activeTab === "fuel-logs" && (
            <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              <div style={card()}>
                <div style={cardTop} />
                <h2 style={sectionTitle}>FUEL CONSUMPTION ANALYTICS</h2>
                <div style={{ marginTop: "14px", display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "12px" }}>
                  {[
                    { label: "CURRENT FUEL LEVEL", value: `${fuelPct}%`, sub: `${Math.round(fuelPct * 3.2)} KM remaining`, color: "#f97316" },
                    { label: "AVG CONSUMPTION", value: "8.2", sub: "KM per Liter", color: "#a78bfa" },
                    { label: "REFILLS (MONTH)", value: refuelingEvents.length.toString(), sub: "Total refill count", color: "#22c55e" },
                  ].map(({ label, value, sub, color }) => (
                    <div key={label} style={{ padding: "14px", background: `${color}1a`, border: `1px solid ${color}4d`, borderRadius: "6px", textAlign: "center" }}>
                      <p style={{ fontSize: "9px", color: "#475569", margin: "0 0 6px", fontWeight: "700", textTransform: "uppercase" }}>{label}</p>
                      <p style={{ fontSize: "24px", color, fontWeight: "900", margin: 0 }}>{value}</p>
                      <p style={{ fontSize: "9px", color: "#94a3b8", margin: "4px 0 0" }}>{sub}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div style={card()}>
                <div style={cardTop} />
                <h2 style={sectionTitle}>REFUELING EVENTS LOG</h2>
                <div style={{ marginTop: "12px", maxHeight: "400px", overflowY: "auto", display: "flex", flexDirection: "column", gap: "8px" }}>
                  {refuelingEvents.length > 0 ? (
                    refuelingEvents.map((event, idx) => (
                      <div key={idx} style={{ padding: "12px", background: "rgba(34,197,94,0.08)", border: "1px solid rgba(34,197,94,0.25)", borderRadius: "6px", display: "grid", gridTemplateColumns: "70px 1fr 1fr 1fr 1fr", gap: "10px", alignItems: "center" }}>
                        <span style={{ fontSize: "10px", color: "#22c55e", fontWeight: "700" }}>⛽ {event.time}</span>
                        <div>
                          <p style={{ fontSize: "8px", color: "#64748b", margin: "0 0 2px", textTransform: "uppercase", letterSpacing: "0.05em" }}>Location</p>
                          <p style={{ fontSize: "10px", color: "#00e5ff", fontWeight: "700", margin: 0 }}>{event.location}</p>
                        </div>
                        <div>
                          <p style={{ fontSize: "8px", color: "#64748b", margin: "0 0 2px", textTransform: "uppercase" }}>Amount</p>
                          <p style={{ fontSize: "11px", color: "#f97316", fontWeight: "700", margin: 0 }}>{event.amount}L</p>
                        </div>
                        <div>
                          <p style={{ fontSize: "8px", color: "#64748b", margin: "0 0 2px", textTransform: "uppercase" }}>Coordinates</p>
                          <p style={{ fontSize: "9px", color: "#a78bfa", margin: 0 }}>{event.latitude.toFixed(4)}, {event.longitude.toFixed(4)}</p>
                        </div>
                        <div style={{ textAlign: "center" }}>
                          <p style={{ fontSize: "8px", color: "#64748b", margin: "0 0 2px", textTransform: "uppercase" }}>Level After</p>
                          <p style={{ fontSize: "12px", color: "#22c55e", fontWeight: "700", margin: 0 }}>{event.level}%</p>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div style={{ padding: "20px", textAlign: "center", color: "#64748b", fontSize: "9px" }}>No refueling events yet</div>
                  )}
                </div>
              </div>

              <div style={card()}>
                <div style={cardTop} />
                <h2 style={sectionTitle}>FUEL CONSUMPTION HISTORY</h2>
                <div style={{ marginTop: "12px", maxHeight: "300px", overflowY: "auto", display: "flex", flexDirection: "column", gap: "6px" }}>
                  {[
                    { time: "14:30", consumption: 2.5, level: 65 }, { time: "12:15", consumption: 3.2, level: 67 },
                    { time: "10:45", consumption: 2.8, level: 70 }, { time: "08:30", consumption: 3.5, level: 73 },
                    { time: "06:00", consumption: 2.1, level: 76 }, { time: "03:15", consumption: 4.2, level: 78 },
                  ].map((entry, idx) => (
                    <div key={idx} style={{ padding: "10px", background: "rgba(249,115,22,0.05)", border: "1px solid rgba(249,115,22,0.15)", borderRadius: "6px", display: "grid", gridTemplateColumns: "80px 1fr 1fr", gap: "10px", alignItems: "center" }}>
                      <span style={{ fontSize: "10px", color: "#475569", fontWeight: "700" }}>{entry.time}</span>
                      <div>
                        <p style={{ fontSize: "9px", color: "#94a3b8", margin: 0 }}>CONSUMPTION</p>
                        <p style={{ fontSize: "11px", color: "#f97316", fontWeight: "700", margin: 0 }}>{entry.consumption}L</p>
                      </div>
                      <div style={{ textAlign: "right" }}>
                        <p style={{ fontSize: "9px", color: "#64748b", margin: 0 }}>Level</p>
                        <p style={{ fontSize: "12px", color: "#a78bfa", fontWeight: "700", margin: 0 }}>{entry.level}%</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ─── REPORTS TAB ─── */}
          {activeTab === "reports" && (
            <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              <div style={card()}>
                <div style={cardTop} />
                <h2 style={sectionTitle}>FLEET PERFORMANCE REPORTS</h2>
                <div style={{ marginTop: "14px", display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "12px" }}>
                  {[
                    { label: "UPTIME", value: "99.8%", sub: "System availability", color: "#00e5ff" },
                    { label: "TOTAL DISTANCE", value: "1,245", sub: "KM traveled this month", color: "#22c55e" },
                    { label: "DELIVERIES", value: "34", sub: "Successful deliveries", color: "#f97316" },
                  ].map(({ label, value, sub, color }) => (
                    <div key={label} style={{ padding: "14px", background: `${color}1a`, border: `1px solid ${color}40`, borderRadius: "6px" }}>
                      <p style={{ fontSize: "9px", color: "#475569", margin: "0 0 8px", fontWeight: "700", textTransform: "uppercase" }}>{label}</p>
                      <p style={{ fontSize: "20px", color, fontWeight: "900", margin: 0 }}>{value}</p>
                      <p style={{ fontSize: "9px", color: "#94a3b8", margin: "4px 0 0" }}>{sub}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div style={card()}>
                <div style={cardTop} />
                <h2 style={sectionTitle}>COLD CHAIN COMPLIANCE REPORT</h2>
                <div style={{ marginTop: "12px", display: "flex", flexDirection: "column", gap: "10px" }}>
                  {[
                    { label: "Temperature Compliance", value: "98.5% ✓", sub: "Time maintained within safe range (<8°C)" },
                    { label: "Humidity Compliance", value: "97.2% ✓", sub: "Time maintained within optimal range (50-70%)" },
                    { label: "GPS Tracking", value: "100% ✓", sub: "Continuous GPS signal maintained" },
                  ].map(({ label, value, sub }) => (
                    <div key={label} style={{ padding: "12px", background: "rgba(34,197,94,0.08)", border: "1px solid rgba(34,197,94,0.2)", borderRadius: "6px" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <span style={{ fontSize: "11px", color: "#e2e8f0", fontWeight: "700" }}>{label}</span>
                        <span style={{ fontSize: "13px", color: "#22c55e", fontWeight: "900" }}>{value}</span>
                      </div>
                      <p style={{ fontSize: "9px", color: "#64748b", margin: "4px 0 0" }}>{sub}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ═══════════════════════════════════════════════════════════════════════════════ */}
          {/* ─── ALERTS TAB ─────────────────────────────────────────────────────────────── */}
          {/* ═══════════════════════════════════════════════════════════════════════════════ */}
          {activeTab === "alerts" && (
            <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              <div style={card()}>
                <div style={cardTop} />
                <h2 style={sectionTitle}>REAL-TIME ALERTS & NOTIFICATIONS</h2>

                {/* ── Live sensor status strip (mirrors dashboard panel) ── */}
                <div style={{ marginTop: "12px", marginBottom: "14px", padding: "12px", background: "rgba(0,229,255,0.04)", border: "1px solid rgba(0,229,255,0.15)", borderRadius: "8px" }}>
                  <p style={{ fontSize: "9px", color: "#475569", fontWeight: "700", letterSpacing: "0.1em", textTransform: "uppercase", margin: "0 0 10px", fontFamily: "monospace" }}>
                    ● LIVE SENSOR CONDITIONS
                  </p>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
                    {[
                      {
                        icon: "🌡️",
                        label: `Temperature: ${temperature.toFixed(1)}°C`,
                        severity: temperature > 8 ? "CRITICAL" : temperature > 5 ? "WARNING" : "NORMAL",
                        active: temperature > 5,
                      },
                      {
                        icon: "💧",
                        label: `Humidity: ${humidity.toFixed(1)}%`,
                        severity: humidity > 90 ? "CRITICAL" : humidity > 80 ? "WARNING" : "NORMAL",
                        active: humidity > 80,
                      },
                      {
                        icon: "⛽",
                        label: `Fuel: ${fuelPct}%`,
                        severity: fuelLow ? "WARNING" : "NORMAL",
                        active: fuelLow,
                      },
                      {
                        icon: "🆘",
                        label: `SOS: ${isEmergency ? "ACTIVE" : "OK"}`,
                        severity: isEmergency ? "CRITICAL" : "NORMAL",
                        active: isEmergency,
                      },
                    ].map(({ icon, label, severity, active }) => {
                      const sc = severity === "CRITICAL" ? "#ff3b3b" : severity === "WARNING" ? "#ffae00" : "#00ff88";
                      return (
                        <div key={label} style={{ display: "flex", alignItems: "center", gap: "8px", padding: "8px 10px", background: active ? `${sc}12` : "rgba(255,255,255,0.02)", border: `1px solid ${active ? sc + "40" : "rgba(255,255,255,0.05)"}`, borderRadius: "6px" }}>
                          <span style={{ fontSize: "14px" }}>{icon}</span>
                          <span style={{ fontSize: "10px", color: active ? sc : "#64748b", fontWeight: "600", fontFamily: "monospace", flex: 1 }}>{label}</span>
                          <span style={{ fontSize: "8px", color: severity === "WARNING" ? "#000" : "#fff", background: sc, padding: "1px 5px", borderRadius: "3px", fontWeight: "700", animation: active && severity === "CRITICAL" ? "blink 0.9s ease-in-out infinite" : "none" }}>
                            {severity}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* ── Summary counters ── */}
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "12px", marginBottom: "14px" }}>
                  {[
                    { emoji: "🔴", label: "Critical Alerts", color: "#ff4444", count: allAlertsDeduped.filter(a => a.severity === "CRITICAL").length },
                    { emoji: "🟡", label: "Warning Alerts", color: "#ffae00", count: allAlertsDeduped.filter(a => a.severity === "WARNING").length },
                    { emoji: "📋", label: "Total Alerts", color: "#22c55e", count: allAlertsDeduped.length },
                  ].map(({ emoji, label, color, count }) => (
                    <div key={label} style={{ padding: "12px", background: `${color}1a`, border: `1px solid ${color}40`, borderRadius: "6px", textAlign: "center" }}>
                      <p style={{ fontSize: "20px", margin: "0 0 4px" }}>{emoji}</p>
                      <p style={{ fontSize: "16px", color, fontWeight: "900", margin: 0 }}>{count}</p>
                      <p style={{ fontSize: "9px", color: "#64748b", margin: "4px 0 0" }}>{label}</p>
                    </div>
                  ))}
                </div>

                {/* ── Alert History Log ── */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "10px" }}>
                  <h3 style={{ fontSize: "10px", fontWeight: "700", color: "#00e5ff", margin: 0, textTransform: "uppercase" }}>
                    COMPLETE ALERT HISTORY
                    {allAlertsDeduped.length > 0 && (
                      <span style={{ marginLeft: "8px", fontSize: "9px", background: "rgba(0,229,255,0.15)", color: "#00e5ff", padding: "1px 7px", borderRadius: "3px" }}>
                        {allAlertsDeduped.length} entries
                      </span>
                    )}
                  </h3>
                  <button
                    onClick={() => {
                      setAlertHistory([]);
                      setLiveAlerts([]);
                      setAlertBadge(0);
                      activeSensorAlertIdsRef.current = new Set();
                      try { localStorage.removeItem("alertHistory"); } catch {}
                    }}
                    style={{ fontSize: "9px", padding: "4px 8px", background: "rgba(249,115,22,0.15)", border: "1px solid rgba(249,115,22,0.3)", borderRadius: "4px", color: "#f97316", cursor: "pointer", fontWeight: "700", transition: "all 0.2s" }}
                    onMouseEnter={e => e.currentTarget.style.background = "rgba(249,115,22,0.25)"}
                    onMouseLeave={e => e.currentTarget.style.background = "rgba(249,115,22,0.15)"}
                  >
                    🗑️ CLEAR LOG
                  </button>
                </div>

                <div style={{ maxHeight: "450px", overflowY: "auto", display: "flex", flexDirection: "column", gap: "6px" }}>
                  {allAlertsDeduped.length > 0 ? allAlertsDeduped.map((alert) => {
                    const sc = alert.severity === "CRITICAL" ? "#ff4444" : alert.severity === "WARNING" ? "#ffae00" : "#00ff88";
                    const icon = alert.type === "emergency" ? "🆘" : alert.type === "temperature" ? "🌡️" : alert.type === "fuel" ? "⛽" : alert.type === "humidity" ? "💧" : "⚠️";
                    const isSensor = alert.source === "sensor";
                    return (
                      <div key={alert.id} style={{ display: "grid", gridTemplateColumns: "16px 1fr auto auto auto", gap: "8px", padding: "10px 12px", background: `linear-gradient(135deg, ${sc}10 0%, transparent 100%)`, borderLeft: `2px solid ${sc}`, borderRadius: "6px", alignItems: "center", border: `1px solid ${sc}18` }}>
                        <span style={{ fontSize: "12px" }}>{icon}</span>
                        <span style={{ fontSize: "10px", color: "#cbd5e1", fontFamily: "monospace" }}>{alert.message}</span>
                        {isSensor && (
                          <span style={{ fontSize: "8px", color: "#00e5ff", background: "rgba(0,229,255,0.12)", border: "1px solid rgba(0,229,255,0.25)", padding: "1px 5px", borderRadius: "3px", fontWeight: "700", whiteSpace: "nowrap" }}>
                            SENSOR
                          </span>
                        )}
                        <span style={{ fontSize: "9px", color: sc, fontWeight: "700", background: `${sc}20`, padding: "2px 6px", borderRadius: "3px", whiteSpace: "nowrap" }}>{alert.severity}</span>
                        <span style={{ fontSize: "9px", color: "#334155", whiteSpace: "nowrap" }}>{alert.timestamp}</span>
                      </div>
                    );
                  }) : (
                    <div style={{ textAlign: "center", padding: "40px 20px", background: "rgba(0,255,136,0.04)", borderRadius: "8px", border: "1px dashed rgba(0,255,136,0.2)" }}>
                      <p style={{ fontSize: "18px", margin: "0 0 8px" }}>✓</p>
                      <p style={{ fontSize: "12px", color: "#00ff88", fontWeight: "700", fontFamily: "monospace" }}>No Alerts in History</p>
                      <p style={{ fontSize: "9px", color: "#64748b", margin: "4px 0 0" }}>All systems operating normally</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* ─── EMERGENCY STATUS TAB ─── */}
          {activeTab === "emergency-status" && (
            <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              <div style={card({
                border: isEmergency ? "1px solid rgba(255,59,59,0.5)" : "1px solid rgba(239,68,68,0.2)",
                background: isEmergency ? "rgba(30,4,4,0.92)" : "rgba(12,4,4,0.85)",
                boxShadow: isEmergency ? "0 0 40px rgba(255,0,0,0.2)" : "none",
              })}>
                <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "1px", background: "linear-gradient(90deg,transparent,rgba(239,68,68,0.4),transparent)" }} />
                <h2 style={{ ...sectionTitle, color: "#ef4444" }}>EMERGENCY STATUS PANEL</h2>
                <div style={{ marginTop: "20px", display: "flex", flexDirection: "column", alignItems: "center", gap: "20px" }}>
                  <div style={{ width: "120px", height: "120px", borderRadius: "50%", background: "rgba(160,0,0,0.2)", border: `3px solid ${isEmergency ? "#ff0000" : "rgba(239,68,68,0.6)"}`, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: isEmergency ? "0 0 50px rgba(255,0,0,0.7)" : "0 0 20px rgba(239,68,68,0.3)", animation: isEmergency ? "sosPulse 1s ease-in-out infinite" : "none" }}>
                    <div style={{ width: "95px", height: "95px", borderRadius: "50%", background: "radial-gradient(circle,#cc0000,#8b0000)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <span style={{ color: "#fff", fontWeight: "900", fontSize: "24px", letterSpacing: "3px", fontFamily: "monospace" }}>SOS</span>
                    </div>
                  </div>
                  <div style={{ textAlign: "center" }}>
                    <p style={{ fontSize: "18px", fontWeight: "700", color: isEmergency ? "#ff3b3b" : "#ef4444", letterSpacing: "2px", margin: "0 0 8px", animation: isEmergency ? "blink 0.8s ease-in-out infinite" : "none" }}>
                      {isEmergency ? "🚨 EMERGENCY ACTIVE 🚨" : "No Emergency"}
                    </p>
                    <p style={{ fontSize: "14px", color: isEmergency ? "#ff6666" : "#64748b", margin: 0 }}>
                      {isEmergency ? "SOS SIGNAL TRIGGERED" : "System Normal - No SOS"}
                    </p>
                  </div>
                </div>
              </div>
              <div style={card()}>
                <div style={cardTop} />
                <h2 style={sectionTitle}>EMERGENCY CONTACTS & SERVICES</h2>
                <div style={{ marginTop: "12px", display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "12px" }}>
                  {[
                    { icon: "🚓", name: "Police", number: "100", status: "Available" },
                    { icon: "🏥", name: "Ambulance", number: "102", status: "Available" },
                    { icon: "👨‍👩‍👧", name: "Family", number: "9876543210", status: "Notified" },
                  ].map((contact) => (
                    <div key={contact.name} style={{ padding: "14px", background: "rgba(0,229,255,0.08)", border: "1px solid rgba(0,229,255,0.2)", borderRadius: "6px", textAlign: "center" }}>
                      <p style={{ fontSize: "28px", margin: "0 0 8px" }}>{contact.icon}</p>
                      <p style={{ fontSize: "11px", color: "#e2e8f0", fontWeight: "700", margin: "0 0 4px", textTransform: "uppercase" }}>{contact.name}</p>
                      <p style={{ fontSize: "13px", color: "#00e5ff", fontWeight: "700", margin: "0 0 6px", fontFamily: "monospace" }}>{contact.number}</p>
                      <span style={{ fontSize: "9px", color: "#22c55e", fontWeight: "700", background: "rgba(34,197,94,0.15)", padding: "3px 8px", borderRadius: "3px" }}>{contact.status}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div style={card()}>
                <div style={cardTop} />
                <h2 style={sectionTitle}>LAST EMERGENCY TRIGGER</h2>
                <div style={{ marginTop: "12px", padding: "14px", background: "rgba(249,115,22,0.1)", border: "1px solid rgba(249,115,22,0.25)", borderRadius: "6px" }}>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                    <div>
                      <p style={{ fontSize: "9px", color: "#475569", margin: "0 0 4px", fontWeight: "700" }}>DATE & TIME</p>
                      <p style={{ fontSize: "13px", color: "#f97316", fontWeight: "700", margin: 0 }}>Not Triggered</p>
                    </div>
                    <div>
                      <p style={{ fontSize: "9px", color: "#475569", margin: "0 0 4px", fontWeight: "700" }}>LOCATION</p>
                      <p style={{ fontSize: "13px", color: "#f97316", fontWeight: "700", margin: 0 }}>N/A</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

        </main>
      </div>
    </div>
  );
}

export default App;