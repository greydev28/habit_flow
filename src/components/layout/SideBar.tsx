
import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  CircleCheck,
  ChartNoAxesColumn,
  CalendarDays,
  Settings,
} from "lucide-react";

import { useHabitStore } from "../../store/habitStore";
import logo from "../../assets/logo.png";

const navigation = [
  { name: "Dashboard", icon: LayoutDashboard, path: "/DashboardPage" },
  { name: "All habits", icon: CircleCheck, path: "/habits" },
  { name: "Analytics", icon: ChartNoAxesColumn, path: "/analytics" },
  { name: "Calendar", icon: CalendarDays, path: "/calendar" },
  { name: "Settings", icon: Settings, path: "/settings" },
];

export default function SideBar() {
  const location = useLocation();

  // Get habits from Zustand store
  const habits = useHabitStore((state) => state.habits);

  return (
    <aside className="hidden w-[190px] shrink-0 flex-col border-r border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 md:flex">

      {/* Logo */}
      <Link to="/" className="mb-9 flex items-center gap-2">
        <img
          src={logo}
          alt="HabitFlow"
          className="h-7 w-7 object-contain"
        />

        <span className="text-base font-extrabold tracking-tight text-slate-900 dark:text-white">
          HabitFlow
        </span>
      </Link>

      {/* Navigation */}
      <nav className="space-y-2">
        {navigation.map((item) => {
          const Icon = item.icon;

          const active = location.pathname === item.path;

          return (
            <Link
              key={item.name}
              to={item.path}
              className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-xs font-semibold transition ${
                active
                  ? "bg-indigo-50 text-blue-950 dark:bg-blue-950 dark:text-blue-300"
                  : "text-slate-600 hover:bg-slate-50 dark:text-slate-400 dark:hover:bg-slate-800"
              }`}
            >
              <Icon size={15} />

              {item.name}

              {item.name === "All habits" && (
                <span className="ml-auto rounded-full bg-indigo-100 px-2 py-0.5 text-[9px] text-blue-900 dark:bg-blue-900 dark:text-blue-200">
                  {habits?.length ?? 0}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* User Profile pinned to bottom */}
      <div className="mt-auto border-t border-slate-100 pt-4 dark:border-slate-800">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-900 text-xs font-bold text-white">
            ML
          </div>

          <div className="min-w-0">
            <p className="truncate text-xs font-semibold text-slate-800 dark:text-white">
              Grey Dev
            </p>

            <p className="text-[10px] text-slate-500">
              Pro Plan
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}
