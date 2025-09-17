import { useMemo, useState } from "react";
import Table from "../components/Table.jsx";
import Modal from "../components/Modal.jsx";
import { useAdmin } from "../store/AdminContext.jsx";

export default function Drivers() {
  const { drivers, buses, addDriver, updateDriver, removeDriver } = useAdmin();
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  const viewRows = useMemo(
    () =>
      drivers.map((d) => ({
        id: d.id,
        name: d.name,
        phone: d.phone,
        bus: d.busId || "-",
        status: d.status,
      })),
    [drivers]
  );

  const columns = useMemo(
    () => [
      { key: "name", header: "Name" },
      { key: "phone", header: "Phone" },
      { key: "bus", header: "Assigned Bus" },
      { key: "status", header: "Status" },
    ],
    []
  );

  const onEdit = (row) => {
    setEditing(drivers.find((d) => d.id === row.id));
    setOpen(true);
  };
  const onDelete = (row) => removeDriver(row.id);

  const onSubmit = (e) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const next = Object.fromEntries(form.entries());
    const payload = {
      name: next.name,
      phone: next.phone,
      status: next.status,
      busId: next.busId || null,
    };
    if (editing) updateDriver(editing.id, payload);
    else addDriver(payload);
    setOpen(false);
    setEditing(null);
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold text-slate-900">Drivers</h2>
        <button
          onClick={() => {
            setEditing(null);
            setOpen(true);
          }}
          className="px-3 py-2 rounded-md bg-slate-900 text-white"
        >
          Add Driver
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
        title={editing ? "Edit Driver" : "Add Driver"}
      >
        <form onSubmit={onSubmit} className="space-y-3">
          <div>
            <label className="block text-sm text-slate-700 mb-1">Name</label>
            <input
              name="name"
              defaultValue={editing?.name}
              required
              className="w-full border border-slate-300 rounded-md px-3 py-2"
            />
          </div>
          <div>
            <label className="block text-sm text-slate-700 mb-1">Phone</label>
            <input
              name="phone"
              defaultValue={editing?.phone}
              required
              className="w-full border border-slate-300 rounded-md px-3 py-2"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm text-slate-700 mb-1">
                Assigned Bus
              </label>
              <select
                name="busId"
                defaultValue={editing?.busId || ""}
                className="w-full border border-slate-300 rounded-md px-3 py-2"
              >
                <option value="">None</option>
                {buses.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.id}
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
                <option>Off</option>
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
