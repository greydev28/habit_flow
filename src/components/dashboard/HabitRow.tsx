
import { motion } from "motion/react";

import {
  Check,
  Circle,
  Flame,
  Trash2,
  Activity,
  Dumbbell,
  BookOpen,
  Droplet,
  Brain,
  Footprints,
  Moon,
  Apple,
  Code,
  Music,
  Heart,
  Coffee,
  Wallet,
  Bed,
  Pencil,
  Target,
  type LucideIcon,
} from "lucide-react";

import { useHabitStore } from "../../store/habitStore";

interface HabitRowProps {
  id: number;
  name: string;
  description: string;
  category: "Morning" | "Afternoon" | "Evening";
  completed: boolean;
  streak: number;
  icon: string;
}

const habitIcons: Record<string, LucideIcon> = {
  dumbbell: Dumbbell,
  "book-open": BookOpen,
  droplets: Droplet,
  droplet: Droplet,
  brain: Brain,
  code: Code,
  footprints: Footprints,
  moon: Moon,
  apple: Apple,
  music: Music,
  heart: Heart,
  coffee: Coffee,
  wallet: Wallet,
  bed: Bed,
  pencil: Pencil,
  target: Target,
};

export default function HabitRow({
  id,
  name,
  description,
  category,
  completed,
  streak,
  icon,
}: HabitRowProps) {
  const toggleHabit = useHabitStore(
    (state) => state.toggleHabit
  );

  const deleteHabit = useHabitStore(
    (state) => state.deleteHabit
  );

  // Dynamically select habit icon
  const Icon = habitIcons[icon] ?? Activity;

  return (
    <motion.div
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.99 }}
      className="group flex w-full items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
    >
      {/* Habit Information */}
      <div className="flex min-w-0 items-center gap-3">

        {/* Dynamic Icon */}
        <div
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${
            completed
              ? "bg-indigo-50 text-blue-900 dark:bg-blue-950 dark:text-blue-300"
              : "bg-orange-50 text-orange-700 dark:bg-orange-950 dark:text-orange-300"
          }`}
        >
          <Icon size={18} />
        </div>

        {/* Name and Description */}
        <div className="min-w-0">
          <h3
            className={`truncate text-xs font-bold ${
              completed
                ? "text-slate-500 line-through dark:text-slate-400"
                : "text-slate-800 dark:text-white"
            }`}
          >
            {name}
          </h3>

          <p className="mt-1 truncate text-[10px] text-slate-500">
            {description}
          </p>

          {/* Streak and Category */}
          <div className="mt-2 flex items-center gap-2">
            <span className="flex items-center gap-1 rounded-full bg-orange-50 px-2 py-1 text-[9px] font-semibold text-amber-700 dark:bg-orange-950 dark:text-orange-300">
              <Flame size={10} />
              {streak} days
            </span>

            <span className="text-[9px] text-slate-400">
              {category}
            </span>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex shrink-0 items-center gap-2">

        {/* Delete Habit */}
        <button
          type="button"
          onClick={() => deleteHabit(id)}
          aria-label={`Delete ${name}`}
          title="Delete habit"
          className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950 dark:hover:text-red-400"
        >
          <Trash2 size={16} />
        </button>

        {/* Toggle Completion */}
        <button
          type="button"
          onClick={() => toggleHabit(id)}
          aria-label={
            completed
              ? `Mark ${name} as incomplete`
              : `Mark ${name} as complete`
          }
          title={completed ? "Mark incomplete" : "Mark complete"}
          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition ${
            completed
              ? "bg-emerald-600 text-white"
              : "border-2 border-slate-300 text-transparent hover:border-blue-900 dark:border-slate-600"
          }`}
        >
          {completed ? (
            <Check size={14} strokeWidth={3} />
          ) : (
            <Circle size={14} />
          )}
        </button>

      </div>
    </motion.div>
  );
}
