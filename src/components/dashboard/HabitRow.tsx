import { Check, Flame, Clock3 } from "lucide-react";
import type { Habit } from "../../types/habit";
export default function HabitRow({
  habit,
  onToggle,
}: {
  habit: Habit;
  onToggle: (id: string) => void;
}) {
  return (
    <div
      className="flex items-center gap-3 border-b py-4 last:border-0"
      style={{ borderColor: "var(--border)" }}
    >
      <button
        onClick={() => onToggle(habit.id)}
        aria-label={habit.completed ? "Mark incomplete" : "Mark complete"}
        className={`grid h-7 w-7 shrink-0 place-items-center rounded-full border-2 transition ${habit.completed ? "border-[#006C44] bg-[#006C44] text-white" : "border-[var(--border)] hover:border-[#153986]"}`}
      >
        {habit.completed && <Check size={15} />}
      </button>
      <div className="min-w-0 flex-1">
        <p
          className={`font-extrabold ${habit.completed ? "muted line-through" : ""}`}
        >
          {habit.title}
        </p>
        <p className="muted mt-0.5 truncate text-xs">{habit.description}</p>
      </div>
      <div className="hidden items-center gap-1 text-xs font-bold sm:flex muted">
        <Clock3 size={13} />
        {habit.time}
      </div>
      <div className="flex items-center gap-1 text-xs font-extrabold text-[#875300] dark:text-[#FFB964]">
        <Flame size={14} />
        {habit.streak}
      </div>
    </div>
  );
}
