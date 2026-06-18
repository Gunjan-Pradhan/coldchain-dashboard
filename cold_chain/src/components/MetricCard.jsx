import { AlertTriangle } from "lucide-react";

export function MetricCard({ title, value, unit, icon: Icon, status = "normal", alert = false }) {
  const statusColors = {
    normal: "border-cyan-500/30 hover:border-cyan-500/60 bg-slate-800/50",
    warning: "border-yellow-500/50 bg-slate-800/50 border-b-2",
    critical: "border-red-500/50 bg-slate-800/50 border-b-2 animate-pulse"
  };

  const textColors = {
    normal: "text-gray-400",
    warning: "text-yellow-400",
    critical: "text-red-400"
  };

  return (
    <div
      className={`
        rounded-xl backdrop-blur-md border transition-all duration-300
        ${statusColors[status]} p-6 hover:shadow-lg hover:shadow-cyan-500/20
      `}
    >
      <div className="flex items-start justify-between mb-4">
        <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wide">{title}</h3>
        {Icon && <Icon className={`w-5 h-5 ${textColors[status]}`} />}
      </div>

      <div className="space-y-2">
        <div className="flex items-baseline gap-2">
          <span className={`text-4xl font-bold ${textColors[status]}`}>
            {value || "--"}
          </span>
          {unit && <span className="text-lg text-gray-500">{unit}</span>}
        </div>

        {alert && (
          <div className="flex items-center gap-2 pt-2 border-t border-red-500/30">
            <AlertTriangle className="w-4 h-4 text-red-400" />
            <span className="text-xs text-red-400 font-semibold">{alert}</span>
          </div>
        )}
      </div>
    </div>
  );
}
