import { useState } from "react";

export default function Alerts() {
  const [alerts, setAlerts] = useState([
    {
      id: "A-1",
      title: "Route R-07 Delay",
      message: "Traffic congestion near Tech Park",
      time: "10:15 AM",
    },
  ]);

  const onSubmit = (e) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const next = Object.fromEntries(form.entries());
    setAlerts((prev) => [
      {
        id: `A-${prev.length + 1}`,
        time: new Date().toLocaleTimeString(),
        ...next,
      },
      ...prev,
    ]);
    e.currentTarget.reset();
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
      <div className="bg-white border border-slate-200 rounded-xl p-4">
        <div className="font-semibold text-slate-900 mb-2">Send Alert</div>
        <form onSubmit={onSubmit} className="space-y-3">
          <div>
            <label className="block text-sm text-slate-700 mb-1">Title</label>
            <input
              name="title"
              required
              className="w-full border border-slate-300 rounded-md px-3 py-2"
            />
          </div>
          <div>
            <label className="block text-sm text-slate-700 mb-1">Message</label>
            <textarea
              name="message"
              rows="4"
              required
              className="w-full border border-slate-300 rounded-md px-3 py-2"
            />
          </div>
          <button className="px-3 py-2 rounded-md bg-slate-900 text-white">
            Send
          </button>
        </form>
      </div>
      <div className="xl:col-span-2 bg-white border border-slate-200 rounded-xl p-4">
        <div className="font-semibold text-slate-900 mb-2">Alert History</div>
        <ul className="space-y-2">
          {alerts.map((a) => (
            <li key={a.id} className="p-3 border border-slate-200 rounded-lg">
              <div className="flex justify-between">
                <div className="font-medium text-slate-900">{a.title}</div>
                <div className="text-xs text-slate-500">{a.time}</div>
              </div>
              <div className="text-sm text-slate-700 mt-1">{a.message}</div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
