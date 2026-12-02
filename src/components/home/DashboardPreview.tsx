
import { motion } from "motion/react";
import {
  BarChart3,
  CalendarDays,
  CheckCircle2,
  Circle,
  Plus,
  TrendingUp,
} from "lucide-react";
import { useHabitStore } from "../../store/habitStore";
import logo from "../../assets/logo.png";

const weeklyData = [
  { day: "Mon", value: 85 },
  { day: "Tue", value: 95 },
  { day: "Wed", value: 90 },
  { day: "Thu", value: 65 },
  { day: "Fri", value: 95 },
  { day: "Sat", value: 75 },
  { day: "Sun", value: 65 },
];

export default function DashboardPreview() {
  const habits = useHabitStore((state) => state.habits);
  const toggleHabit = useHabitStore((state) => state.toggleHabit);

  const completed = habits.filter((habit) => habit.completed).length;
  const percentage = habits.length
    ? Math.round((completed / habits.length) * 100)
    : 0;

  return (
    <section id="about" className="bg-slate-50 py-20 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-6">

        <div className="mb-10">
          <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white">
            Designed for calm, focused progress
          </h2>
          <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">
            A clear workspace combining your daily progress,
            streaks, habit lists, and weekly analytics.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl shadow-slate-200/50 dark:border-slate-800 dark:bg-slate-900 dark:shadow-black/20"
        >
          {/* Browser header */}
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4 dark:border-slate-800">
            <div className="flex gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
            </div>

            <span className="hidden text-xs text-slate-400 sm:block">
              habitflow.app/dashboard
            </span>

            <span className="text-xs text-slate-400">
              Dashboard preview
            </span>
          </div>

          <div className="grid md:grid-cols-[190px_1fr]">

            {/* Sidebar */}
            <aside className="hidden border-r border-slate-100 p-5 dark:border-slate-800 md:block">
              <div className="mb-10 font-extrabold text-slate-800 dark:text-white">
                <img src={logo} alt="HabitFlow" className="h-8 w-8" />
                <span>HabitFlowz</span>
              </div>

              <div className="space-y-4 text-xs font-semibold">
                <div className="flex items-center gap-3 rounded-lg bg-blue-50 px-3 py-2.5 text-blue-900 dark:bg-blue-950 dark:text-blue-300">
                  <BarChart3 size={16} />
                  Dashboard
                </div>

                <div className="flex items-center gap-3 px-3 text-slate-500 dark:text-slate-400">
                  <CheckCircle2 size={16} />
                  My habits
                </div>

                <div className="flex items-center gap-3 px-3 text-slate-500 dark:text-slate-400">
                  <TrendingUp size={16} />
                  Analytics
                </div>

                <div className="flex items-center gap-3 px-3 text-slate-500 dark:text-slate-400">
                  <CalendarDays size={16} />
                  Calendar
                </div>
              </div>

              <div className="mt-20 flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-900 text-xs font-bold text-white">
                  M
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-800 dark:text-white">
                    Maya Lee
                  </p>
                  <p className="text-[10px] text-slate-400">
                    Free plan
                  </p>
                </div>
              </div>
            </aside>

            {/* Dashboard content */}
            <main className="min-w-0 p-5 sm:p-8">

              <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-xs text-slate-400">
                    Your daily workspace
                  </p>
                  <h3 className="mt-2 text-2xl font-extrabold text-slate-900 dark:text-white">
                    Good morning, Maya
                  </h3>
                  <p className="mt-1 text-xs text-slate-400">
                    You're making great progress. Keep it up!
                  </p>
                </div>

                <a
                  href="/dashboard"
                  className="flex items-center gap-2 rounded-full bg-blue-950 px-4 py-2.5 text-xs font-bold text-white"
                >
                  <Plus size={15} />
                  Add habit
                </a>
              </div>

              {/* Statistics */}
              <div className="mb-8 grid gap-3 sm:grid-cols-3">

                <div className="rounded-xl border border-slate-100 p-4 dark:border-slate-800">
                  <p className="text-xs text-slate-400">
                    Daily completion
                  </p>
                  <p className="mt-2 text-3xl font-extrabold text-blue-950 dark:text-blue-400">
                    {percentage}%
                  </p>
                  <p className="mt-1 text-[10px] text-slate-400">
                    {completed} of {habits.length} habits completed
                  </p>
                </div>

                <div className="rounded-xl border border-slate-100 p-4 dark:border-slate-800">
                  <p className="text-xs text-slate-400">
                    Current streak
                  </p>
                  <p className="mt-2 text-3xl font-extrabold text-amber-600">
                    14 days
                  </p>
                  <p className="mt-1 text-[10px] text-slate-400">
                    Best: 21 days
                  </p>
                </div>

                <div className="rounded-xl border border-slate-100 p-4 dark:border-slate-800">
                  <p className="text-xs text-slate-400">
                    Weekly consistency
                  </p>
                  <p className="mt-2 text-3xl font-extrabold text-emerald-600">
                    86%
                  </p>
                  <p className="mt-1 text-[10px] text-slate-400">
                    25 of 29 tasks done
                  </p>
                </div>

              </div>

              <div className="grid gap-8 lg:grid-cols-2">

                {/* Habits */}
                <div>
                  <div className="mb-5 flex items-center justify-between">
                    <h4 className="font-extrabold text-slate-800 dark:text-white">
                      Today's habits
                    </h4>
                    <span className="text-xs text-slate-400">
                      {completed}/{habits.length} done
                    </span>
                  </div>

                  <div className="space-y-5">
                    {habits.map((habit) => (
                      <button
                        key={habit.id}
                        onClick={() => toggleHabit(habit.id)}
                        className="flex w-full items-center justify-between gap-3 text-left"
                      >
                        <div className="flex items-center gap-3">
                          {habit.completed ? (
                            <CheckCircle2
                              size={18}
                              className="shrink-0 text-emerald-500"
                            />
                          ) : (
                            <Circle
                              size={18}
                              className="shrink-0 text-slate-300"
                            />
                          )}

                          <span className={`text-xs ${
                            habit.completed
                              ? "text-slate-400 line-through"
                              : "text-slate-700 dark:text-slate-200"
                          }`}>
                            {habit.name}
                          </span>
                        </div>

                        <span className={`rounded-full px-2 py-1 text-[10px] ${
                          habit.completed
                            ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-950"
                            : "bg-amber-50 text-amber-600 dark:bg-amber-950"
                        }`}>
                          {habit.completed ? "Done" : "Pending"}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Weekly chart */}
                <div>
                  <div className="mb-5 flex items-center justify-between">
                    <h4 className="font-extrabold text-slate-800 dark:text-white">
                      Weekly analytics
                    </h4>
                    <span className="text-xs text-slate-400">
                      Mon - Sun
                    </span>
                  </div>

                  <div className="flex h-48 items-end justify-between gap-2 rounded-xl bg-slate-50 p-4 dark:bg-slate-800">
                    {weeklyData.map((item, index) => (
                      <div
                        key={item.day}
                        className="flex h-full flex-1 flex-col items-center justify-end gap-2"
                      >
                        <motion.div
                          initial={{ height: 0 }}
                          whileInView={{ height: `${item.value}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.8, delay: index * 0.1 }}
                          className={`w-full max-w-9 rounded-t-md ${
                            index === 3 || index === 6
                              ? "bg-amber-500"
                              : "bg-blue-900"
                          }`}
                        />

                        <span className="text-[10px] text-slate-400">
                          {item.day}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-slate-400">
                    <span className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-blue-900" />
                      Completed
                    </span>

                    <span className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-amber-500" />
                      Pending
                    </span>
                  </div>
                </div>

              </div>
            </main>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
