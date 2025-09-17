import { useMemo, useState } from "react";
import Table from "../components/Table.jsx";
import Modal from "../components/Modal.jsx";
import { useAdmin } from "../store/AdminContext.jsx";

export default function Buses() {
  const { drivers, buses, addBus, updateBus, removeBus } = useAdmin();
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  const viewRows = useMemo(
    () =>
      buses.map((b) => ({
        id: b.id,
        route: b.route,
        driver: b.driverId
          ? drivers.find((d) => d.id === b.driverId)?.name || b.driverId
          : "-",
        status: b.status,
      })),
    [buses, drivers]
  );

  const columns = useMemo(
    () => [
      { key: "id", header: "Bus ID" },
      { key: "route", header: "Route" },
      { key: "driver", header: "Assigned Driver" },
      { key: "status", header: "Status" },
    ],
    []
  );

  const onEdit = (row) => {
    setEditing(buses.find((b) => b.id === row.id));
    setOpen(true);
  };
  const onDelete = (row) => removeBus(row.id);

  const onSubmit = (e) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const next = Object.fromEntries(form.entries());
    const payload = {
      id: next.id,
      route: next.route,
      status: next.status,
      driverId: next.driverId || null,
    };
    if (editing) updateBus(editing.id, payload);
    else addBus(payload);
    setOpen(false);
    setEditing(null);
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold text-slate-900">Buses</h2>
        <button
          onClick={() => {
            setEditing(null);
            setOpen(true);
          }}
          className="px-3 py-2 rounded-md bg-slate-900 text-white"
        >
          Add Bus
        </button>
      </div>
      <Table
        columns={columns}
        data={viewRows}
        onEdit={onEdit}
        onDelete={onDelete}
      />

      <Modal
        open={open}
        onClose={() => {
          setOpen(false);
          setEditing(null);
        }}
        title={editing ? "Edit Bus" : "Add Bus"}
      >
        <form onSubmit={onSubmit} className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm text-slate-700 mb-1">
                Bus ID
              </label>
              <input
                name="id"
                defaultValue={editing?.id}
                required
                className="w-full border border-slate-300 rounded-md px-3 py-2"
              />
            </div>
            <div>
              <label className="block text-sm text-slate-700 mb-1">Route</label>
              <input
                name="route"
                defaultValue={editing?.route}
                required
                className="w-full border border-slate-300 rounded-md px-3 py-2"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm text-slate-700 mb-1">
                Assigned Driver
              </label>
              <select
                name="driverId"
                defaultValue={editing?.driverId || ""}
                className="w-full border border-slate-300 rounded-md px-3 py-2"
              >
                <option value="">None</option>
                {drivers.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm text-slate-700 mb-1">
                Status
              </label>
              <select
                name="status"
                defaultValue={editing?.status || "Active"}
                className="w-full border border-slate-300 rounded-md px-3 py-2"
              >
                <option>Active</option>
                <option>Maintenance</option>
                <option>Inactive</option>
              </select>
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                setEditing(null);
              }}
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
