import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar.jsx";
import Topbar from "./Topbar.jsx";

export default function Layout() {
  return (
    <div className="h-screen bg-slate-50 text-slate-900">
      <div className="flex h-full">
        <Sidebar />
        <div className="flex-1 min-w-0 flex flex-col">
          <Topbar />
          <main className="p-4 overflow-auto flex-1">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
}
