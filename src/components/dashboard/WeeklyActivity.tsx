import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
} from "recharts";
const data = [
  { day: "Mon", done: 4 },
  { day: "Tue", done: 5 },
  { day: "Wed", done: 3 },
  { day: "Thu", done: 6 },
  { day: "Fri", done: 4 },
  { day: "Sat", done: 5 },
  { day: "Sun", done: 4 },
];
export default function WeeklyActivity() {
  return (
    <div className="card p-5">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h2 className="font-extrabold">Weekly activity</h2>
          <p className="muted text-xs">Habit check-ins this week</p>
        </div>
        <span
          className="rounded-full px-3 py-1 text-xs font-extrabold"
          style={{ background: "var(--surface-low)" }}
        >
          This week
        </span>
      </div>
      <div className="h-[220px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{ top: 8, right: 4, left: -24, bottom: 0 }}
          >
            <CartesianGrid
              stroke="var(--border)"
              strokeDasharray="3 3"
              vertical={false}
            />
            <XAxis
              dataKey="day"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "var(--muted)", fontSize: 12 }}
            />
            <Tooltip
              cursor={{ fill: "var(--surface-low)" }}
              contentStyle={{
                background: "var(--surface)",
                border: "1px solid var(--border)",
                borderRadius: 12,
                color: "var(--foreground)",
              }}
            />
            <Bar
              dataKey="done"
              fill="#153986"
              radius={[6, 6, 0, 0]}
              maxBarSize={30}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
