'use client';

import Link from 'next/link';
import { regions, getColorForPct } from '@/lib/data';

export default function PriorityRankingBar() {
  const sorted = [...regions].sort((a, b) => (a.rank ?? 99) - (b.rank ?? 99));
  return (
    <div className="bg-white dark:bg-gray-900 rounded-xl p-4 border border-gray-200 dark:border-gray-800 h-full">
      <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-3">Regional Priority Ranking</h3>
      <div className="flex flex-wrap gap-2">
        {sorted.map(r => {
          const color = getColorForPct(r.stats.avgPct);
          const shortName = r.name.replace(' REGION', '').replace('FORT PORTRAL', 'FT. PORTAL');
          return (
            <Link
              key={r.id}
              href={`/region/${r.id}`}
              className="flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium border transition-opacity hover:opacity-80"
              style={{ borderColor: color, color: color, backgroundColor: `${color}15` }}
            >
              <span className="opacity-60">#{r.rank}</span>
              <span>{shortName}</span>
              <span className="opacity-70">{r.stats.avgPct}%</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
