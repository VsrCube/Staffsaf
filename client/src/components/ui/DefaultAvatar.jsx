const ROLE_PALETTES = {
  HR: { from: '#10B981', to: '#047857', glow: 'rgba(16, 185, 129, 0.35)' },
  Manager: { from: '#F59E0B', to: '#B45309', glow: 'rgba(245, 158, 11, 0.35)' },
  Employee: { from: '#6366F1', to: '#4338CA', glow: 'rgba(99, 102, 241, 0.35)' },
};

export default function DefaultAvatar({ role = 'Employee', size = 28, name = '' }) {
  const palette = ROLE_PALETTES[role] || ROLE_PALETTES.Employee;
  const gradId = `avatar_grad_${role}_${size}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={name ? `${name} profile picture` : 'Default profile picture'}
      style={{
        borderRadius: '9999px',
        flexShrink: 0,
        display: 'block',
        boxShadow: `0 2px 8px ${palette.glow}`,
      }}
    >
      <defs>
        <linearGradient id={gradId} x1="4" y1="2" x2="36" y2="38" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={palette.from} />
          <stop offset="100%" stopColor={palette.to} />
        </linearGradient>
        <linearGradient id={`${gradId}_shine`} x1="20" y1="0" x2="20" y2="20" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
      </defs>

      <circle cx="20" cy="20" r="20" fill={`url(#${gradId})`} />
      <circle cx="20" cy="14" r="16" fill={`url(#${gradId}_shine)`} />

      <circle cx="20" cy="15.2" r="6.2" fill="#FFFFFF" fillOpacity="0.94" />
      <path
        d="M8.5 34.5C9.6 28.1 14.1 24.5 20 24.5C25.9 24.5 30.4 28.1 31.5 34.5"
        fill="#FFFFFF"
        fillOpacity="0.92"
      />
      <circle cx="20" cy="20" r="19.25" stroke="#FFFFFF" strokeOpacity="0.22" strokeWidth="1.5" />
    </svg>
  );
}

