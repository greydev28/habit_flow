
import { CalendarDays, CheckCircle2 } from "lucide-react";

export default function HabitOverview() {
  const habits = [
    { label: "Morning hydration", completed: true },
    { label: "Deep work sprint", completed: true },
    { label: "Digital sunset", completed: false },
  ];

  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-xl shadow-slate-200/50 transition-colors dark:border-slate-800 dark:bg-slate-900 dark:shadow-black/20">

      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 text-blue-800">
            <CalendarDays size={20} />
          </div>

          <div>
            <h3 className="font-extrabold text-slate-800 dark:text-white">
              Today's overview
            </h3>
            <p className="text-xs text-slate-400">
              Your daily progress
            </p>
          </div>
        </div>

        <span className="text-xs font-bold text-amber-600">
          3/5 habits done
        </span>
      </div>

      <div className="mb-6 h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
        <div className="h-full w-3/5 rounded-full bg-blue-900" />
      </div>

      <div className="space-y-4">
        {habits.map((habit) => (
          <div
            key={habit.label}
            className="flex items-center justify-between border-b border-slate-100 pb-3 last:border-0 dark:border-slate-800"
          >
            <div className="flex items-center gap-3">
              <CheckCircle2
                size={18}
                className={
                  habit.completed
                    ? "text-emerald-500"
                    : "text-slate-300"
                }
              />

              <span className="text-sm text-slate-700 dark:text-slate-300">
                {habit.label}
              </span>
            </div>

            <span className={`text-xs font-bold ${
              habit.completed
                ? "text-emerald-600"
                : "text-rose-500"
            }`}>
              {habit.completed ? "Done" : "Due 10PM"}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
