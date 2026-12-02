export default function ProgressBar({
  value,
  color = "#153986",
}: {
  value: number;
  color?: string;
}) {
  return (
    <div
      className="h-2.5 overflow-hidden rounded-full"
      style={{ background: "var(--surface-container)" }}
    >
      <div
        className="h-full rounded-full transition-all duration-300"
        style={{
          width: `${Math.min(100, Math.max(0, value))}%`,
          background: color,
        }}
      />
    </div>
  );
}
