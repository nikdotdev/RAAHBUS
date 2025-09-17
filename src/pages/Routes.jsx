import { useState } from "react";
import MapboxView from "../components/MapboxView.jsx";
import Modal from "../components/Modal.jsx";

export default function RoutesPage() {
  const [open, setOpen] = useState(false);
  const [routes, setRoutes] = useState([
    { id: "R-12", name: "City Center - Airport" },
    { id: "R-07", name: "Old Town - Tech Park" },
  ]);

  const onSubmit = (e) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const next = Object.fromEntries(form.entries());
    setRoutes((prev) => [
      ...prev,
      { id: next.id || `R-${prev.length + 1}`, name: next.name },
    ]);
    setOpen(false);
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold text-slate-900">Routes & Stops</h2>
        <button
          onClick={() => setOpen(true)}
          className="px-3 py-2 rounded-md bg-slate-900 text-white"
        >
          Add Route
        </button>
      </div>
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <div className="xl:col-span-2 h-[480px] bg-white border border-slate-200 rounded-xl p-2">
          <MapboxView />
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-4">
          <div className="font-semibold text-slate-900 mb-2">Routes</div>
          <ul className="space-y-2">
            {routes.map((r) => (
              <li
                key={r.id}
                className="p-3 border border-slate-200 rounded-lg flex justify-between items-center"
              >
                <div>
                  <div className="text-sm font-medium text-slate-900">
                    {r.id}
                  </div>
                  <div className="text-xs text-slate-600">{r.name}</div>
                </div>
                <button
                  className="text-xs text-red-600"
                  onClick={() =>
                    setRoutes((prev) => prev.filter((x) => x.id !== r.id))
                  }
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title="Add Route">
        <form onSubmit={onSubmit} className="space-y-3">
          <div>
            <label className="block text-sm text-slate-700 mb-1">
              Route ID
            </label>
            <input
              name="id"
              className="w-full border border-slate-300 rounded-md px-3 py-2"
            />
          </div>
          <div>
            <label className="block text-sm text-slate-700 mb-1">Name</label>
            <input
              name="name"
              required
              className="w-full border border-slate-300 rounded-md px-3 py-2"
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="px-3 py-2 rounded-md border border-slate-300"
            >
              Cancel
            </button>
            <button className="px-3 py-2 rounded-md bg-slate-900 text-white">
              Save
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
