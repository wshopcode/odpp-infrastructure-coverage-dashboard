'use client';

import Link from 'next/link';
import CircularProgress from './CircularProgress';
import { hqsEntries, getColorForPct, CATEGORIES } from '@/lib/data';

export default function HeadOfficeCard() {
  const totalStations = hqsEntries.reduce((s, e) => s + e.stations.length, 0);
  const allHqsStations = hqsEntries.flatMap(e => e.stations);
  // compute overall HQS avg
  const hqsAvg = Math.round(hqsEntries.reduce((s, e) => s + e.stats.avgPct, 0) / hqsEntries.length);
  const color = getColorForPct(hqsAvg);

  return (
    <div className="rounded-xl p-6 border border-purple-300 dark:border-purple-800 h-full" style={{ background: 'var(--hqs-gradient)' }}>
      <div className="flex items-start justify-between mb-4">
        <div>
          <h2 className="text-xl font-bold text-purple-800 dark:text-purple-200">🏛️ Head Office (HQS)</h2>
          <p className="text-purple-700 dark:text-purple-300 text-sm mt-1">{hqsEntries.length} Directorates · {totalStations} Units/Divisions</p>
        </div>
        <CircularProgress pct={hqsAvg} size={80} color={color} />
      </div>
      {/* Category bars */}
      <div className="flex flex-col gap-2 mb-5">
        {CATEGORIES.map(cat => {
          const yes = allHqsStations.filter(s => s[cat.key] === 'YES').length;
          const pct = allHqsStations.length > 0 ? Math.round((yes / allHqsStations.length) * 100) : 0;
          const c = getColorForPct(pct);
          return (
            <div key={cat.key} className="flex items-center gap-2">
              <span className="text-sm w-28 text-purple-800 dark:text-purple-200">{cat.icon} {cat.label}</span>
              <div className="flex-1 bg-purple-200 dark:bg-purple-900 rounded-full h-1.5">
                <div className="h-1.5 rounded-full" style={{ width: `${pct}%`, backgroundColor: c }} />
              </div>
              <span className="text-xs text-purple-700 dark:text-purple-300 w-8 text-right">{pct}%</span>
            </div>
          );
        })}
      </div>
      {/* Department buttons */}
      <div className="grid grid-cols-2 gap-2">
        {hqsEntries.map(e => (
          <Link
            key={e.id}
            href={`/region/${e.id}`}
            className="bg-purple-100 hover:bg-purple-200 dark:bg-purple-900 dark:hover:bg-purple-800 rounded-lg p-3 text-xs text-purple-800 dark:text-purple-200 font-medium transition-colors"
          >
            {e.name.replace('HQS-', '')}
            <span className="block text-purple-600 dark:text-purple-400 mt-0.5">{e.stats.avgPct}% coverage</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
