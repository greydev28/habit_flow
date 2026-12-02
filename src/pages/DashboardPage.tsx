import { useMemo, useState } from "react";
import {
  Activity,
  CheckCircle2,
  Flame,
  Target,
  Plus,
  ArrowRight,
} from "lucide-react";
import { Link } from "react-router-dom";
import PageHeader from "../components/ui/PageHeader";
import StatCard from "../components/ui/StatCard";
import ProgressBar from "../components/ui/ProgressBar";
import HabitRow from "../components/dashboard/HabitRow";
import WeeklyActivity from "../components/dashboard/WeeklyActivity";
import { initialHabits } from "../data/mockData";
import type { Habit } from "../types/habit";

export default function DashboardPage() {
  const [habits, setHabits] = useState<Habit[]>(initialHabits);
  const completed = useMemo(
    () => habits.filter((h) => h.completed).length,
    [habits],
  );
  const toggle = (id: string) =>
    setHabits((current) =>
      current.map((h) => (h.id === id ? { ...h, completed: !h.completed } : h)),
    );
  return (
    <>
      <PageHeader
        title="Good morning, Maya"
        subtitle="A little progress each day adds up to big results."
        action={
          <Link to="/habits" className="btn-primary">
            <Plus size={17} /> Add habit
          </Link>
        }
      />
      <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Daily progress"
          value={`${Math.round((completed / habits.length) * 100)}%`}
          note={`${completed} of ${habits.length} habits completed`}
          icon={Target}
          tone="navy"
        />
        <StatCard
          label="Current streak"
          value="12 days"
          note="Your best streak is 18 days"
          icon={Flame}
          tone="amber"
        />
        <StatCard
          label="Completed today"
          value={`${completed}/${habits.length}`}
          note="You're building consistency"
          icon={CheckCircle2}
          tone="green"
        />
        <StatCard
          label="Total check-ins"
          value="128"
          note="Across all your habits"
          icon={Activity}
          tone="red"
        />
      </div>
      <div className="mb-6 grid gap-5 xl:grid-cols-[1.35fr_1fr]">
        <section className="card p-5">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="font-extrabold">Today's habits</h2>
              <p className="muted text-xs">Tuesday, December 1</p>
            </div>
            <Link
              to="/habits"
              className="flex items-center gap-1 text-xs font-extrabold text-[#153986] dark:text-[#B3C5FF]"
            >
              View all <ArrowRight size={14} />
            </Link>
          </div>
          <div
            className="mb-4 rounded-xl p-4"
            style={{ background: "var(--surface-low)" }}
          >
            <div className="mb-2 flex justify-between text-sm">
              <span className="font-extrabold">Daily progress</span>
              <span className="font-extrabold tabular-nums">
                {completed}/{habits.length}
              </span>
            </div>
            <ProgressBar value={(completed / habits.length) * 100} />
          </div>
          {habits.map((habit) => (
            <HabitRow key={habit.id} habit={habit} onToggle={toggle} />
          ))}
        </section>
        <div className="space-y-5">
          <WeeklyActivity />
          <section className="card p-5">
            <div className="mb-2 flex items-center gap-2">
              <Flame className="text-[#F29802]" size={20} />
              <h2 className="font-extrabold">You're on a roll!</h2>
            </div>
            <p className="muted text-sm leading-6">
              You've shown up for yourself 12 days in a row. Keep your rhythm
              going.
            </p>
            <div
              className="mt-4 flex items-center justify-between rounded-xl p-3"
              style={{ background: "var(--surface-low)" }}
            >
              <span className="text-sm font-bold">View your progress</span>
              <Link
                to="/analytics"
                className="rounded-lg bg-[#153986] p-2 text-white"
              >
                <ArrowRight size={16} />
              </Link>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
