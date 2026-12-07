import { useState } from 'react';

export default function MiniChart({
  data = [],
  type = 'bar',
  height = 160,
  color = 'var(--accent-primary)',
  valuePrefix = '',
  valueSuffix = '',
  emptyText = 'No chart data available',
}) {
  const [hovered, setHovered] = useState(null);

  if (!data || data.length === 0) {
    return (
      <div
        style={{
          height,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'var(--text-muted)',
          fontSize: 13,
        }}
      >
        {emptyText}
      </div>
    );
  }

  const width = 460;
  const padTop = 18;
  const padBottom = 26;
  const padX = 16;
  const plotW = width - padX * 2;
  const plotH = height - padTop - padBottom;

  const maxVal = Math.max(...data.map((d) => Number(d.value) || 0), 1);

  const barStep = plotW / data.length;
  const barWidth = Math.min(34, Math.max(12, barStep * 0.56));

  const points = data.map((d, idx) => {
    const val = Number(d.value) || 0;
    const x =
      data.length === 1
        ? padX + plotW / 2
        : padX + (idx / (data.length - 1)) * plotW;
    const y = padTop + plotH - (val / maxVal) * plotH;
    return { x, y, val, label: d.label, meta: d.meta };
  });

  const linePath = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
  const areaPath =
    points.length > 0
      ? `${linePath} L ${points[points.length - 1].x} ${padTop + plotH} L ${points[0].x} ${padTop + plotH} Z`
      : '';

  return (
    <div className="mini-chart-wrap" style={{ height }}>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        width="100%"
        height={height}
        style={{ overflow: 'visible', display: 'block' }}
        role="img"
        aria-label="Activity chart"
      >
        <line
          x1={padX}
          y1={padTop + plotH}
          x2={width - padX}
          y2={padTop + plotH}
          stroke="var(--border-subtle)"
          strokeWidth="1"
        />

        {type === 'area' ? (
          <>
            <defs>
              <linearGradient id="miniAreaGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={color} stopOpacity="0.28" />
                <stop offset="100%" stopColor={color} stopOpacity="0.02" />
              </linearGradient>
            </defs>
            {areaPath && <path d={areaPath} fill="url(#miniAreaGrad)" />}
            {linePath && (
              <path
                d={linePath}
                fill="none"
                stroke={color}
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            )}
            {points.map((p, idx) => {
              const isHover = hovered?.idx === idx;
              return (
                <g key={p.label + idx}>
                  <circle
                    cx={p.x}
                    cy={p.y}
                    r={isHover ? 5.5 : 3.5}
                    fill={color}
                    stroke="var(--bg-surface)"
                    strokeWidth="2"
                    style={{ cursor: 'pointer', transition: 'r 120ms ease' }}
                    onMouseEnter={() =>
                      setHovered({
                        idx,
                        leftPct: (p.x / width) * 100,
                        topPx: p.y - 10,
                        label: p.label,
                        val: p.val,
                      })
                    }
                    onMouseLeave={() => setHovered(null)}
                  />
                  <text
                    x={p.x}
                    y={height - 6}
                    textAnchor="middle"
                    fontSize="10.5"
                    fill="var(--text-muted)"
                  >
                    {p.label}
                  </text>
                </g>
              );
            })}
          </>
        ) : (
          data.map((d, idx) => {
            const val = Number(d.value) || 0;
            const barH = Math.max(3, (val / maxVal) * plotH);
            const x = padX + idx * barStep + (barStep - barWidth) / 2;
            const y = padTop + plotH - barH;
            const isHover = hovered?.idx === idx;
            return (
              <g key={d.label + idx}>
                <rect
                  x={x}
                  y={y}
                  width={barWidth}
                  height={barH}
                  rx="5"
                  fill={color}
                  opacity={hovered === null || isHover ? 1 : 0.45}
                  style={{ cursor: 'pointer', transition: 'opacity 140ms ease' }}
                  onMouseEnter={() =>
                    setHovered({
                      idx,
                      leftPct: ((x + barWidth / 2) / width) * 100,
                      topPx: y - 8,
                      label: d.label,
                      val,
                    })
                  }
                  onMouseLeave={() => setHovered(null)}
                />
                <text
                  x={x + barWidth / 2}
                  y={height - 6}
                  textAnchor="middle"
                  fontSize="10.5"
                  fill="var(--text-muted)"
                >
                  {d.label}
                </text>
              </g>
            );
          })
        )}
      </svg>

      {hovered && (
        <div
          className="mini-chart-tooltip tabular-nums"
          style={{
            left: `${hovered.leftPct}%`,
            top: `${Math.max(4, hovered.topPx)}px`,
          }}
        >
          {hovered.label}: {valuePrefix}
          {hovered.val}
          {valueSuffix}
        </div>
      )}
    </div>
  );
}
