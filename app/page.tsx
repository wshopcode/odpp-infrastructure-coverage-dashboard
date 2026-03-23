'use client';

import { useState } from 'react';
import OverviewCard from '@/components/OverviewCard';
import HeadOfficeCard from '@/components/HeadOfficeCard';
import PriorityRankingBar from '@/components/PriorityRankingBar';
import RegionCard from '@/components/RegionCard';
import ThemeToggle from '@/components/ThemeToggle';
import { getOrgStats, regions, CATEGORIES, getColorForPct } from '@/lib/data';

export default function Dashboard() {
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState<'name' | 'coverage' | 'rank'>('rank');

  const orgStats = getOrgStats();

  const filtered = regions
    .filter(r => r.name.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      if (sort === 'name') return a.name.localeCompare(b.name);
      if (sort === 'coverage') return b.stats.avgPct - a.stats.avgPct;
      return (a.rank ?? 99) - (b.rank ?? 99);
    });

  return (
    <div className="min-h-screen p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">🏛️ ODPP IT Infrastructure Dashboard</h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">ICT Division · Real-time coverage monitoring</p>
        </div>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <div className="flex items-center gap-2 bg-gray-100 dark:bg-gray-900 px-4 py-2 rounded-full border border-gray-200 dark:border-gray-800">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-sm text-gray-600 dark:text-gray-300">Live</span>
            <span className="text-sm text-gray-400 dark:text-gray-500">·</span>
            <span className="text-sm text-gray-900 dark:text-white font-medium">
              {regions.reduce((s, r) => s + r.stations.length, 0)} stations
            </span>
          </div>
        </div>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
        {CATEGORIES.map(cat => {
          const s = orgStats[cat.key];
          return (
            <OverviewCard
              key={cat.key}
              label={cat.label}
              icon={cat.icon}
              pct={s.pct}
              yes={s.yes}
              total={s.total}
              color={getColorForPct(s.pct)}
            />
          );
        })}
      </div>

      {/* Head Office + Ranking */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
        <div className="lg:col-span-1">
          <HeadOfficeCard />
        </div>
        <div className="lg:col-span-2">
          <PriorityRankingBar />
        </div>
      </div>

      {/* Region Cards */}
      <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-4 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold text-gray-900 dark:text-white">Regional Offices ({regions.length})</h2>
          <div className="flex gap-3">
            <input
              type="text"
              placeholder="Search regions..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="bg-gray-100 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg px-3 py-1.5 text-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 outline-none focus:border-gray-400 dark:focus:border-gray-500"
            />
            <select
              value={sort}
              onChange={e => setSort(e.target.value as 'name' | 'coverage' | 'rank')}
              className="bg-gray-100 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg px-3 py-1.5 text-sm text-gray-900 dark:text-white outline-none focus:border-gray-400 dark:focus:border-gray-500"
            >
              <option value="rank">Sort: Rank</option>
              <option value="coverage">Sort: Coverage</option>
              <option value="name">Sort: Name</option>
            </select>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.map(r => (
            <RegionCard key={r.id} region={r} />
          ))}
          {filtered.length === 0 && (
            <p className="text-gray-500 col-span-4 text-center py-8">No regions match your search.</p>
          )}
        </div>
      </div>

      {/* Legend */}
      <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-4">
        <h3 className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-3">Coverage Legend</h3>
        <div className="flex flex-wrap gap-4">
          {[
            { range: '80-100%', label: 'Excellent', color: '#059669' },
            { range: '60-79%', label: 'Good', color: '#0284c7' },
            { range: '40-59%', label: 'Fair', color: '#ca8a04' },
            { range: '20-39%', label: 'Needs Work', color: '#ea580c' },
            { range: '0-19%', label: 'Critical', color: '#dc2626' },
          ].map(item => (
            <div key={item.label} className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
              <span className="text-xs text-gray-600 dark:text-gray-300">{item.range} · {item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
