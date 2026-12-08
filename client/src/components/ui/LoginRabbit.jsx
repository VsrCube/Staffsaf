import { useEffect, useRef, useState } from 'react';

const ROLE_RABBIT_BG = {
  employee: '#C7D4E6',
  manager: '#E7DABD',
  hr: '#C5E4D0',
};

export default function LoginRabbit({
  mode = 'idle',
  lookProgress = 0,
  completed = false,
  sad = false,
  waving = false,
  role,
}) {
  const svgRef = useRef(null);
  const [cursorOffset, setCursorOffset] = useState({ x: 0, y: 0 });
  const circleBg = ROLE_RABBIT_BG[role] || '#A9DDF9';

  const isAwe = mode === 'awe' && !sad && !waving;
  const isShy = mode === 'shy' && !sad && !waving;
  const showThumbsUp = completed && !isShy && !sad && !waving;
  const showSad = sad && !waving;
  const showWave = waving;

  useEffect(() => {
    if (mode !== 'idle') {
      setCursorOffset({ x: 0, y: 0 });
      return undefined;
    }

    const handlePointerMove = (e) => {
      const el = svgRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const nx = Math.max(-1, Math.min(1, (e.clientX - cx) / 260));
      const ny = Math.max(-1, Math.min(1, (e.clientY - cy) / 220));
      setCursorOffset({ x: nx, y: ny });
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, [mode]);

  // Compute head & eye tracking
  const clamped = Math.max(0, Math.min(1, lookProgress));
  const typingX = isAwe ? (clamped - 0.35) * 14 : 0;

  const headX = isAwe ? typingX * 0.45 : isShy ? 0 : cursorOffset.x * 6;
  const headY = isAwe ? 4 : isShy ? 0 : cursorOffset.y * 4;
  const headRotate = isAwe ? (clamped - 0.35) * 7 : isShy ? 0 : cursorOffset.x * 6;

  const eyeX = isAwe ? typingX * 0.45 : isShy ? 0 : cursorOffset.x * 5;
  const eyeY = isAwe ? 5.5 : isShy ? 0 : cursorOffset.y * 3.5;

  return (
    <div className="rabbit-avatar-wrap" aria-hidden="true">
      <svg
        ref={svgRef}
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="rabbit-avatar-svg"
      >
        <defs>
          <clipPath id="rabbit_circle_clip">
            <circle cx="100" cy="100" r="95" />
          </clipPath>
        </defs>

        {/* Circular role-tinted backdrop */}
        <circle cx="100" cy="100" r="95" fill={circleBg} className="rabbit-transition" />

        <g clipPath="url(#rabbit_circle_clip)">
          {/* Rabbit Shoulders / Body */}
          <path
            d="M20 205C22 152 54 132 100 132C146 132 178 152 180 205H20Z"
            fill="#FFFFFF"
            stroke="#3A5E77"
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <ellipse cx="100" cy="186" rx="44" ry="30" fill="#DDF3FA" />

          {/* Head + Ears group (tracks email typing or cursor when idle) */}
          <g
            className="rabbit-head-track"
            style={{
              transformOrigin: '100px 128px',
              transform: `translate(${headX}px, ${headY}px) rotate(${headRotate}deg)`,
            }}
          >
            {/* Left Ear */}
            <g
              className="rabbit-ear"
              style={{
                transformOrigin: '78px 68px',
                transform: isAwe
                  ? 'rotate(-5deg)'
                  : isShy
                    ? 'rotate(-12deg)'
                    : 'rotate(-7deg)',
              }}
            >
              <ellipse cx="74" cy="40" rx="14" ry="34" fill="#FFFFFF" stroke="#3A5E77" strokeWidth="3.2" />
              <ellipse cx="74" cy="42" rx="7.5" ry="22" fill="#F9B4CE" />
            </g>

            {/* Right Ear */}
            <g
              className="rabbit-ear"
              style={{
                transformOrigin: '122px 68px',
                transform: isAwe
                  ? 'rotate(5deg)'
                  : isShy
                    ? 'rotate(12deg)'
                    : 'rotate(7deg)',
              }}
            >
              <ellipse cx="126" cy="40" rx="14" ry="34" fill="#FFFFFF" stroke="#3A5E77" strokeWidth="3.2" />
              <ellipse cx="126" cy="42" rx="7.5" ry="22" fill="#F9B4CE" />
            </g>

            {/* Head */}
            <ellipse
              cx="100"
              cy="104"
              rx="48"
              ry="42"
              fill="#FFFFFF"
              stroke="#3A5E77"
              strokeWidth="3.2"
            />
            <ellipse cx="100" cy="112" rx="34" ry="26" fill="#E6F6FC" />

            {/* Fluffy forehead tuft */}
            <path
              d="M90 64L96 55L101 62L108 55L112 65"
              fill="#FFFFFF"
              stroke="#3A5E77"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Facial features */}
            <g
              className="rabbit-face-track"
              style={{
                transform: `translate(${eyeX}px, ${eyeY}px)`,
              }}
            >
              {/* Rosy Cheeks */}
              <ellipse cx="70" cy="114" rx="7.5" ry="4.5" fill="#F9A8D4" opacity={showThumbsUp ? 0.85 : 0.65} />
              <ellipse cx="130" cy="114" rx="7.5" ry="4.5" fill="#F9A8D4" opacity={showThumbsUp ? 0.85 : 0.65} />

              {/* Eyes: >< tightly shut when shy, deadpan half-lid when skeptical, open otherwise */}
              {isShy ? (
                <g stroke="#3A5E77" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="73 94 84 99 73 104" />
                  <polyline points="127 94 116 99 127 104" />
                </g>
              ) : showSad ? (
                <g>
                  <circle cx="80" cy="100" r="4.4" fill="#3A5E77" />
                  <circle cx="120" cy="100" r="4.4" fill="#3A5E77" />
                  <rect x="74" y="94" width="12" height="5" fill="#E6F6FC" />
                  <rect x="114" y="94" width="12" height="5" fill="#E6F6FC" />
                  <line x1="74" y1="99" x2="86" y2="99" stroke="#3A5E77" strokeWidth="2.4" strokeLinecap="round" />
                  <line x1="114" y1="99" x2="126" y2="99" stroke="#3A5E77" strokeWidth="2.4" strokeLinecap="round" />
                </g>
              ) : (
                <g>
                  <circle cx="80" cy="99" r={isAwe ? 5.6 : 4.8} fill="#3A5E77" className="rabbit-transition" />
                  <circle cx="120" cy="99" r={isAwe ? 5.6 : 4.8} fill="#3A5E77" className="rabbit-transition" />
                  <circle cx="78.5" cy="97.2" r="1.7" fill="#FFFFFF" />
                  <circle cx="118.5" cy="97.2" r="1.7" fill="#FFFFFF" />
                </g>
              )}

              {/* Eyebrows: one raised "really bro 😐" vs normal */}
              <path
                d={showSad ? 'M73 83C77 79 83 79 87 83' : 'M73 89C77 86 83 86 86 89'}
                stroke="#3A5E77"
                strokeWidth="2.4"
                strokeLinecap="round"
                style={{
                  transform: isAwe ? 'translateY(-3px)' : 'translateY(0px)',
                  transition: 'transform 200ms ease',
                }}
              />
              <path
                d={showSad ? 'M114 91H127' : 'M114 89C117 86 123 86 127 89'}
                stroke="#3A5E77"
                strokeWidth="2.4"
                strokeLinecap="round"
                style={{
                  transform: isAwe ? 'translateY(-3px)' : 'translateY(0px)',
                  transition: 'transform 200ms ease',
                }}
              />

              {/* Nose */}
              <ellipse cx="100" cy="108" rx="4.8" ry="3.4" fill="#3A5E77" />

              {/* Mouth: straight deadpan 😐 when incomplete, open awe, or normal smile */}
              {showSad ? (
                <line
                  x1="91"
                  y1="119"
                  x2="109"
                  y2="119"
                  stroke="#3A5E77"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                />
              ) : isAwe ? (
                <g>
                  <path
                    d="M89 116C89 127 111 127 111 116Z"
                    fill="#3A5E77"
                    stroke="#3A5E77"
                    strokeWidth="2"
                    strokeLinejoin="round"
                  />
                  <ellipse cx="100" cy="123" rx="5.5" ry="3" fill="#EC6A88" />
                  <rect x="96.5" y="116" width="3.2" height="3.2" rx="0.6" fill="#FFFFFF" />
                  <rect x="100.3" y="116" width="3.2" height="3.2" rx="0.6" fill="#FFFFFF" />
                </g>
              ) : (
                <path
                  d="M92 117C95 121 98 121 100 118C102 121 105 121 108 117"
                  stroke="#3A5E77"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              )}
            </g>
          </g>

          {/* Left Paw (covers left eye when shy) */}
          <g
            className="rabbit-paw"
            style={{
              transformBox: 'fill-box',
              transformOrigin: 'center',
              transitionDelay: isShy ? '120ms' : '0ms',
              transform: isShy ? 'translate(16px, -97px) rotate(12deg)' : 'translate(0px, 0px)',
            }}
          >
            <ellipse cx="64" cy="196" rx="22" ry="26" fill="#FFFFFF" stroke="#3A5E77" strokeWidth="3.2" />
            <path d="M56 184V190M64 182V189M72 184V190" stroke="#3A5E77" strokeWidth="2.2" strokeLinecap="round" />
          </g>

          {/* Right Paw (covers right eye when shy, hidden when thumbs up or waving) */}
          <g
            className="rabbit-paw"
            style={{
              transformBox: 'fill-box',
              transformOrigin: 'center',
              transitionDelay: isShy ? '120ms' : '0ms',
              opacity: showThumbsUp || showWave ? 0 : 1,
              transform: isShy ? 'translate(-16px, -97px) rotate(-12deg)' : 'translate(0px, 0px)',
            }}
          >
            <ellipse cx="136" cy="196" rx="22" ry="26" fill="#FFFFFF" stroke="#3A5E77" strokeWidth="3.2" />
            <path d="M128 184V190M136 182V189M144 184V190" stroke="#3A5E77" strokeWidth="2.2" strokeLinecap="round" />
          </g>

          {/* Waving Paw (waves goodbye when hovering Back to StaffSaf!) */}
          <g
            className={`rabbit-paw ${showWave ? 'is-waving' : ''}`}
            style={{
              transformBox: 'fill-box',
              transformOrigin: 'bottom center',
              opacity: showWave ? 1 : 0,
              transform: showWave ? 'translate(0px, 0px)' : 'translate(0px, 34px)',
            }}
          >
            <ellipse cx="158" cy="144" rx="16" ry="22" fill="#FFFFFF" stroke="#3A5E77" strokeWidth="3" />
            <path d="M151 132V138M158 130V137M165 132V138" stroke="#3A5E77" strokeWidth="2.2" strokeLinecap="round" />
          </g>

          {/* Thumbs Up Hand (pops up when both email & password are filled!) */}
          <g
            className="rabbit-paw"
            style={{
              transformBox: 'fill-box',
              transformOrigin: 'bottom center',
              opacity: showThumbsUp ? 1 : 0,
              transform: showThumbsUp ? 'translate(0px, 0px) scale(1)' : 'translate(0px, 34px) scale(0.8)',
            }}
          >
            {/* Thumb pointing up */}
            <rect x="148" y="130" width="12" height="24" rx="6" fill="#FFFFFF" stroke="#3A5E77" strokeWidth="3" />
            {/* Fist / fingers */}
            <rect x="140" y="146" width="28" height="26" rx="10" fill="#FFFFFF" stroke="#3A5E77" strokeWidth="3" />
            <line x1="158" y1="154" x2="167" y2="154" stroke="#3A5E77" strokeWidth="2.2" strokeLinecap="round" />
            <line x1="158" y1="160" x2="167" y2="160" stroke="#3A5E77" strokeWidth="2.2" strokeLinecap="round" />
            <line x1="158" y1="166" x2="166" y2="166" stroke="#3A5E77" strokeWidth="2.2" strokeLinecap="round" />
            {/* Little celebration sparkle */}
            <path
              d="M174 124L176 129L181 131L176 133L174 138L172 133L167 131L172 129Z"
              fill="#FBBF24"
              stroke="#3A5E77"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
          </g>
        </g>

        {/* Outer circular border ring */}
        <circle cx="100" cy="100" r="95" stroke="#3A5E77" strokeWidth="3.5" />
      </svg>
    </div>
  );
}
