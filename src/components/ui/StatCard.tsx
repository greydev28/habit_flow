import type { LucideIcon } from "lucide-react";
export default function StatCard({
  label,
  value,
  note,
  icon: Icon,
  tone = "navy",
}: {
  label: string;
  value: string;
  note: string;
  icon: LucideIcon;
  tone?: "navy" | "amber" | "green" | "red";
}) {
  const tones = {
    navy: "bg-[#EEF0FF] text-[#153986] dark:bg-[#1A2B56] dark:text-[#B3C5FF]",
    amber: "bg-[#FFEEDF] text-[#875300] dark:bg-[#3D2600] dark:text-[#FFB964]",
    green: "bg-[#C0FFD7] text-[#006C44] dark:bg-[#005232] dark:text-[#74DAA3]",
    red: "bg-[#FFEDEA] text-[#CF1A1C] dark:bg-[#470D0F] dark:text-[#FFB4AB]",
  };
  return (
    <div className="card p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="muted text-sm font-bold">{label}</p>
          <p className="mt-2 text-3xl font-extrabold tabular-nums">{value}</p>
        </div>
        <span className={`rounded-xl p-3 ${tones[tone]}`}>
          <Icon size={21} />
        </span>
      </div>
      <p className="muted mt-3 text-xs">{note}</p>
    </div>
  );
}
