import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

export function MapComponent({ latitude, longitude, petrolPumps = [], fuelAlertActive = false }) {
  const mapContainer = useRef(null);
  const map = useRef(null);
  const markerRef = useRef(null);
  const petrolPumpMarkersRef = useRef({});

  const DEFAULT_LAT = 12.731590;
  const DEFAULT_LNG = 77.708040;

  const lat = parseFloat(latitude) || DEFAULT_LAT;
  const lng = parseFloat(longitude) || DEFAULT_LNG;

  // Create custom icons
  const createVehicleIcon = () =>
    L.divIcon({
      html: `
        <div style="width:40px;height:40px;background:rgba(0,229,255,0.15);border:2px solid #00e5ff;border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:0 0 16px #00e5ff88;">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="#00e5ff">
            <path d="M20 8h-3V4H3c-1.1 0-2 .9-2 2v11h2c0 1.66 1.34 3 3 3s3-1.34 3-3h6c0 1.66 1.34 3 3 3s3-1.34 3-3h2v-5l-3-4zM6 18.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm13.5-9l1.96 2.5H17V9.5h2.5zm-1.5 9c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z"/>
          </svg>
        </div>
      `,
      className: "",
      iconSize: [40, 40],
      iconAnchor: [20, 20],
      popupAnchor: [0, -20],
    });

  const createPetrolPumpIcon = (isAlert = false) =>
    L.divIcon({
      html: `
        <div style="width:36px;height:36px;background:${isAlert ? "rgba(255,68,68,0.15)" : "rgba(255,193,7,0.15)"};border:2px solid ${isAlert ? "#ff4444" : "#ffc107"};border-radius:6px;display:flex;align-items:center;justify-content:center;box-shadow:0 0 12px ${isAlert ? "#ff444488" : "#ffc10766"};animation:${isAlert ? "blink 0.8s ease-in-out infinite" : "none"};">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="${isAlert ? "#ff4444" : "#ffc107"}">
            <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/>
          </svg>
        </div>
      `,
      className: "",
      iconSize: [36, 36],
      iconAnchor: [18, 18],
      popupAnchor: [0, -18],
    });

  // Initialize map and vehicle marker
  useEffect(() => {
    if (!mapContainer.current) return;

    if (!map.current) {
      map.current = L.map(mapContainer.current).setView([lat, lng], 14);

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "© OpenStreetMap contributors",
        maxZoom: 18,
      }).addTo(map.current);

      markerRef.current = L.marker([lat, lng], { icon: createVehicleIcon() })
        .addTo(map.current)
        .bindPopup(
          `<div style="font-family:monospace;font-size:11px;color:#00e5ff;">
            <div style="font-weight:bold;margin-bottom:6px;">🚗 VEHICLE</div>
            <div>Lat: ${lat.toFixed(6)}</div>
            <div>Lng: ${lng.toFixed(6)}</div>
          </div>`
        );
    } else {
      if (markerRef.current) {
        markerRef.current.setLatLng([lat, lng]);
      }
      map.current.setView([lat, lng], 14);
    }
  }, []);

  // Update vehicle marker position
  useEffect(() => {
    if (map.current && markerRef.current) {
      markerRef.current.setLatLng([lat, lng]);
      markerRef.current.setPopupContent(
        `<div style="font-family:monospace;font-size:11px;color:#00e5ff;">
          <div style="font-weight:bold;margin-bottom:6px;">🚗 VEHICLE</div>
          <div>Lat: ${lat.toFixed(6)}</div>
          <div>Lng: ${lng.toFixed(6)}</div>
        </div>`
      );
    }
  }, [lat, lng]);

  // Update petrol pump markers
  useEffect(() => {
    if (!map.current) return;

    // Remove old markers
    Object.values(petrolPumpMarkersRef.current).forEach((marker) => map.current.removeLayer(marker));
    petrolPumpMarkersRef.current = {};

    // Add new markers
    if (petrolPumps && petrolPumps.length > 0) {
      petrolPumps.forEach((pump, idx) => {
        const pLat = parseFloat(pump.latitude);
        const pLng = parseFloat(pump.longitude);

        if (!isNaN(pLat) && !isNaN(pLng)) {
          const marker = L.marker([pLat, pLng], {
            icon: createPetrolPumpIcon(fuelAlertActive),
          })
            .addTo(map.current)
            .bindPopup(
              `<div style="font-family:monospace;font-size:10px;color:${fuelAlertActive ? "#ff4444" : "#ffc107"};">
                <div style="font-weight:bold;margin-bottom:4px;">⛽ ${pump.name}</div>
                <div>Lat: ${pLat.toFixed(6)}</div>
                <div>Lng: ${pLng.toFixed(6)}</div>
                ${fuelAlertActive ? '<div style="margin-top:4px;color:#ff4444;font-weight:bold;">🚨 ALERT ACTIVE</div>' : ""}
              </div>`
            );

          petrolPumpMarkersRef.current[`pump-${idx}`] = marker;
        }
      });
    }
  }, [petrolPumps, fuelAlertActive]);

  return (
    <div
      ref={mapContainer}
      style={{
        width: "100%",
        height: "100%",
        borderRadius: "8px",
        overflow: "hidden",
        border: `1px solid ${fuelAlertActive ? "rgba(255,68,68,0.3)" : "rgba(0,229,255,0.3)"}`,
        minHeight: "300px",
        transition: "all 0.3s ease",
      }}
    />
  );
}
