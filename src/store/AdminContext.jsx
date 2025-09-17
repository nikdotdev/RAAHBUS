import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

const STORAGE_KEY = "rb_admin_state";
const STORAGE_VERSION = 2;

const AdminContext = createContext(null);

const seed = {
  __version: STORAGE_VERSION,
  drivers: [
    {
      id: "d1",
      name: "Ravi Kumar",
      phone: "9876543210",
      busId: "B-21",
      status: "Active",
    },
    {
      id: "d2",
      name: "Asha Verma",
      phone: "9123456780",
      busId: "B-34",
      status: "Off",
    },
  ],
  buses: [
    { id: "B-21", route: "R-12", driverId: "d1", status: "Active" },
    { id: "B-34", route: "R-07", driverId: "d2", status: "Maintenance" },
  ],
};

function migrateState(raw) {
  try {
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return seed;
    if (parsed.__version === STORAGE_VERSION) return parsed;
    // Basic migration from older shapes
    const migrated = {
      __version: STORAGE_VERSION,
      drivers: Array.isArray(parsed.drivers)
        ? parsed.drivers.map((d) => ({
            id: d.id || `d-${Date.now()}`,
            name: d.name || d.fullName || "Unknown",
            phone: d.phone || "",
            status: d.status || "Active",
            busId: d.busId || d.bus || null,
          }))
        : seed.drivers,
      buses: Array.isArray(parsed.buses)
        ? parsed.buses.map((b) => ({
            id: b.id,
            route: b.route || "",
            status: b.status || "Active",
            driverId: b.driverId || b.driver || null,
          }))
        : seed.buses,
    };
    return migrated;
  } catch {
    return seed;
  }
}

export function AdminProvider({ children }) {
  const [state, setState] = useState(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return seed;
    return migrateState(raw);
  });

  useEffect(() => {
    const toStore = {
      __version: STORAGE_VERSION,
      drivers: state.drivers,
      buses: state.buses,
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(toStore));
  }, [state]);

  const reset = useCallback(() => {
    setState(seed);
  }, []);

  const addDriver = useCallback((driver) => {
    setState((prev) => {
      const id = driver.id || `d-${Date.now()}`;
      const nextDrivers = [...prev.drivers, { ...driver, id }];
      let nextBuses = prev.buses;
      if (driver.busId) {
        nextBuses = prev.buses.map((b) =>
          b.id === driver.busId ? { ...b, driverId: id } : b
        );
      }
      return { ...prev, drivers: nextDrivers, buses: nextBuses };
    });
  }, []);

  const updateDriver = useCallback((id, patch) => {
    setState((prev) => {
      const current = prev.drivers.find((d) => d.id === id);
      let nextBuses = prev.buses;
      if (patch.busId && patch.busId !== current?.busId) {
        // Clear previous bus assignment
        nextBuses = nextBuses.map((b) =>
          b.driverId === id ? { ...b, driverId: null } : b
        );
        // Assign new bus
        nextBuses = nextBuses.map((b) =>
          b.id === patch.busId ? { ...b, driverId: id } : b
        );
      }
      const nextDrivers = prev.drivers.map((d) =>
        d.id === id ? { ...d, ...patch } : d
      );
      return { ...prev, drivers: nextDrivers, buses: nextBuses };
    });
  }, []);

  const removeDriver = useCallback((id) => {
    setState((prev) => {
      const nextDrivers = prev.drivers.filter((d) => d.id !== id);
      const nextBuses = prev.buses.map((b) =>
        b.driverId === id ? { ...b, driverId: null } : b
      );
      return { ...prev, drivers: nextDrivers, buses: nextBuses };
    });
  }, []);

  const addBus = useCallback((bus) => {
    setState((prev) => {
      const id = bus.id || `B-${Date.now()}`;
      let nextDrivers = prev.drivers;
      if (bus.driverId) {
        nextDrivers = prev.drivers.map((d) =>
          d.id === bus.driverId ? { ...d, busId: id } : d
        );
      }
      const nextBuses = [...prev.buses, { ...bus, id }];
      return { ...prev, buses: nextBuses, drivers: nextDrivers };
    });
  }, []);

  const updateBus = useCallback((id, patch) => {
    setState((prev) => {
      const current = prev.buses.find((b) => b.id === id);
      let nextDrivers = prev.drivers;
      if (
        patch.driverId !== undefined &&
        patch.driverId !== current?.driverId
      ) {
        // Clear previous driver.busId
        nextDrivers = nextDrivers.map((d) =>
          d.busId === id ? { ...d, busId: null } : d
        );
        // Assign new driver
        if (patch.driverId) {
          nextDrivers = nextDrivers.map((d) =>
            d.id === patch.driverId ? { ...d, busId: id } : d
          );
        }
      }
      const nextBuses = prev.buses.map((b) =>
        b.id === id ? { ...b, ...patch } : b
      );
      return { ...prev, buses: nextBuses, drivers: nextDrivers };
    });
  }, []);

  const removeBus = useCallback((id) => {
    setState((prev) => {
      const nextBuses = prev.buses.filter((b) => b.id !== id);
      const nextDrivers = prev.drivers.map((d) =>
        d.busId === id ? { ...d, busId: null } : d
      );
      return { ...prev, buses: nextBuses, drivers: nextDrivers };
    });
  }, []);

  const value = useMemo(
    () => ({
      drivers: state.drivers,
      buses: state.buses,
      addDriver,
      updateDriver,
      removeDriver,
      addBus,
      updateBus,
      removeBus,
      reset,
    }),
    [
      state,
      addDriver,
      updateDriver,
      removeDriver,
      addBus,
      updateBus,
      removeBus,
      reset,
    ]
  );

  return (
    <AdminContext.Provider value={value}>{children}</AdminContext.Provider>
  );
}

export function useAdmin() {
  const ctx = useContext(AdminContext);
  if (!ctx) throw new Error("useAdmin must be used within AdminProvider");
  return ctx;
}
