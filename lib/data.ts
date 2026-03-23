import rawData from '../public/odpp_data.json';

export interface StationData {
  station: string;
  multi_printer: string;
  pc: string;
  lan: string;
  wlan: string;
  wifi: string;
}

export interface RegionEntry {
  name: string;
  type: 'HQS' | 'REGION';
  data: StationData;
  stations: StationData[];
}

export interface CoverageStats {
  multi_printer: { yes: number; total: number; pct: number };
  pc: { yes: number; total: number; pct: number };
  lan: { yes: number; total: number; pct: number };
  wlan: { yes: number; total: number; pct: number };
  wifi: { yes: number; total: number; pct: number };
  avgPct: number;
}

export interface RegionWithStats extends RegionEntry {
  id: string;
  stats: CoverageStats;
  rank?: number;
}

function computeStats(stations: StationData[]): CoverageStats {
  const total = stations.length;
  if (total === 0) return {
    multi_printer: { yes: 0, total: 0, pct: 0 },
    pc: { yes: 0, total: 0, pct: 0 },
    lan: { yes: 0, total: 0, pct: 0 },
    wlan: { yes: 0, total: 0, pct: 0 },
    wifi: { yes: 0, total: 0, pct: 0 },
    avgPct: 0
  };
  const fields = ['multi_printer', 'pc', 'lan', 'wlan', 'wifi'] as const;
  const result: Partial<CoverageStats> = {};
  let sumPct = 0;
  for (const f of fields) {
    const yes = stations.filter(s => s[f] === 'YES').length;
    const pct = Math.round((yes / total) * 100);
    (result as any)[f] = { yes, total, pct };
    sumPct += pct;
  }
  result.avgPct = Math.round(sumPct / 5);
  return result as CoverageStats;
}

export const allRegions: RegionWithStats[] = (rawData as RegionEntry[]).map((r) => ({
  ...r,
  id: r.name.toLowerCase().replace(/[\s,]/g, '-').replace(/-+/g, '-'),
  stats: computeStats(r.stations),
}));

// Sort regions (not HQS) by avgPct descending and assign rank
const regionsSorted = allRegions
  .filter(r => r.type === 'REGION')
  .sort((a, b) => b.stats.avgPct - a.stats.avgPct);
regionsSorted.forEach((r, i) => { r.rank = i + 1; });

export const regions = allRegions.filter(r => r.type === 'REGION');
export const hqsEntries = allRegions.filter(r => r.type === 'HQS');

export function getRegionById(id: string): RegionWithStats | undefined {
  return allRegions.find(r => r.id === id);
}

// Org-wide stats (all stations across all entries)
export function getOrgStats(): CoverageStats {
  const allStations = allRegions.flatMap(r => r.stations);
  return computeStats(allStations);
}

export function getColorForPct(pct: number): string {
  if (pct >= 80) return '#059669';
  if (pct >= 60) return '#0284c7';
  if (pct >= 40) return '#ca8a04';
  if (pct >= 20) return '#ea580c';
  return '#dc2626';
}

export function getStatusLabel(pct: number): string {
  if (pct >= 80) return 'Excellent';
  if (pct >= 60) return 'Good';
  if (pct >= 40) return 'Fair';
  if (pct >= 20) return 'Needs Work';
  return 'Critical';
}

export function getBgColorClass(pct: number): string {
  if (pct >= 80) return 'bg-emerald-600';
  if (pct >= 60) return 'bg-blue-600';
  if (pct >= 40) return 'bg-amber-600';
  if (pct >= 20) return 'bg-orange-600';
  return 'bg-red-700';
}

export const CATEGORIES = [
  { key: 'multi_printer' as const, label: 'Multi Printer', icon: '🖨️' },
  { key: 'pc' as const, label: 'Computer/PC', icon: '💻' },
  { key: 'lan' as const, label: 'LAN', icon: '🔌' },
  { key: 'wlan' as const, label: 'WLAN', icon: '📡' },
  { key: 'wifi' as const, label: 'WiFi', icon: '📶' },
] as const;
