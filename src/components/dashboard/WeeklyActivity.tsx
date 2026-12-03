
import { motion } from "motion/react";

const weeklyData = [
  { day: "Mon", completed: 5, total: 6 },
  { day: "Tue", completed: 6, total: 6 },
  { day: "Wed", completed: 6, total: 6 },
  { day: "Thu", completed: 4, total: 6 },
  { day: "Fri", completed: 6, total: 6 },
  { day: "Sat", completed: 5, total: 6 },
  { day: "Sun", completed: 4, total: 6 },
];

export default function WeeklyActivity() {
  const totalCompleted = weeklyData.reduce(
    (sum, day) => sum + day.completed,
    0
  );

  const totalHabits = weeklyData.reduce(
    (sum, day) => sum + day.total,
    0
  );

  const weeklyPercentage = Math.round(
    (totalCompleted / totalHabits) * 100
  );

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">

      {/* Heading */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-sm font-bold text-slate-900 dark:text-white">
            Weekly activity
          </h2>

          <p className="text-[10px] text-slate-500">
            Habits completed per day
          </p>
        </div>

        <div className="text-right">
          <p className="text-sm font-extrabold text-slate-900 dark:text-white">
            {weeklyPercentage}%
          </p>

          <p className="text-[9px] text-slate-500">
            Weekly avg
          </p>
        </div>
      </div>

      {/* Bar Chart */}
      <div className="flex h-28 items-end justify-between gap-2">

        {weeklyData.map((item, index) => {
          const height = (item.completed / item.total) * 100;

          return (
            <div
              key={item.day}
              className="flex h-full flex-1 flex-col items-center justify-end gap-1"
            >
              <span className="text-[8px] text-slate-500">
                {item.completed}/{item.total}
              </span>

              <div className="flex h-full w-full items-end overflow-hidden rounded-t-md bg-indigo-50 dark:bg-slate-800">

                <motion.div
                  initial={{ height: 0 }}
                  whileInView={{ height: `${height}%` }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.7,
                    delay: index * 0.08,
                  }}
                  className={`w-full rounded-t-md ${
                    index === 6
                      ? "bg-amber-500"
                      : "bg-[#173b8c]"
                  }`}
                />

              </div>

              <span className="text-[8px] text-slate-500">
                {item.day}
              </span>
            </div>
          );
        })}

      </div>

      {/* Legend */}
      <div className="mt-4 flex items-center justify-between text-[8px] text-slate-500">

        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-blue-900" />
          Completed

          <span className="ml-1 h-2 w-2 rounded-full bg-amber-500" />
          Today
        </div>

        <span>
          {totalCompleted} / {totalHabits} this week
        </span>

      </div>
    </div>
  );
}
