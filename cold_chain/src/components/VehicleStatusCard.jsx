import { Power, Zap } from "lucide-react";

export function VehicleStatusCard({ status = "STOPPED", fuel_distance = null, fuel_status = null }) {
  const isRunning = status === "RUNNING";

  const getFuelStatus = () => {
    if (!fuel_status) return "UNKNOWN";
    if (fuel_status < 20) return "CRITICAL";
    if (fuel_status < 50) return "LOW";
    return "ADEQUATE";
  };

  const fuelStatusColor = {
    "CRITICAL": "text-red-400",
    "LOW": "text-yellow-400",
    "ADEQUATE": "text-green-400",
    "UNKNOWN": "text-gray-400"
  };

  return (
    <div className="rounded-xl backdrop-blur-md border border-cyan-500/30 bg-slate-800/50 p-6 hover:shadow-lg hover:shadow-cyan-500/20 transition-all">
      <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wide mb-4">Vehicle Status</h3>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Power className={`w-6 h-6 ${isRunning ? "text-green-400" : "text-gray-500"}`} />
            <div>
              <p className="text-xs text-gray-500">Engine</p>
              <p className={`text-lg font-bold ${isRunning ? "text-green-400" : "text-gray-400"}`}>
                {status}
              </p>
            </div>
          </div>
          <div className={`w-3 h-3 rounded-full ${isRunning ? "bg-green-400 animate-pulse" : "bg-gray-500"}`}></div>
        </div>

        <div className="border-t border-slate-600/30 pt-4">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-yellow-400" />
              <span className="text-xs text-gray-500">Fuel Status</span>
            </div>
            <span className={`text-sm font-bold ${fuelStatusColor[getFuelStatus()]}`}>
              {fuel_status || "--"}%
            </span>
          </div>

          {fuel_distance && (
            <div className="text-xs text-gray-400">
              Range: <span className="text-cyan-400 font-semibold">{fuel_distance} km</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
