import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import PageHeader from "../components/ui/PageHeader";
export default function CalendarPage() {
  const [month, setMonth] = useState(new Date(2026, 11, 1));
  const year = month.getFullYear();
  const m = month.getMonth();
  const first = new Date(year, m, 1).getDay();
  const days = new Date(year, m + 1, 0).getDate();
  const name = month.toLocaleString("en", { month: "long", year: "numeric" });
  const cells = [
    ...Array(first).fill(null),
    ...Array.from({ length: days }, (_, i) => i + 1),
  ];
  return (
    <>
      <PageHeader
        title="Habit calendar"
        subtitle="See your daily consistency at a glance."
      />
      <section className="card p-5 sm:p-7">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-extrabold">{name}</h2>
          <div className="flex gap-2">
            <button
              className="btn-secondary !p-2"
              onClick={() => setMonth(new Date(year, m - 1, 1))}
            >
              <ChevronLeft size={18} />
            </button>
            <button
              className="btn-secondary !p-2"
              onClick={() => setMonth(new Date(year, m + 1, 1))}
            >
              <ChevronRight size={18} />
            </button>
            <button
              className="btn-secondary text-sm"
              onClick={() => setMonth(new Date())}
            >
              Today
            </button>
          </div>
        </div>
        <div className="grid grid-cols-7 gap-2 text-center">
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
            <div key={d} className="muted pb-2 text-xs font-extrabold">
              {d}
            </div>
          ))}
          {cells.map((day, i) => (
            <div
              key={i}
              className="min-h-[64px] rounded-xl p-2 sm:min-h-[90px]"
              style={{ background: day ? "var(--surface-low)" : "transparent" }}
            >
              {day && (
                <>
                  <span className="text-sm font-bold">{day}</span>
                  <div className="mt-2 flex justify-center gap-1">
                    {day % 4 !== 0 && (
                      <span className="h-2 w-2 rounded-full bg-[#006C44]" />
                    )}
                    {day % 3 === 0 && (
                      <span className="h-2 w-2 rounded-full bg-[#F29802]" />
                    )}
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
        <div className="muted mt-6 flex flex-wrap gap-5 text-xs">
          <span className="flex items-center gap-2">
            <i className="h-2.5 w-2.5 rounded-full bg-[#006C44]" />
            Habit completed
          </span>
          <span className="flex items-center gap-2">
            <i className="h-2.5 w-2.5 rounded-full bg-[#F29802]" />
            Partial progress
          </span>
        </div>
      </section>
    </>
  );
}
