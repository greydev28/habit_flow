import { useMemo, useState, type FormEvent } from "react";
import { Plus, Search, Flame, Check, X } from "lucide-react";
import PageHeader from "../components/ui/PageHeader";
import { initialHabits } from "../data/mockData";
import type { Habit, HabitCategory } from "../types/habit";

export default function HabitsPage() {
  const [habits, setHabits] = useState<Habit[]>(initialHabits);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<HabitCategory>("Health");
  const filtered = useMemo(
    () =>
      habits.filter(
        (h) =>
          (filter === "All" ||
            (filter === "Completed" ? h.completed : !h.completed)) &&
          h.title.toLowerCase().includes(search.toLowerCase()),
      ),
    [habits, filter, search],
  );
  const addHabit = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    setHabits([
      ...habits,
      {
        id: crypto.randomUUID(),
        title: title.trim(),
        description: "A new daily habit",
        category,
        time: "Anytime",
        completed: false,
        streak: 0,
        color: "blue",
      },
    ]);
    setTitle("");
    setShowForm(false);
  };
  return (
    <>
      <PageHeader
        title="My habits"
        subtitle="Create a rhythm that supports the person you want to become."
        action={
          <button className="btn-primary" onClick={() => setShowForm(true)}>
            <Plus size={17} /> Add habit
          </button>
        }
      />
      <div className="card p-5">
        <div className="mb-5 flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search size={17} className="muted absolute left-3 top-3" />
            <input
              className="field pl-10"
              placeholder="Search habits by name or target..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="flex gap-2">
            {["All", "Completed", "Pending"].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`rounded-xl px-4 py-2 text-sm font-extrabold ${filter === f ? "bg-[#153986] text-white" : "muted"}`}
                style={filter !== f ? { background: "var(--surface-low)" } : {}}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
        <div className="grid gap-3 md:grid-cols-2">
          {filtered.map((h) => (
            <article
              key={h.id}
              className="rounded-2xl border p-4"
              style={{ borderColor: "var(--border)" }}
            >
              <div className="flex items-start justify-between">
                <span
                  className="rounded-full px-3 py-1 text-xs font-extrabold"
                  style={{ background: "var(--surface-low)" }}
                >
                  {h.category}
                </span>
                <button
                  onClick={() =>
                    setHabits(
                      habits.map((x) =>
                        x.id === h.id ? { ...x, completed: !x.completed } : x,
                      ),
                    )
                  }
                  className={`rounded-full p-2 ${h.completed ? "bg-[#C0FFD7] text-[#006C44] dark:bg-[#005232] dark:text-[#74DAA3]" : "border"}`}
                  style={!h.completed ? { borderColor: "var(--border)" } : {}}
                >
                  {h.completed ? (
                    <Check size={17} />
                  ) : (
                    <span className="text-xs font-bold">Mark done</span>
                  )}
                </button>
              </div>
              <h3 className="mt-4 text-lg font-extrabold">{h.title}</h3>
              <p className="muted mt-1 text-sm">{h.description}</p>
              <div className="muted mt-4 flex items-center gap-2 text-xs">
                <Flame size={14} className="text-[#F29802]" />
                {h.streak} day streak <span>·</span>
                {h.time}
              </div>
            </article>
          ))}
        </div>
        {filtered.length === 0 && (
          <p className="muted py-12 text-center">
            No habits found. Try another search or add a habit.
          </p>
        )}
      </div>
      {showForm && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4">
          <form onSubmit={addHabit} className="card w-full max-w-md p-6">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-xl font-extrabold">Add a new habit</h2>
              <button type="button" onClick={() => setShowForm(false)}>
                <X />
              </button>
            </div>
            <label className="mb-2 block text-sm font-bold">Habit name</label>
            <input
              autoFocus
              className="field mb-4"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Morning journaling"
              required
            />
            <label className="mb-2 block text-sm font-bold">Category</label>
            <select
              className="field mb-5"
              value={category}
              onChange={(e) => setCategory(e.target.value as HabitCategory)}
            >
              {["Health", "Focus", "Mindfulness", "Sleep"].map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
            <button className="btn-primary w-full">
              <Plus size={17} /> Save habit
            </button>
          </form>
        </div>
      )}
    </>
  );
}
