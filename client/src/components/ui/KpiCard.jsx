function getKpiBadge(label = '') {
  const l = label.toLowerCase();

  if (l.includes('employee') || l.includes('team')) {
    return {
      bg: 'linear-gradient(145deg, rgba(59, 130, 246, 0.28) 0%, rgba(30, 64, 175, 0.16) 100%)',
      border: 'rgba(96, 165, 250, 0.42)',
      shadow: 'inset 0 1px 1px rgba(255,255,255,0.22), 0 4px 12px rgba(37, 99, 235, 0.22)',
      svg: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <defs>
            <linearGradient id="kpi_blue_a" x1="4" y1="4" x2="18" y2="20" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#93C5FD" />
              <stop offset="100%" stopColor="#2563EB" />
            </linearGradient>
          </defs>
          <circle cx="9.5" cy="8.2" r="3.4" fill="url(#kpi_blue_a)" />
          <path d="M3.5 19.2c0-3 2.7-4.9 6-4.9s6 1.9 6 4.9H3.5z" fill="url(#kpi_blue_a)" opacity="0.92" />
          <circle cx="17" cy="9.2" r="2.4" fill="#BFDBFE" opacity="0.85" />
          <path d="M16.2 14.5c2.4.4 4.3 1.8 4.3 4.5h-4.2" fill="#93C5FD" opacity="0.75" />
        </svg>
      ),
    };
  }

  if (l.includes('pending')) {
    return {
      bg: 'linear-gradient(145deg, rgba(245, 158, 11, 0.28) 0%, rgba(180, 83, 9, 0.16) 100%)',
      border: 'rgba(251, 191, 36, 0.42)',
      shadow: 'inset 0 1px 1px rgba(255,255,255,0.22), 0 4px 12px rgba(217, 119, 6, 0.22)',
      svg: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <defs>
            <linearGradient id="kpi_amber_a" x1="4" y1="3" x2="20" y2="21" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FDE68A" />
              <stop offset="100%" stopColor="#D97706" />
            </linearGradient>
          </defs>
          <circle cx="12" cy="12" r="8.5" fill="url(#kpi_amber_a)" />
          <circle cx="12" cy="12" r="6.2" fill="#18120B" fillOpacity="0.28" />
          <path d="M12 7.8v4.5l3 1.9" stroke="#FFFBEB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
    };
  }

  if (l.includes('present') || l.includes('approved') || l.includes('attendance')) {
    return {
      bg: 'linear-gradient(145deg, rgba(16, 185, 129, 0.28) 0%, rgba(4, 120, 87, 0.16) 100%)',
      border: 'rgba(52, 211, 153, 0.42)',
      shadow: 'inset 0 1px 1px rgba(255,255,255,0.22), 0 4px 12px rgba(5, 150, 105, 0.22)',
      svg: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <defs>
            <linearGradient id="kpi_green_a" x1="3" y1="3" x2="21" y2="21" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#6EE7B7" />
              <stop offset="100%" stopColor="#059669" />
            </linearGradient>
          </defs>
          <rect x="3.5" y="3.5" width="17" height="17" rx="5.5" fill="url(#kpi_green_a)" />
          <path d="M8.4 12.3l2.5 2.5 4.8-5.2" stroke="#ECFDF5" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
    };
  }

  if (l.includes('announcement')) {
    return {
      bg: 'linear-gradient(145deg, rgba(168, 85, 247, 0.28) 0%, rgba(107, 33, 168, 0.16) 100%)',
      border: 'rgba(192, 132, 252, 0.42)',
      shadow: 'inset 0 1px 1px rgba(255,255,255,0.22), 0 4px 12px rgba(147, 51, 234, 0.22)',
      svg: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <defs>
            <linearGradient id="kpi_violet_a" x1="4" y1="5" x2="19" y2="19" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#E9D5FF" />
              <stop offset="100%" stopColor="#9333EA" />
            </linearGradient>
          </defs>
          <path
            d="M4.5 10.5v3a1.5 1.5 0 001.5 1.5h2.4l6 3.3c.7.4 1.6-.1 1.6-.9V6.6c0-.8-.9-1.3-1.6-.9L8.4 9H6a1.5 1.5 0 00-1.5 1.5z"
            fill="url(#kpi_violet_a)"
          />
          <path d="M18.6 9.3a3.6 3.6 0 010 5.4" stroke="#E9D5FF" strokeWidth="2" strokeLinecap="round" />
        </svg>
      ),
    };
  }

  if (l.includes('training')) {
    return {
      bg: 'linear-gradient(145deg, rgba(99, 102, 241, 0.28) 0%, rgba(55, 48, 163, 0.16) 100%)',
      border: 'rgba(129, 140, 248, 0.42)',
      shadow: 'inset 0 1px 1px rgba(255,255,255,0.22), 0 4px 12px rgba(79, 70, 229, 0.22)',
      svg: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <defs>
            <linearGradient id="kpi_indigo_a" x1="4" y1="4" x2="20" y2="20" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#C7D2FE" />
              <stop offset="100%" stopColor="#4F46E5" />
            </linearGradient>
          </defs>
          <path d="M12 4.5L3.5 9l8.5 4.5L20.5 9 12 4.5z" fill="url(#kpi_indigo_a)" />
          <path d="M6.8 11.4v4.4c0 1.4 2.3 2.7 5.2 2.7s5.2-1.3 5.2-2.7v-4.4L12 14.1l-5.2-2.7z" fill="#818CF8" opacity="0.85" />
        </svg>
      ),
    };
  }

  return null;
}

export default function KpiCard({
  label,
  value,
  hint,
  delta,
  icon: Icon,
  className = '',
}) {
  const badge = getKpiBadge(label);

  return (
    <div className={`kpi-card ${className}`.trim()}>
      <div className="kpi-top">
        <span className="kpi-label">{label}</span>
        {badge ? (
          <span
            className="kpi-icon"
            aria-hidden="true"
            style={{
              background: badge.bg,
              border: `1px solid ${badge.border}`,
              boxShadow: badge.shadow,
            }}
          >
            {badge.svg}
          </span>
        ) : (
          Icon && (
            <span className="kpi-icon" aria-hidden="true">
              <Icon size={18} />
            </span>
          )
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
