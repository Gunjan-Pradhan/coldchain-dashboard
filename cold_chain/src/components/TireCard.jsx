import { AlertTriangle, CheckCircle } from "lucide-react";

export function TireCard({ tireNumber, pressure, temperature, status = "normal" }) {
  const getStatusColor = () => {
    if (status === "critical") return "border-red-500/50 bg-red-500/5";
    if (status === "warning") return "border-yellow-500/50 bg-yellow-500/5";
    return "border-green-500/50 bg-green-500/5";
  };

  const getStatusIcon = () => {
    if (status === "critical") return <AlertTriangle className="w-5 h-5 text-red-400" />;
    if (status === "warning") return <AlertTriangle className="w-5 h-5 text-yellow-400" />;
    return <CheckCircle className="w-5 h-5 text-green-400" />;
  };

  return (
    <div className={`
      rounded-lg backdrop-blur-md border transition-all duration-300
      ${getStatusColor()} p-4 hover:shadow-lg hover:shadow-cyan-500/10
    `}>
      <div className="flex items-center justify-between mb-3">
        <h4 className="text-lg font-bold text-cyan-400">Tire {tireNumber}</h4>
        {getStatusIcon()}
      </div>

      <div className="space-y-2">
        <div className="flex justify-between items-center">
          <span className="text-sm text-gray-400">Pressure</span>
          <span className={`font-semibold ${
            status === "critical" ? "text-red-400" :
            status === "warning" ? "text-yellow-400" :
            "text-green-400"
          }`}>
            {pressure || "--"} kPa
          </span>
        </div>

        <div className="flex justify-between items-center">
          <span className="text-sm text-gray-400">Temperature</span>
          <span className="text-cyan-400 font-semibold">{temperature || "--"}°C</span>
        </div>

        <div className="mt-3 pt-3 border-t border-slate-600/30">
          <span className={`text-xs font-semibold uppercase ${
            status === "critical" ? "text-red-400" :
            status === "warning" ? "text-yellow-400" :
            "text-green-400"
          }`}>
            {status === "normal" ? "✓ Normal" : status === "warning" ? "⚠ Warning" : "✗ Critical"}
          </span>
        </div>
      </div>
    </div>
  );
}
