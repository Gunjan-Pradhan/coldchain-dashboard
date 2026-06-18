import { AlertTriangle, TrendingUp, TrendingDown } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

export function TemperatureChart({ data = [] }) {
  const generateMockData = () => {
    return Array.from({ length: 20 }, (_, i) => ({
      time: `${i}m`,
      temperature: 20 + Math.random() * 15 - 5
    }));
  };

  const chartData = data.length > 0 ? data : generateMockData();

  return (
    <div className="rounded-xl backdrop-blur-md border border-cyan-500/30 bg-slate-800/50 p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wide">Temperature Trend</h3>
        <TrendingUp className="w-5 h-5 text-cyan-400" />
      </div>

      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(100, 116, 139, 0.2)" />
          <XAxis stroke="rgba(148, 163, 184, 0.5)" />
          <YAxis stroke="rgba(148, 163, 184, 0.5)" />
          <Tooltip
            contentStyle={{
              backgroundColor: "rgba(30, 41, 59, 0.9)",
              border: "1px solid rgba(6, 182, 212, 0.3)",
              borderRadius: "8px"
            }}
            labelStyle={{ color: "#06b6d4" }}
          />
          <Line
            type="monotone"
            dataKey="temperature"
            stroke="#06b6d4"
            dot={false}
            strokeWidth={2}
            isAnimationActive={true}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
