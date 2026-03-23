'use client';

interface Props {
  pct: number;
  size?: number;
  strokeWidth?: number;
  color: string;
}

export default function CircularProgress({ pct, size = 80, strokeWidth = 8, color }: Props) {
  const r = (size - strokeWidth) / 2;
  const circ = 2 * Math.PI * r;
  const dash = (pct / 100) * circ;
  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)', position: 'absolute' }}>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--circle-track)" strokeWidth={strokeWidth} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeDasharray={`${dash} ${circ}`}
          strokeLinecap="round"
        />
      </svg>
      <span style={{ fontSize: size * 0.22, fontWeight: 'bold', color: 'var(--text-primary)', position: 'relative', zIndex: 1 }}>
        {pct}%
      </span>
    </div>
  );
}
