import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { Activity, Flame, CheckCircle2, Target } from "lucide-react";
import PageHeader from "../components/ui/PageHeader";
import StatCard from "../components/ui/StatCard";
const weekly = [
  { day: "Mon", rate: 72 },
  { day: "Tue", rate: 85 },
  { day: "Wed", rate: 64 },
  { day: "Thu", rate: 92 },
  { day: "Fri", rate: 76 },
  { day: "Sat", rate: 88 },
  { day: "Sun", rate: 67 },
];
const categories = [
  { name: "Health", value: 35 },
  { name: "Focus", value: 30 },
  { name: "Mindfulness", value: 20 },
  { name: "Sleep", value: 15 },
];
const colors = ["#153986", "#F29802", "#CF1A1C", "#006C44"];
export default function AnalyticsPage() {
  return (
    <>
      <PageHeader
        title="Analytics"
        subtitle="Understand your patterns and celebrate your consistency."
        action={
          <select className="field w-auto">
            <option>Last 7 days</option>
            <option>Last 30 days</option>
            <option>This year</option>
          </select>
        }
      />
      <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Completion rate"
          value="78%"
          note="+8% compared to last week"
          icon={Target}
        />
        <StatCard
          label="Longest streak"
          value="18 days"
          note="Your personal best"
          icon={Flame}
          tone="amber"
        />
        <StatCard
          label="Total check-ins"
          value="128"
          note="Across all habits"
          icon={CheckCircle2}
          tone="green"
        />
        <StatCard
          label="Active habits"
          value="6"
          note="Across 4 categories"
          icon={Activity}
          tone="red"
        />
      </div>
      <div className="grid gap-5 xl:grid-cols-[1.5fr_1fr]">
        <section className="card p-5">
          <h2 className="font-extrabold">Weekly performance</h2>
          <p className="muted mb-5 text-xs">Daily habit completion rate</p>
          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weekly}>
                <CartesianGrid
                  stroke="var(--border)"
                  strokeDasharray="3 3"
                  vertical={false}
                />
                <XAxis
                  dataKey="day"
                  tick={{ fill: "var(--muted)" }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  unit="%"
                  tick={{ fill: "var(--muted)" }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  contentStyle={{
                    background: "var(--surface)",
                    border: "1px solid var(--border)",
                    borderRadius: 12,
                  }}
                />
                <Bar dataKey="rate" fill="#153986" radius={[7, 7, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>
        <section className="card p-5">
          <h2 className="font-extrabold">Completion by category</h2>
          <p className="muted text-xs">Where your effort goes</p>
          <div className="h-[230px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categories}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={58}
                  outerRadius={88}
                  paddingAngle={4}
                >
                  {categories.map((c, i) => (
                    <Cell key={c.name} fill={colors[i]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-3">
            {categories.map((c, i) => (
              <div
                key={c.name}
                className="flex items-center justify-between text-sm"
              >
                <span className="flex items-center gap-2">
                  <i
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ background: colors[i] }}
                  />
                  {c.name}
                </span>
                <b>{c.value}%</b>
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
