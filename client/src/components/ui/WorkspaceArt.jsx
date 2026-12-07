export function WorkspaceDeskArt({ className = '' }) {
  return (
    <svg
      viewBox="0 0 360 150"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      style={{ width: '100%', height: 'auto', display: 'block', borderRadius: 'var(--radius-md)' }}
    >
      <rect width="360" height="150" rx="10" fill="var(--bg-surface-alt)" />
      <rect x="28" y="20" width="94" height="62" rx="6" stroke="var(--border-subtle)" strokeWidth="1" fill="var(--bg-surface)" opacity="0.7" />
      <line x1="42" y1="38" x2="96" y2="38" stroke="var(--border-strong)" strokeWidth="2" strokeLinecap="round" />
      <line x1="42" y1="50" x2="82" y2="50" stroke="var(--border-subtle)" strokeWidth="2" strokeLinecap="round" />
      <line x1="42" y1="62" x2="106" y2="62" stroke="var(--accent-primary)" strokeWidth="2" strokeLinecap="round" opacity="0.65" />

      <rect x="0" y="122" width="360" height="28" fill="var(--border-subtle)" opacity="0.55" />
      <line x1="0" y1="122" x2="360" y2="122" stroke="var(--border-strong)" strokeWidth="1.2" />

      <path d="M58 100H82L78 122H62L58 100Z" fill="var(--text-secondary)" opacity="0.85" />
      <path d="M70 100C70 84 58 76 52 78C56 88 64 94 70 100Z" fill="#10B981" opacity="0.85" />
      <path d="M70 100C70 80 82 72 88 76C84 87 76 93 70 100Z" fill="#34D399" opacity="0.85" />
      <path d="M70 100C68 82 70 70 72 68C74 78 73 90 70 100Z" fill="#059669" />

      <rect x="132" y="64" width="96" height="54" rx="5" fill="#18181B" stroke="var(--border-strong)" strokeWidth="1.2" />
      <rect x="137" y="69" width="86" height="44" rx="3" fill="var(--accent-primary)" opacity="0.16" />
      <rect x="145" y="77" width="32" height="5" rx="2.5" fill="var(--accent-primary)" opacity="0.85" />
      <rect x="145" y="87" width="54" height="4" rx="2" fill="var(--text-muted)" opacity="0.5" />
      <rect x="145" y="95" width="42" height="4" rx="2" fill="var(--text-muted)" opacity="0.35" />
      <path d="M122 118H238L244 122H116L122 118Z" fill="#27272A" />

      <path d="M276 122H310L305 117H281L276 122Z" fill="var(--text-primary)" opacity="0.9" />
      <path d="M294 117L304 72L282 52" stroke="var(--text-primary)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M266 56L288 42L294 58L270 66L266 56Z" fill="var(--text-primary)" />
      <path d="M268 62L244 106L286 106L278 64Z" fill="url(#lamp_glow)" />

      <defs>
        <linearGradient id="lamp_glow" x1="273" y1="62" x2="265" y2="108" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FDE68A" stopOpacity="0.28" />
          <stop offset="1" stopColor="#FDE68A" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  );
}

