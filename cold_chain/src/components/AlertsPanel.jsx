import { AlertTriangle, AlertCircle, Zap } from "lucide-react";

export function AlertsPanel({ alerts = {} }) {
  const alertItems = [
    {
      id: "temperature",
      title: "Temperature Alert",
      message: alerts.temp_alert,
      icon: AlertTriangle,
      color: "text-red-400",
      bgColor: "bg-red-500/10",
      borderColor: "border-red-500/30"
    },
    {
      id: "fuel",
      title: "Fuel Alert",
      message: alerts.fuel_alert,
      icon: AlertCircle,
      color: "text-yellow-400",
      bgColor: "bg-yellow-500/10",
      borderColor: "border-yellow-500/30"
    },
    {
      id: "emergency",
      title: "Emergency Status",
      message: alerts.emergency,
      icon: Zap,
      color: alerts.emergency === "TRIGGERED" ? "text-red-400" : "text-green-400",
      bgColor: alerts.emergency === "TRIGGERED" ? "bg-red-500/10" : "bg-green-500/10",
      borderColor: alerts.emergency === "TRIGGERED" ? "border-red-500/30" : "border-green-500/30"
    }
  ];

  const activeAlerts = alertItems.filter(alert => alert.message);

  return (
    <div className="space-y-3">
      {activeAlerts.length === 0 ? (
        <div className="rounded-xl backdrop-blur-md border border-green-500/30 bg-green-500/5 p-6">
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
            <div>
              <p className="text-sm font-semibold text-green-400">All Systems Normal</p>
              <p className="text-xs text-gray-400 mt-1">No active alerts</p>
            </div>
          </div>
        </div>
      ) : (
        activeAlerts.map((alert) => {
          const Icon = alert.icon;
          return (
            <div
              key={alert.id}
              className={`rounded-xl backdrop-blur-md border ${alert.borderColor} ${alert.bgColor} p-4 animate-pulse`}
            >
              <div className="flex items-start gap-3">
                <Icon className={`w-5 h-5 ${alert.color} flex-shrink-0 mt-0.5`} />
                <div>
                  <p className={`text-sm font-semibold ${alert.color}`}>{alert.title}</p>
                  <p className="text-xs text-gray-300 mt-1">{alert.message}</p>
                </div>
              </div>
            </div>
          );
        })
      )}
    </div>
  );
}
