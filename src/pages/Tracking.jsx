import { useEffect, useState } from "react";
import MapboxView from "../components/MapboxView.jsx";

export default function Tracking() {
  const [buses, setBuses] = useState([
    { id: "B-21", lat: 28.61, lng: 77.21 },
    { id: "B-34", lat: 28.65, lng: 77.18 },
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setBuses((prev) =>
        prev.map((b) => ({
          ...b,
          lat: b.lat + (Math.random() - 0.5) * 0.01,
          lng: b.lng + (Math.random() - 0.5) * 0.01,
        }))
      );
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
      <div className="xl:col-span-2 h-[520px] bg-white border border-slate-200 rounded-xl p-2">
        <MapboxView markers={buses} />
      </div>
      <div className="bg-white border border-slate-200 rounded-xl p-4">
        <div className="font-semibold text-slate-900 mb-2">Active Buses</div>
        <ul className="space-y-2">
          {buses.map((b) => (
            <li
              key={b.id}
              className="p-3 border border-slate-200 rounded-lg flex items-center justify-between"
            >
              <div className="text-sm font-medium text-slate-900">{b.id}</div>
              <div className="text-xs text-slate-600">
                {b.lat.toFixed(3)}, {b.lng.toFixed(3)}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
