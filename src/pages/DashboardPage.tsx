import HabitRow from "../components/dashboard/HabitRow";
import DailyProgress from "../components/dashboard/DailyProgress";
import WeeklyActivity from "../components/dashboard/WeeklyActivity";
import Calendar from "../components/dashboard/Calendar";
import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Plus,
  Moon,
  Sun,
  Bell,
  Flame,
  Check,
  Circle,
  X,
  type LucideIcon,
} from "lucide-react";

import {
  useHabitStore,
  type Habit,
} from "../store/habitStore";
import SideBar from "../components/layout/SideBar";
import { useThemeStore } from "../store/themeStore";


type FilterType = "All" | "Remaining" | "Completed";


export default function Dashboard() {
  const habits = useHabitStore((state) => state.habits);
  const addHabit = useHabitStore((state) => state.addHabit);

  const { darkMode,toggleTheme } = useThemeStore();
  const [filter, setFilter] = useState<FilterType>("All");
  const [showNotifications, setShowNotifications] = useState(false);
  const [showAddHabit, setShowAddHabit] = useState(false);

  const [newHabitName, setNewHabitName] = useState("");
  const [newHabitDescription, setNewHabitDescription] = useState("");
  const [newHabitCategory, setNewHabitCategory] =
    useState<Habit["category"]>("Morning");

  const completed = habits.filter(
    (habit) => habit.completed
  ).length;

  const remaining = habits.length - completed;


  const filteredHabits = useMemo(() => {
    if (filter === "Remaining") {
      return habits.filter((habit) => !habit.completed);
    }

    if (filter === "Completed") {
      return habits.filter((habit) => habit.completed);
    }

    return habits;
  }, [habits, filter]);

  
  const handleAddHabit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!newHabitName.trim()) return;

   addHabit({
  name: newHabitName.trim(),
  description: newHabitDescription.trim() || "Daily habit",
  category: newHabitCategory,
  completed: false,
  streak: 0,
});
    setNewHabitName("");
    setNewHabitDescription("");
    setNewHabitCategory("Morning");
    setShowAddHabit(false);
  };

const today = new Date();

const hour = today.getHours();

const greeting =
  hour >= 5 && hour < 12
    ? "Good morning"
    : hour >= 12 && hour < 17
      ? "Good afternoon"
      : "Good evening";

  const dateLabel = today.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });

  return (
    <div
      className={`flex min-h-screen transition-colors duration-300 ${
        darkMode
          ? "dark bg-slate-950 text-white"
          : "bg-[#f9f8ff] text-slate-900"
      }`}
    >
      <SideBar/>
     

      {/* MAIN CONTENT */}
      <main className="min-w-0 flex-1 p-5 sm:p-7 lg:p-8">

        {/* Header */}
        <header className="mb-7 flex flex-wrap items-center justify-between gap-4">

          <div>
            <div className="mb-2 flex items-center gap-2">
              <span className="rounded-full bg-orange-100 px-2 py-1 text-[9px] font-semibold text-orange-800 dark:bg-orange-950 dark:text-orange-300">
                {dateLabel}
              </span>

              <span className="text-[10px] text-slate-500">
                Week {Math.ceil(
                  ((Date.UTC(today.getFullYear(), today.getMonth(), today.getDate()) -
                    Date.UTC(today.getFullYear(), 0, 1)) / 86400000 +
                    new Date(today.getFullYear(), 0, 1).getDay() + 1) / 7
                )}
              </span>
            </div>

            <h1 className="text-xl font-extrabold tracking-tight sm:text-2xl">
              {greeting}, Grey Dev!
            </h1>

            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              You have completed {completed} of {habits.length} habits today.
              {remaining > 0
                ? ` ${remaining} check-ins left to complete.`
                : " Amazing work. All habits completed!"}
            </p>
          </div>

          {/* Header Actions */}
          <div className="flex items-center gap-2">

            {/* Theme Toggle */}
            <motion.button
              type="button"
              whileTap={{ scale: 0.85 }}
              whileHover={{ rotate: 15 }}
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-yellow-400"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={darkMode ? "sun" : "moon"}
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  {darkMode ? (
                    <Sun size={17} />
                  ) : (
                    <Moon size={17} />
                  )}
                </motion.span>
              </AnimatePresence>
            </motion.button>

            {/* Notifications */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setShowNotifications(!showNotifications)}
                aria-label="Notifications"
                className="relative flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              >
                <Bell size={16} />

                <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full border border-white bg-red-500" />
              </button>

              <AnimatePresence>
                {showNotifications && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    className="absolute right-0 top-12 z-20 w-64 rounded-xl border border-slate-200 bg-white p-4 shadow-xl dark:border-slate-700 dark:bg-slate-900"
                  >
                    <div className="mb-2 flex items-center justify-between">
                      <p className="text-sm font-bold">Notifications</p>
                      <button onClick={() => setShowNotifications(false)}>
                        <X size={15} />
                      </button>
                    </div>

                    <p className="text-xs text-slate-500">
                      {remaining > 0
                        ? `You have ${remaining} habits remaining today. Keep going!`
                        : "You've completed all your habits today!"}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Add Habit */}
            <motion.button
              type="button"
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowAddHabit(true)}
              className="flex items-center gap-2 rounded-lg bg-[#06265f] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-blue-950"
            >
              <Plus size={15} />
              <span className="hidden sm:inline">Add habit</span>
            </motion.button>

          </div>
        </header>

        {/* STATISTICS */}
        <section className="mb-7 grid gap-4 md:grid-cols-2 xl:grid-cols-[1.1fr_0.8fr_1.4fr]">

          {/* Daily Progress */}
          <DailyProgress/>
         

          {/* Streak */}
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">

            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-sm font-bold">Streak</h2>

                <p className="text-[10px] text-slate-500">
                  Consecutive days
                </p>
              </div>

              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-orange-100 text-orange-700 dark:bg-orange-950 dark:text-orange-400">
                <Flame size={17} />
              </div>
            </div>

            <div className="mt-7 flex items-baseline gap-2">
              <span className="text-3xl font-extrabold">14</span>
              <span className="text-xs">days</span>
            </div>

            <div className="mt-7 flex items-center justify-between text-[9px]">
              <span className="text-slate-500">This week</span>

              <span className="font-semibold text-amber-600">
                Best: 21 days
              </span>
            </div>

            <div className="mt-2 flex justify-between gap-1">
              {["M", "T", "W", "T", "F", "S", "S"].map(
                (day, index) => (
                  <div
                    key={index}
                    className="flex flex-1 flex-col items-center gap-1"
                  >
                    <div
                      className={`flex h-6 w-6 items-center justify-center rounded-full ${
                        index === 6
                          ? "border-2 border-blue-900 bg-blue-50 text-blue-900 dark:bg-blue-950 dark:text-blue-300"
                          : "bg-amber-500 text-white"
                      }`}
                    >
                      {index === 6 ? (
                        <Circle size={9} />
                      ) : (
                        <Check size={12} strokeWidth={3} />
                      )}
                    </div>

                    <span className="text-[8px] text-slate-500">
                      {day}
                    </span>
                  </div>
                )
              )}
            </div>
          </div>

          {/* Weekly Activity */}
         <WeeklyActivity />
         {/* Calendar */}
         <Calendar />
          
        </section>

        {/* TODAY'S HABITS */}
        <section>

          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-extrabold">
                Today's habits
              </h2>

              <p className="text-[10px] text-slate-500">
                Click any habit card to check it off for today
              </p>
            </div>

            {/* Filters */}
            <div className="flex items-center gap-1 rounded-lg border border-slate-100 bg-white p-1 dark:border-slate-800 dark:bg-slate-900">
              {(
                ["All", "Remaining", "Completed"] as FilterType[]
              ).map((item) => {
                const count =
                  item === "All"
                    ? habits.length
                    : item === "Remaining"
                      ? remaining
                      : completed;

                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setFilter(item)}
                    className={`rounded-md px-2.5 py-1.5 text-[9px] font-semibold transition ${
                      filter === item
                        ? "bg-indigo-50 text-blue-900 dark:bg-blue-950 dark:text-blue-300"
                        : "text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800"
                    }`}
                  >
                    {item} ({count})
                  </button>
                );
              })}
            </div>
          </div>

          {/* Habit Cards */}
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {filteredHabits.map((habit) => (
              <HabitRow
                key={habit.id}
                id={habit.id}
                name={habit.name}
                description={habit.description}
                category={habit.category}
                completed={habit.completed}
                streak={habit.streak}
                icon={habit.icon}
              />
            ))}
          </div>

          {filteredHabits.length === 0 && (
            <div className="rounded-xl border border-dashed border-slate-300 p-10 text-center dark:border-slate-700">
              <p className="text-sm font-semibold">
                No habits found
              </p>

              <p className="mt-1 text-xs text-slate-500">
                There are no habits in this category yet.
              </p>
            </div>
          )}

        </section>
      </main>

      {/* ADD HABIT MODAL */}
      <AnimatePresence>
        {showAddHabit && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-5"
            onClick={() => setShowAddHabit(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl dark:bg-slate-900"
            >
              <div className="mb-5 flex items-center justify-between">
                <h2 className="text-lg font-extrabold">
                  Add a new habit
                </h2>

                <button
                  type="button"
                  onClick={() => setShowAddHabit(false)}
                  aria-label="Close modal"
                >
                  <X size={18} />
                </button>
              </div>

              <form onSubmit={handleAddHabit} className="space-y-4">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold">
                    Habit name
                  </label>

                  <input
                    required
                    value={newHabitName}
                    onChange={(e) => setNewHabitName(e.target.value)}
                    placeholder="e.g. Morning meditation"
                    className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-3 text-sm outline-none focus:border-blue-900 dark:border-slate-700 dark:bg-slate-800"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold">
                    Description
                  </label>

                  <input
                    value={newHabitDescription}
                    onChange={(e) => setNewHabitDescription(e.target.value)}
                    placeholder="Describe your habit"
                    className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-3 text-sm outline-none focus:border-blue-900 dark:border-slate-700 dark:bg-slate-800"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold">
                    Category
                  </label>

                  <select
                    value={newHabitCategory}
                    onChange={(e) =>
                      setNewHabitCategory(
                        e.target.value as Habit["category"]
                      )
                    }
                    className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-3 text-sm outline-none dark:border-slate-700 dark:bg-slate-800"
                  >
                    <option value="Morning">Morning</option>
                    <option value="Afternoon">Afternoon</option>
                    <option value="Evening">Evening</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full rounded-lg bg-[#06265f] py-3 text-xs font-bold text-white hover:bg-blue-950"
                >
                  Create habit
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
