'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import ThemeToggle from '@/components/ThemeToggle';
import { getRegionById, getColorForPct, getStatusLabel, CATEGORIES } from '@/lib/data';

export default function RegionDetail() {
  const { id } = useParams() as { id: string };
  const region = getRegionById(id);

  if (!region) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500 dark:text-gray-400 text-lg">Region not found</p>
          <Link href="/" className="text-blue-500 hover:underline mt-2 block">
            ← Back to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  const color = getColorForPct(region.stats.avgPct);
  const status = getStatusLabel(region.stats.avgPct);

  return (
    <div className="min-h-screen p-6 max-w-6xl mx-auto">
      {/* Top bar */}
      <div className="flex items-center justify-between mb-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors text-sm"
        >
          ← Back to Dashboard
        </Link>
        <ThemeToggle />
      </div>

      {/* Header */}
      <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-6 mb-6">
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="text-xs px-2 py-0.5 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400 uppercase font-medium">
                {region.type}
              </span>
              <span
                className="text-xs px-2 py-1 rounded-full font-medium"
                style={{ backgroundColor: `${color}20`, color }}
              >
                {status}
              </span>
              {region.rank && (
                <span className="text-xs text-gray-400 dark:text-gray-500">Rank #{region.rank}</span>
              )}
            </div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{region.name}</h1>
            <p className="text-gray-500 dark:text-gray-400 mt-1">{region.stations.length} stations</p>
          </div>
          <div className="text-right">
            <div className="text-4xl font-bold" style={{ color }}>{region.stats.avgPct}%</div>
            <div className="text-sm text-gray-500 dark:text-gray-400 mt-1">Average Coverage</div>
          </div>
        </div>
      </div>

      {/* Category Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
        {CATEGORIES.map(cat => {
          const s = region.stats[cat.key];
          const c = getColorForPct(s.pct);
          return (
            <div key={cat.key} className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-4">
              <div className="text-xl mb-1">{cat.icon}</div>
              <div className="text-xs text-gray-500 dark:text-gray-400 mb-2">{cat.label}</div>
              <div className="text-2xl font-bold" style={{ color: c }}>{s.pct}%</div>
              <div className="text-xs text-gray-400 dark:text-gray-500 mt-1">{s.yes}/{s.total}</div>
              <div className="w-full bg-gray-200 dark:bg-gray-800 rounded-full h-1.5 mt-2">
                <div className="h-1.5 rounded-full" style={{ width: `${s.pct}%`, backgroundColor: c }} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Station Table */}
      <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 overflow-hidden">
        <div className="p-4 border-b border-gray-200 dark:border-gray-800">
          <h2 className="font-semibold text-gray-900 dark:text-white">Station Details</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-gray-500 dark:text-gray-400 text-xs uppercase tracking-wide border-b border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-transparent">
                <th className="text-left p-3 pl-4">Station</th>
                {CATEGORIES.map(cat => (
                  <th key={cat.key} className="text-center p-3">
                    {cat.icon} {cat.label}
                  </th>
                ))}
                <th className="text-center p-3">Score</th>
              </tr>
            </thead>
            <tbody>
              {region.stations.map((station, i) => {
                const isRSA = station.station.includes('RSA') || station.station === region.data.station;
                const score = CATEGORIES.filter(c => station[c.key] === 'YES').length;
                return (
                  <tr
                    key={i}
                    className={`border-b border-gray-100 dark:border-gray-800 last:border-0 transition-colors ${
                      isRSA
                        ? 'bg-blue-50 dark:bg-blue-950'
                        : 'hover:bg-gray-50 dark:hover:bg-gray-800'
                    }`}
                  >
                    <td className="p-3 pl-4 font-medium text-gray-900 dark:text-white">
                      <div className="flex items-center gap-2">
                        {isRSA && <span className="text-yellow-500">★</span>}
                        {station.station}
                      </div>
                    </td>
                    {CATEGORIES.map(cat => (
                      <td key={cat.key} className="p-3 text-center">
                        {station[cat.key] === 'YES' ? (
                          <span className="text-emerald-500 font-bold">✓</span>
                        ) : (
                          <span className="text-red-500">✗</span>
                        )}
                      </td>
                    ))}
                    <td className="p-3 text-center">
                      <span
                        className="px-2 py-0.5 rounded-full text-xs font-medium"
                        style={{
                          backgroundColor: `${getColorForPct((score / 5) * 100)}20`,
                          color: getColorForPct((score / 5) * 100),
                        }}
                      >
                        {score}/5
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
