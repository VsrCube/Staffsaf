export default function KpiCard({
  label,
  value,
  hint,
  delta,
  icon: Icon,
  className = '',
}) {
  return (
    <div className={`kpi-card ${className}`.trim()}>
      <div className="kpi-top">
        <span className="kpi-label">{label}</span>
        {Icon && (
          <span className="kpi-icon" aria-hidden="true">
            <Icon size={22} strokeWidth={1.75} />
          </span>
        )}
      </div>

      <div className="kpi-value tabular-nums">{value ?? '—'}</div>

      {(hint || delta) && (
        <div className="kpi-meta">
          {delta && <span style={{ fontWeight: 600, color: 'var(--accent-primary)' }}>{delta}</span>}
          {hint && <span>{hint}</span>}
        </div>
      )}
    </div>
  );
}
