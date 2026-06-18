import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

export function ForecastChart({ title, data = [] }) {
  const generateMockData = () => {
    return Array.from({ length: 8 }, (_, i) => ({
      time: `${i * 3}h`,
      value: Math.floor(Math.random() * 100)
    }));
  };

  const chartData = data.length > 0 ? data : generateMockData();

  return (
    <div className="rounded-xl backdrop-blur-md border border-cyan-500/30 bg-slate-800/50 p-6">
      <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wide mb-4">{title}</h3>

      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={chartData}>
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
          <Bar dataKey="value" fill="#10b981" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
