import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

export function GaugeChart({ title, value, max, unit, warning = 70, critical = 90 }) {
  const percentage = Math.min((value / max) * 100, 100);

  const getColor = () => {
    if (percentage >= critical) return "#ef4444"; // red
    if (percentage >= warning) return "#eab308"; // yellow
    return "#06b6d4"; // cyan
  };

  const data = [
    { name: "filled", value: percentage },
    { name: "empty", value: 100 - percentage }
  ];

  const getStatus = () => {
    if (percentage >= critical) return "CRITICAL";
    if (percentage >= warning) return "WARNING";
    return "NORMAL";
  };

  return (
    <div className="rounded-xl backdrop-blur-md border border-cyan-500/30 bg-slate-800/50 p-6 hover:shadow-lg hover:shadow-cyan-500/20 transition-all">
      <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wide mb-4">{title}</h3>

      <div className="flex items-center justify-center mb-4">
        <div className="relative w-48 h-48">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={85}
                fill="#8884d8"
                dataKey="value"
                startAngle={180}
                endAngle={0}
              >
                <Cell fill={getColor()} />
                <Cell fill="rgba(100, 116, 139, 0.3)" />
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-3xl font-bold text-cyan-400">{value}</span>
            <span className="text-xs text-gray-400">{unit}</span>
          </div>
        </div>
      </div>

      <div className="text-center space-y-2">
        <p className={`text-sm font-semibold ${
          getStatus() === "CRITICAL" ? "text-red-400" :
          getStatus() === "WARNING" ? "text-yellow-400" :
          "text-green-400"
        }`}>
          {getStatus()}
        </p>
        <p className="text-xs text-gray-500">{percentage.toFixed(1)}% of capacity</p>
      </div>
    </div>
  );
}
