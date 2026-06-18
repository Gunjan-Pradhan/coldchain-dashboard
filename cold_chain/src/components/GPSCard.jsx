import { MapPin } from "lucide-react";

export function GPSCard({ latitude, longitude, accuracy = null }) {
  const DEFAULT_LAT = "12.731590";
  const DEFAULT_LNG = "77.708040";

  const displayLat = latitude || DEFAULT_LAT;
  const displayLng = longitude || DEFAULT_LNG;
  const isDefault = !latitude || !longitude;

  const openInMaps = () => {
    const url = `https://www.google.com/maps/search/${displayLat},${displayLng}`;
    window.open(url, "_blank");
  };

  return (
    <div className="rounded-xl backdrop-blur-md border border-cyan-500/30 bg-slate-800/50 p-6 hover:shadow-lg hover:shadow-cyan-500/20 transition-all">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wide">GPS Location</h3>
        <MapPin className="w-5 h-5 text-cyan-400" />
      </div>

      <div className="space-y-3 mb-4">
        <div className="bg-slate-700/30 rounded-lg p-3">
          <p className="text-xs text-gray-500 mb-1">Latitude</p>
          <p className="text-lg font-mono font-semibold text-cyan-400">{displayLat}</p>
        </div>

        <div className="bg-slate-700/30 rounded-lg p-3">
          <p className="text-xs text-gray-500 mb-1">Longitude</p>
          <p className="text-lg font-mono font-semibold text-cyan-400">{displayLng}</p>
        </div>
      </div>

      {isDefault && (
        <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-3 mb-4">
          <p className="text-xs text-yellow-400">Using default coordinates (GPS unavailable)</p>
        </div>
      )}

      <button
        onClick={openInMaps}
        className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white font-semibold py-2 rounded-lg transition-all duration-300 text-sm"
      >
        View on Map
      </button>
    </div>
  );
}
