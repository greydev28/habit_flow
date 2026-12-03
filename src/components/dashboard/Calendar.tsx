
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Calendar() {
  const [currentDate, setCurrentDate] = useState(new Date());

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const firstDay = new Date(year, month, 1).getDay();

  const daysInMonth = new Date(
    year,
    month + 1,
    0
  ).getDate();

  const today = new Date();

  const isToday = (day: number) =>
    today.getDate() === day &&
    today.getMonth() === month &&
    today.getFullYear() === year;

  const previousMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  const monthName = currentDate.toLocaleDateString(
    "en-US",
    {
      month: "long",
      year: "numeric",
    }
  );

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">

      {/* Calendar Header */}
      <div className="mb-5 flex items-center justify-between">

        <div>
          <h2 className="text-sm font-bold text-slate-900 dark:text-white">
            Calendar
          </h2>

          <p className="text-[10px] text-slate-500">
            Your monthly overview
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={previousMonth}
            aria-label="Previous month"
            className="rounded-md p-1 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <ChevronLeft size={16} />
          </button>

          <span className="min-w-24 text-center text-xs font-semibold">
            {monthName}
          </span>

          <button
            type="button"
            onClick={nextMonth}
            aria-label="Next month"
            className="rounded-md p-1 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>

      {/* Weekdays */}
      <div className="mb-3 grid grid-cols-7 gap-1 text-center">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(
          (day) => (
            <span
              key={day}
              className="text-[9px] font-semibold text-slate-400"
            >
              {day}
            </span>
          )
        )}
      </div>

      {/* Dates */}
      <div className="grid grid-cols-7 gap-1">

        {Array.from({ length: firstDay }).map((_, index) => (
          <div key={`empty-${index}`} />
        ))}

        {Array.from({ length: daysInMonth }).map((_, index) => {
          const day = index + 1;

          return (
            <div
              key={day}
              className={`flex aspect-square items-center justify-center rounded-lg text-[10px] transition ${
                isToday(day)
                  ? "bg-blue-900 font-bold text-white"
                  : "text-slate-600 hover:bg-indigo-50 dark:text-slate-300 dark:hover:bg-slate-800"
              }`}
            >
              {day}
            </div>
          );
        })}

      </div>

      {/* Footer */}
      <div className="mt-4 border-t border-slate-100 pt-3 dark:border-slate-800">
        <div className="flex items-center gap-2 text-[9px] text-slate-500">
          <span className="h-2 w-2 rounded-full bg-blue-900" />
          Today
        </div>
      </div>

    </div>
  );
}
