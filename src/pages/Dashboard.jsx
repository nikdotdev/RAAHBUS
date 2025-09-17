import CardStat from "../components/CardStat.jsx";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

const sample = [
  { name: "Mon", onTime: 92 },
  { name: "Tue", onTime: 88 },
  { name: "Wed", onTime: 94 },
  { name: "Thu", onTime: 90 },
  { name: "Fri", onTime: 96 },
];

export default function Dashboard() {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <CardStat title="Total Buses" value="128" />
        <CardStat title="Active Drivers" value="93" />
        <CardStat title="On-Time %" value="92%" subtitle="Last 24h" />
        <CardStat title="Alerts Sent" value="12" subtitle="This week" />
      </div>
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <div className="p-4 bg-white border border-slate-200 rounded-xl">
          <div className="font-semibold text-slate-900 mb-2">On-Time Trend</div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={sample}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis domain={[80, 100]} />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="onTime"
                  stroke="#0f172a"
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="p-4 bg-white border border-slate-200 rounded-xl">
          <div className="font-semibold text-slate-900 mb-2">Notes</div>
          <p className="text-sm text-slate-600">
            Welcome to RaahBus Admin. Use the sidebar to manage entities and
            monitor live activity.
          </p>
        </div>
      </div>
    </div>
  );
}
