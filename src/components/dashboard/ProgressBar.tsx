
type ProgressBarProps = {
  progress: number;
  color?: string;
  height?: string;
  showLabel?: boolean;
};

export default function ProgressBar({
  progress,
  color = "bg-blue-900",
  height = "h-1.5",
  showLabel = false,
}: ProgressBarProps) {
  const safeProgress = Math.min(
    100,
    Math.max(0, progress)
  );

  return (
    <div className="w-full">
      <div
        className={`w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800 ${height}`}
      >
        <div
          className={`h-full rounded-full transition-all duration-500 ${color}`}
          style={{ width: `${safeProgress}%` }}
        />
      </div>

      {showLabel && (
        <p className="mt-1 text-right text-[10px] text-slate-500">
          {Math.round(safeProgress)}%
        </p>
      )}
    </div>
  );
}
