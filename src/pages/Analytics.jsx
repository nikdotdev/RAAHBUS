import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";

const COLORS = ["#0f172a", "#64748b"];

export default function Analytics() {
  const onTimeData = [
    { name: "On Time", value: 78 },
    { name: "Delayed", value: 22 },
  ];
  const demandData = [
    { route: "R-01", passengers: 1200 },
    { route: "R-07", passengers: 1800 },
    { route: "R-12", passengers: 950 },
  ];

  return (
    <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
      <div className="p-4 bg-white border border-slate-200 rounded-xl">
        <div className="font-semibold text-slate-900 mb-2">
          On-time vs Delayed
        </div>
        <div className="h-64">
          <ResponsiveContainer>
            <PieChart>
              <Pie
                data={onTimeData}
                innerRadius={60}
                outerRadius={80}
                dataKey="value"
              >
                {onTimeData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div className="p-4 bg-white border border-slate-200 rounded-xl">
        <div className="font-semibold text-slate-900 mb-2">
          Passenger Demand by Route
        </div>
        <div className="h-64">
          <ResponsiveContainer>
            <BarChart data={demandData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="route" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="passengers" fill="#0f172a" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
