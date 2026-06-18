import { Fuel as FuelIcon, MapPin, Zap } from "lucide-react";

export function PetrolPumpPanel({ petrolPumps = [], vehicleLocation = null, fuelLow = false, fuelAlertActive = false }) {
  // Calculate distances from vehicle to petrol pumps
  const calculateDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371; // Earth's radius in km
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLon = ((lon2 - lon1) * Math.PI) / 180;
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  };

  let nearestPumps = [];
  if (vehicleLocation && petrolPumps.length > 0) {
    nearestPumps = petrolPumps
      .map((pump) => ({
        ...pump,
        distance: calculateDistance(
          parseFloat(vehicleLocation.latitude),
          parseFloat(vehicleLocation.longitude),
          parseFloat(pump.latitude),
          parseFloat(pump.longitude)
        ),
      }))
      .sort((a, b) => a.distance - b.distance)
      .slice(0, 3);
  }

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "8px",
        background: "linear-gradient(135deg, rgba(8,20,35,0.9) 0%, rgba(0,20,40,0.8) 100%)",
        border: `1px solid ${fuelAlertActive ? "rgba(255,68,68,0.6)" : "rgba(0,229,255,0.25)"}`,
        borderRadius: "8px",
        padding: "12px",
        transition: "all 0.3s ease",
      }}
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
          marginBottom: "4px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: "20px",
            height: "20px",
            borderRadius: "50%",
            background: fuelAlertActive ? "rgba(255,68,68,0.2)" : "rgba(0,229,255,0.1)",
            border: `1px solid ${fuelAlertActive ? "rgba(255,68,68,0.6)" : "rgba(0,229,255,0.4)"}`,
          }}
        >
          <FuelIcon style={{ width: "12px", height: "12px", color: fuelAlertActive ? "#ff4444" : "#00e5ff" }} />
        </div>
        <span style={{ fontSize: "11px", fontWeight: "700", color: fuelAlertActive ? "#ff4444" : "#00e5ff", letterSpacing: "0.05em", textTransform: "uppercase", fontFamily: "monospace" }}>
          {fuelAlertActive ? "🚨 FUEL ALERT ACTIVE" : "NEAREST PETROL STATIONS"}
        </span>
        {fuelAlertActive && (
          <span
            style={{
              fontSize: "11px",
              fontWeight: "700",
              color: "#ff4444",
              animation: "blink 0.8s ease-in-out infinite",
              marginLeft: "auto",
            }}
          >
            ⚡ URGENT
          </span>
        )}
      </div>

      {/* Status indicator */}
      <div style={{ fontSize: "9px", color: fuelAlertActive ? "#ff6666" : fuelLow ? "#ffaa00" : "#00e5ff", fontFamily: "monospace", marginBottom: "4px" }}>
        {fuelAlertActive ? "⚠️ Find fuel station immediately!" : fuelLow ? "⚠️ Fuel level low - nearby stations:" : "✓ Nearby fuel options:"}
      </div>

      {/* Stations list or empty state */}
      {nearestPumps.length > 0 ? (
        <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
          {nearestPumps.map((pump, idx) => (
            <div
              key={`${pump.name}-${idx}`}
              style={{
                display: "grid",
                gridTemplateColumns: "14px 1fr 40px",
                gap: "8px",
                padding: "8px 10px",
                background: fuelAlertActive ? "rgba(255,68,68,0.08)" : "rgba(0,229,255,0.05)",
                border: `1px solid ${fuelAlertActive ? "rgba(255,68,68,0.2)" : "rgba(0,229,255,0.15)"}`,
                borderRadius: "6px",
                alignItems: "center",
                transition: "all 0.2s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = fuelAlertActive ? "rgba(255,68,68,0.15)" : "rgba(0,229,255,0.1)";
                e.currentTarget.style.borderColor = fuelAlertActive ? "rgba(255,68,68,0.4)" : "rgba(0,229,255,0.3)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = fuelAlertActive ? "rgba(255,68,68,0.08)" : "rgba(0,229,255,0.05)";
                e.currentTarget.style.borderColor = fuelAlertActive ? "rgba(255,68,68,0.2)" : "rgba(0,229,255,0.15)";
              }}
            >
              {/* Rank/Icon */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "11px",
                  fontWeight: "700",
                  color: fuelAlertActive ? "#ff4444" : "#00e5ff",
                }}
              >
                {idx === 0 && fuelAlertActive ? "🚨" : idx === 0 ? "📍" : idx === 1 ? "📌" : "📍"}
              </div>

              {/* Station details */}
              <div style={{ display: "flex", flexDirection: "column", gap: "1px" }}>
                <div style={{ fontSize: "9px", fontWeight: "700", color: "#e2e8f0", letterSpacing: "0.02em" }}>
                  {pump.name}
                </div>
                <div style={{ fontSize: "8px", color: "#64748b" }}>
                  {pump.latitude?.toFixed(4)}, {pump.longitude?.toFixed(4)}
                </div>
              </div>

              {/* Distance */}
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-end",
                  gap: "1px",
                }}
              >
                <div style={{ fontSize: "9px", fontWeight: "700", color: fuelAlertActive ? "#ff6666" : "#00e5ff" }}>
                  {pump.distance.toFixed(1)} km
                </div>
                <div style={{ fontSize: "7px", color: "#475569" }}>away</div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div
          style={{
            padding: "12px",
            textAlign: "center",
            fontSize: "9px",
            color: "#64748b",
            background: "rgba(255,255,255,0.02)",
            borderRadius: "6px",
            fontStyle: "italic",
          }}
        >
          {petrolPumps.length === 0 ? "No petrol pump data available" : "Calculating nearest stations..."}
        </div>
      )}

      {/* Alert indicator */}
      {fuelAlertActive && (
        <div
          style={{
            marginTop: "4px",
            padding: "6px 8px",
            background: "rgba(255,68,68,0.15)",
            border: "1px solid rgba(255,68,68,0.3)",
            borderRadius: "4px",
            fontSize: "8px",
            color: "#ff6666",
            textAlign: "center",
            fontWeight: "700",
            animation: "blink 1s ease-in-out infinite",
            fontFamily: "monospace",
            letterSpacing: "0.05em",
          }}
        >
          ⚠️ FUEL STATION ALERT TRIGGERED
        </div>
      )}
    </div>
  );
}
