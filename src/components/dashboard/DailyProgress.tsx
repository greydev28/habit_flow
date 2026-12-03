
import { useHabitStore } from "../../store/habitStore";
import ProgressBar from "./ProgressBar";

export default function DailyProgress() {
  const habits = useHabitStore((state) => state.habits);

  const completed = habits.filter(
    (habit) => habit.completed
  ).length;

  const percentage = habits.length
    ? Math.round((completed / habits.length) * 100)
    : 0;

  const categories = [
    {
      name: "Morning",
      color: "bg-blue-900",
    },
    {
      name: "Afternoon",
      color: "bg-amber-500",
    },
    {
      name: "Evening",
      color: "bg-red-500",
    },
  ];

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">

      {/* Heading */}
      <div className="mb-7 flex items-center justify-between">
        <div>
          <h2 className="text-sm font-bold text-slate-900 dark:text-white">
            Daily progress
          </h2>

          <p className="text-[10px] text-slate-500">
            Today's completion target
          </p>
        </div>

        <span className="rounded-full bg-indigo-50 px-2 py-1 text-[9px] font-semibold text-blue-900 dark:bg-blue-950 dark:text-blue-300">
          {percentage === 100 ? "Completed" : "On track"}
        </span>
      </div>

      <div className="flex items-center justify-around gap-4">

        {/* Circular Progress */}
        <div
          className="relative flex h-24 w-24 shrink-0 items-center justify-center rounded-full"
          style={{
            background: `conic-gradient(#193d91 ${percentage * 3.6}deg, #e8edff ${percentage * 3.6}deg)`,
          }}
        >
          <div className="flex h-[76px] w-[76px] flex-col items-center justify-center rounded-full bg-white dark:bg-slate-900">
            <span className="text-lg font-extrabold text-slate-900 dark:text-white">
              {percentage}%
            </span>

            <span className="text-[9px] text-slate-500">
              {completed} / {habits.length}
            </span>
          </div>
        </div>

        {/* Category Progress */}
        <div className="min-w-0 flex-1 space-y-3">

          {categories.map((category) => {
            const categoryHabits = habits.filter(
              (habit) => habit.category === category.name
            );

            const categoryCompleted = categoryHabits.filter(
              (habit) => habit.completed
            ).length;

            const total = categoryHabits.length;

            const progress = total
              ? (categoryCompleted / total) * 100
              : 0;

            return (
              <div key={category.name}>
                <div className="mb-1 flex justify-between text-[9px]">
                  <span className="text-slate-500">
                    {category.name}
                  </span>

                  <span className="font-bold text-slate-800 dark:text-slate-200">
                    {categoryCompleted} / {total}
                  </span>
                </div>

                <ProgressBar
                  progress={progress}
                  color={category.color}
                  height="h-1.5"
                />
              </div>
            );
          })}

        </div>
      </div>
    </div>
  );
}