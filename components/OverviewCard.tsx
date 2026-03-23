interface Props {
  label: string;
  icon: string;
  pct: number;
  yes: number;
  total: number;
  color: string;
}

export default function OverviewCard({ label, icon, pct, yes, total, color }: Props) {
  return (
    <div className="bg-white dark:bg-gray-900 rounded-xl p-5 flex flex-col gap-3 border border-gray-200 dark:border-gray-800">
      <div className="flex items-center gap-2">
        <span className="text-2xl">{icon}</span>
        <span className="text-sm text-gray-500 dark:text-gray-400 font-medium uppercase tracking-wide">{label}</span>
      </div>
      <div className="text-4xl font-bold" style={{ color }}>{pct}%</div>
      <div className="text-sm text-gray-500 dark:text-gray-400">{yes}/{total} stations</div>
      <div className="w-full bg-gray-200 dark:bg-gray-800 rounded-full h-2">
        <div className="h-2 rounded-full transition-all" style={{ width: `${pct}%`, backgroundColor: color }} />
      </div>
    </div>
  );
}
