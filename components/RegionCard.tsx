'use client';

import Link from 'next/link';
import CircularProgress from './CircularProgress';
import { RegionWithStats, getColorForPct, getStatusLabel, CATEGORIES } from '@/lib/data';

interface Props {
  region: RegionWithStats;
}

export default function RegionCard({ region }: Props) {
  const color = getColorForPct(region.stats.avgPct);
  const status = getStatusLabel(region.stats.avgPct);
  return (
    <Link
      href={`/region/${region.id}`}
      className="block bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 hover:border-gray-400 dark:hover:border-gray-600 transition-all overflow-hidden cursor-pointer group"
    >
      <div className="h-1 w-full" style={{ backgroundColor: color }} />
      <div className="p-4">
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              {region.rank && (
                <span className="text-xs font-bold px-1.5 py-0.5 rounded text-white" style={{ backgroundColor: color }}>
                  #{region.rank}
                </span>
              )}
              <span
                className="text-xs px-2 py-0.5 rounded-full"
                style={{ backgroundColor: `${color}20`, color: color }}
              >
                {status}
              </span>
            </div>
            <h3 className="font-semibold text-sm text-gray-900 dark:text-white truncate">{region.name}</h3>
            <p className="text-xs text-gray-500 mt-0.5">{region.stations.length} stations</p>
          </div>
          <CircularProgress pct={region.stats.avgPct} size={64} strokeWidth={6} color={color} />
        </div>
        <div className="space-y-1.5">
          {CATEGORIES.map(cat => {
            const s = region.stats[cat.key];
            const c = getColorForPct(s.pct);
            return (
              <div key={cat.key} className="flex items-center gap-2">
                <span className="text-xs w-20 text-gray-500 dark:text-gray-400 flex items-center gap-1">
                  {cat.icon} {cat.label}
                </span>
                <div className="flex-1 bg-gray-200 dark:bg-gray-800 rounded-full h-1.5">
                  <div className="h-1.5 rounded-full" style={{ width: `${s.pct}%`, backgroundColor: c }} />
                </div>
                <span className="text-xs text-gray-500 dark:text-gray-400 w-16 text-right">
                  {s.pct}% ({s.yes}/{s.total})
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </Link>
  );
}
