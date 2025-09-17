import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";

const navLinkClass = ({ isActive }) =>
  `flex items-center gap-2 px-3 py-2 rounded-md text-sm transition-colors ${
    isActive ? "bg-slate-900 text-white" : "text-slate-700 hover:bg-slate-100"
  }`;

export default function Sidebar() {
  return (
    <motion.aside
      initial={{ x: -24, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 120, damping: 16 }}
      className="w-60 border-r border-slate-200 bg-white h-screen sticky top-0"
    >
      <div className="p-4 text-lg font-semibold text-slate-800">Dashboard</div>
      <nav className="px-3 flex flex-col gap-1">
        <NavLink to="/" end className={navLinkClass}>
          Overview
        </NavLink>
        <NavLink to="/drivers" className={navLinkClass}>
          Drivers
        </NavLink>
        <NavLink to="/buses" className={navLinkClass}>
          Buses
        </NavLink>
        <NavLink to="/routes" className={navLinkClass}>
          Routes
        </NavLink>
        <NavLink to="/tracking" className={navLinkClass}>
          Live Tracking
        </NavLink>
        <NavLink to="/analytics" className={navLinkClass}>
          Analytics
        </NavLink>
        <NavLink to="/alerts" className={navLinkClass}>
          Alerts
        </NavLink>
      </nav>
    </motion.aside>
  );
}
