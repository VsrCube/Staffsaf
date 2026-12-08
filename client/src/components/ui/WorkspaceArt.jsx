import { useState } from 'react';

const ROLE_ART_PALETTES = {
  Employee: {
    wallDay: ['#F4F7FA', '#E7EBF2', '#D4DDE9'],
    wallNight: ['#2B2F40', '#3C4666', '#4E587F'],
    hillsBack: ['#93A9C7', '#6C7FAD'],
    hillsFront: ['#6C7FAD', '#5C7AAA'],
    accent: '#5C7AAA',
    accentSoft: '#6C7FAD',
    laptopBody: '#2B2F40',
    laptopScreen: '#4E587F',
    lampBodyDay: '#2B2F40',
    lampArmDay: '#4E587F',
    hintBg: 'rgba(43, 47, 64, 0.82)',
    hintBorder: 'rgba(212, 221, 233, 0.35)',
  },
  HR: {
    wallDay: ['#F1F8F4', '#DCEFE3', '#BCDECA'],
    wallNight: ['#0D211A', '#1E4736', '#245843'],
    hillsBack: ['#8FC6A9', '#479F77'],
    hillsFront: ['#5FA884', '#487628'],
    accent: '#487628',
    accentSoft: '#479F77',
    laptopBody: '#0D211A',
    laptopScreen: '#245843',
    lampBodyDay: '#0D211A',
    lampArmDay: '#2D6E52',
    hintBg: 'rgba(13, 33, 26, 0.82)',
    hintBorder: 'rgba(188, 222, 202, 0.35)',
  },
  Manager: {
    wallDay: ['#F8F6F4', '#EEEBE6', '#DDD5CB'],
    wallNight: ['#2B221F', '#52423C', '#645048'],
    hillsBack: ['#E7DABD', '#C9BCAD'],
    hillsFront: ['#C9BCAD', '#A0846F'],
    accent: '#8A6B3E',
    accentSoft: '#C9BCAD',
    laptopBody: '#2B221F',
    laptopScreen: '#52423C',
    lampBodyDay: '#2B221F',
    lampArmDay: '#7A6054',
    hintBg: 'rgba(43, 34, 31, 0.82)',
    hintBorder: 'rgba(201, 188, 173, 0.38)',
  },
};

export function WorkspaceDeskArt({ activeRole = 'Employee', className = '' }) {
  const [lampOn, setLampOn] = useState(true);
  const [plantBloomed, setPlantBloomed] = useState(false);

  const palette = ROLE_ART_PALETTES[activeRole] || ROLE_ART_PALETTES.Employee;
  const canToggleLamp = activeRole === 'Employee' || activeRole === 'Manager';
  const canTogglePlant = activeRole === 'HR' || activeRole === 'Manager';

  const toggleLamp = () => {
    if (!canToggleLamp) return;
    setLampOn((prev) => !prev);
  };

  const togglePlant = () => {
    if (!canTogglePlant) return;
    setPlantBloomed((prev) => !prev);
  };

  const handleKeyDown = (action) => (e) => {
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      action();
    }
  };

  return (
    <div className={`workspace-art-wrap ${lampOn ? 'is-lamp-on' : 'is-lamp-off'} ${className}`.trim()}>
      <svg
        viewBox="0 0 360 176"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="workspace-art-svg"
        role="img"
        aria-label={`Interactive ${activeRole} workspace illustration.`}
      >
        <defs>
          <linearGradient id="art_wall_day" x1="0" y1="0" x2="360" y2="140" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={palette.wallDay[0]} />
            <stop offset="55%" stopColor={palette.wallDay[1]} />
            <stop offset="100%" stopColor={palette.wallDay[2]} />
          </linearGradient>
          <linearGradient id="art_wall_night" x1="0" y1="0" x2="360" y2="140" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={palette.wallNight[0]} />
            <stop offset="55%" stopColor={palette.wallNight[1]} />
            <stop offset="100%" stopColor={palette.wallNight[2]} />
          </linearGradient>
          <radialGradient id="art_sun_orb" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.88" />
            <stop offset="65%" stopColor="#FDBA74" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#FDBA74" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="art_arch_glow" x1="180" y1="12" x2="180" y2="138" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={palette.hillsBack[0]} stopOpacity="0.45" />
            <stop offset="100%" stopColor={palette.hillsBack[1]} stopOpacity="0.08" />
          </linearGradient>
          <linearGradient id="art_hills_back" x1="0" y1="88" x2="360" y2="142" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={palette.hillsBack[0]} stopOpacity="0.48" />
            <stop offset="100%" stopColor={palette.hillsBack[1]} stopOpacity="0.28" />
          </linearGradient>
          <linearGradient id="art_hills_front" x1="0" y1="100" x2="360" y2="142" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={palette.hillsFront[0]} stopOpacity="0.4" />
            <stop offset="100%" stopColor={palette.hillsFront[1]} stopOpacity="0.24" />
          </linearGradient>
          <linearGradient id="lamp_cone_grad" x1="274" y1="62" x2="258" y2="140" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.62" />
            <stop offset="55%" stopColor="#FDE68A" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#FDE68A" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="desk_surface_grad" x1="0" y1="138" x2="360" y2="176" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={lampOn ? '#E2E8F0' : '#1E293B'} />
            <stop offset="100%" stopColor={lampOn ? '#CBD5E1' : '#0F172A'} />
          </linearGradient>
        </defs>

        {/* Layered vector art backdrop */}
        <rect
          width="360"
          height="176"
          rx="12"
          fill={lampOn ? 'url(#art_wall_day)' : 'url(#art_wall_night)'}
          className="art-transition"
        />

        {/* Architectural window arch + scenic vector hills */}
        <path
          d="M112 138V68C112 31.5 142.4 14 180 14C217.6 14 248 31.5 248 68V138H112Z"
          fill={lampOn ? 'url(#art_arch_glow)' : 'rgba(15, 23, 42, 0.45)'}
          stroke={palette.accent}
          strokeOpacity={lampOn ? 0.24 : 0.3}
          strokeWidth="1.2"
          className="art-transition"
        />
        <circle
          cx="206"
          cy="52"
          r="26"
          fill="url(#art_sun_orb)"
          style={{ opacity: lampOn ? 1 : 0.3 }}
          className="art-transition"
        />
        <circle
          cx="206"
          cy="52"
          r="11"
          fill={lampOn ? '#FEF3C7' : '#E0E7FF'}
          opacity={lampOn ? 0.9 : 0.7}
          className="art-transition"
        />
        <path
          d="M112 114C132 96 154 98 176 110C198 122 222 100 248 108V138H112V114Z"
          fill="url(#art_hills_back)"
        />
        <path
          d="M112 124C140 112 166 122 194 116C216 111 232 118 248 124V138H112V124Z"
          fill="url(#art_hills_front)"
        />

        {/* Twinkling stars when lamp is off */}
        <g style={{ opacity: lampOn ? 0 : 0.85 }} className="art-transition">
          <circle cx="142" cy="46" r="1.4" fill="#E0E7FF" />
          <circle cx="164" cy="34" r="1" fill="#C7D2FE" />
          <circle cx="228" cy="38" r="1.3" fill="#FDE68A" />
          <circle cx="60" cy="30" r="1.2" fill="#C7D2FE" />
          <circle cx="316" cy="28" r="1.4" fill="#E0E7FF" />
        </g>

        {/* Floating schedule / analytics card on wall */}
        <g opacity={lampOn ? 0.92 : 0.65} className="art-transition">
          <rect
            x="24"
            y="24"
            width="86"
            height="54"
            rx="8"
            fill={lampOn ? 'rgba(255,255,255,0.86)' : 'rgba(15, 23, 42, 0.72)'}
            stroke={palette.accent}
            strokeOpacity={0.25}
            strokeWidth="1"
          />
          <line x1="36" y1="39" x2="84" y2="39" stroke={palette.accent} strokeWidth="2.4" strokeLinecap="round" opacity="0.88" />
          <line x1="36" y1="50" x2="72" y2="50" stroke={lampOn ? '#94A3B8' : palette.accentSoft} strokeWidth="2" strokeLinecap="round" opacity="0.65" />
          <line x1="36" y1="61" x2="94" y2="61" stroke={palette.accentSoft} strokeWidth="2" strokeLinecap="round" opacity="0.78" />
        </g>

        {/* Desk surface */}
        <rect x="0" y="138" width="360" height="38" fill="url(#desk_surface_grad)" className="art-transition" />
        <line
          x1="0"
          y1="138"
          x2="360"
          y2="138"
          stroke={palette.accent}
          strokeOpacity={0.28}
          strokeWidth="1.2"
        />

        {/* Flowerpot / Plant (Interactive in HR & Manager) */}
        <g
          className={`art-plant ${canTogglePlant ? 'is-interactive' : ''} ${plantBloomed ? 'is-bloomed' : ''}`}
          role={canTogglePlant ? 'button' : undefined}
          tabIndex={canTogglePlant ? 0 : undefined}
          aria-pressed={canTogglePlant ? plantBloomed : undefined}
          aria-label={canTogglePlant ? (plantBloomed ? 'Fold plant blooms' : 'Bloom flowerpot') : undefined}
          onClick={canTogglePlant ? togglePlant : undefined}
          onKeyDown={canTogglePlant ? handleKeyDown(togglePlant) : undefined}
        >
          {canTogglePlant && <rect x="42" y="68" width="54" height="72" fill="transparent" />}
          <path d="M56 116H80L76 138H60L56 116Z" fill={lampOn ? '#64748B' : '#475569'} />
          <rect x="54" y="113" width="28" height="4" rx="2" fill={lampOn ? '#475569' : '#334155'} />
          <path d="M68 113C68 97 56 89 50 91C54 101 62 107 68 113Z" fill="#10B981" />
          <path d="M68 113C68 93 80 85 86 89C82 100 74 106 68 113Z" fill="#34D399" />
          <path d="M68 113C66 95 68 83 70 81C72 91 71 103 68 113Z" fill="#059669" />

          {/* Blooms that appear when plantBloomed is true */}
          <g className="art-plant-blooms" style={{ opacity: plantBloomed ? 1 : 0, transform: plantBloomed ? 'scale(1)' : 'scale(0.3)' }}>
            <circle cx="51" cy="88" r="5" fill="#F472B6" />
            <circle cx="51" cy="88" r="2" fill="#FEF08A" />
            <circle cx="70" cy="77" r="6" fill="#FB7185" />
            <circle cx="70" cy="77" r="2.4" fill="#FEF08A" />
            <circle cx="86" cy="86" r="4.8" fill="#FBBF24" />
            <circle cx="86" cy="86" r="1.9" fill="#FFFBEB" />
          </g>
        </g>

        {/* Laptop */}
        <g>
          <rect
            x="130"
            y="80"
            width="100"
            height="54"
            rx="6"
            fill={palette.laptopBody}
            stroke={palette.accent}
            strokeOpacity="0.45"
            strokeWidth="1.2"
            className="art-transition"
          />
          <rect
            x="136"
            y="86"
            width="88"
            height="42"
            rx="3.5"
            fill={palette.laptopScreen}
            opacity={lampOn ? 0.92 : 0.65}
            className="art-transition"
          />
          <rect x="144" y="94" width="34" height="5" rx="2.5" fill={palette.accentSoft} />
          <rect x="144" y="104" width="56" height="4" rx="2" fill="#FFFFFF" opacity="0.55" />
          <rect x="144" y="112" width="42" height="4" rx="2" fill="#FFFFFF" opacity="0.35" />
          <path d="M120 134H240L246 138H114L120 134Z" fill="#334155" />
        </g>

        {/* Desk Lamp (Interactive in Employee & Manager) */}
        <g
          className={`art-lamp-trigger ${canToggleLamp ? 'is-interactive' : ''}`}
          role={canToggleLamp ? 'button' : undefined}
          tabIndex={canToggleLamp ? 0 : undefined}
          aria-pressed={canToggleLamp ? lampOn : undefined}
          aria-label={canToggleLamp ? (lampOn ? 'Turn off desk lamp' : 'Turn on desk lamp') : undefined}
          onClick={canToggleLamp ? toggleLamp : undefined}
          onKeyDown={canToggleLamp ? handleKeyDown(toggleLamp) : undefined}
        >
          {canToggleLamp && <rect x="240" y="42" width="84" height="100" fill="transparent" />}

          <path
            d="M270 68L234 138H294L282 70Z"
            fill="url(#lamp_cone_grad)"
            className="art-lamp-cone"
            style={{ opacity: lampOn ? 1 : 0 }}
          />
          <ellipse
            cx="264"
            cy="138"
            rx="34"
            ry="4"
            fill="#FDE68A"
            className="art-lamp-cone"
            style={{ opacity: lampOn ? 0.45 : 0 }}
          />

          <path d="M282 138H318L312 132H288L282 138Z" fill={lampOn ? palette.lampArmDay : '#94A3B8'} className="art-transition" />
          <path
            d="M300 132L310 82L286 60"
            stroke={lampOn ? palette.lampArmDay : '#CBD5E1'}
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="art-transition"
          />
          <circle cx="310" cy="82" r="3" fill={palette.accent} />

          <g
            className="art-lamp-head"
            style={{
              transformOrigin: '286px 60px',
              transform: lampOn ? 'rotate(0deg)' : 'rotate(-14deg)',
            }}
          >
            <path d="M266 64L290 48L297 65L272 74L266 64Z" fill={lampOn ? palette.lampBodyDay : '#E2E8F0'} className="art-transition" />
            <ellipse
              cx="275"
              cy="70"
              rx="6"
              ry="3"
              transform="rotate(-18 275 70)"
              fill={lampOn ? '#FEF08A' : '#475569'}
              className="art-transition"
            />
            <line x1="286" y1="68" x2="286" y2="85" stroke={lampOn ? palette.accent : '#94A3B8'} strokeWidth="1.4" strokeLinecap="round" />
            <circle cx="286" cy="87" r="2.6" fill={lampOn ? '#F59E0B' : '#94A3B8'} />
          </g>
        </g>
      </svg>

      <div className="workspace-art-controls">
        {canTogglePlant && (
          <button
            type="button"
            className="workspace-lamp-hint"
            style={{ background: palette.hintBg, borderColor: palette.hintBorder }}
            onClick={togglePlant}
            aria-pressed={plantBloomed}
          >
            <span className={`lamp-dot ${plantBloomed ? 'bloom' : 'off'}`} aria-hidden="true" />
            <span>{plantBloomed ? 'Plant Bloomed' : 'Click Plant to Bloom'}</span>
          </button>
        )}
        {canToggleLamp && (
          <button
            type="button"
            className="workspace-lamp-hint"
            style={{ background: palette.hintBg, borderColor: palette.hintBorder }}
            onClick={toggleLamp}
            aria-pressed={lampOn}
          >
            <span className={`lamp-dot ${lampOn ? 'on' : 'off'}`} aria-hidden="true" />
            <span>{lampOn ? 'Lamp On' : 'Lamp Off'}</span>
          </button>
        )}
      </div>
    </div>
  );
}
