import React from 'react';
import {
  AlertCircle as LAlertCircle,
  AlertTriangle as LAlertTriangle,
  Building2 as LBuilding2,
  CalendarDays as LCalendarDays,
  CalendarPlus as LCalendarPlus,
  Check as LCheck,
  FileText as LFileText,
  Info as LInfo,
  Save as LSave,
  Send as LSend,
  UserCheck as LUserCheck,
  UserPlus as LUserPlus,
  X as LX,
} from 'lucide-react';

function svgProps({
  size = 18,
  color = 'currentColor',
  strokeWidth = 1.75,
  fill = 'none',
  className = '',
  ...rest
}) {
  return {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill,
    stroke: color,
    strokeWidth,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': 'true',
    className: `ki-svg ${className}`.trim(),
    ...rest,
  };
}

function withKinetic(IconComp, variant = 'ki-pop') {
  return function KineticIcon({ size = 18, strokeWidth = 1.75, className = '', ...props }) {
    return (
      <IconComp
        size={size}
        strokeWidth={strokeWidth}
        aria-hidden="true"
        className={`ki-svg ${variant} ${className}`.trim()}
        {...props}
      />
    );
  };
}

export function Clock({ className = '', ...props }) {
  return (
    <svg {...svgProps({ ...props, className: `ki-clock ${className}` })}>
      <circle cx="12" cy="12" r="9" />
      <path className="ki-clock-hand" d="M12 7v5l3.2 2" />
    </svg>
  );
}

export function Plus({ className = '', ...props }) {
  return (
    <svg {...svgProps({ ...props, className: `ki-plus ${className}` })}>
      <line x1="12" y1="5" x2="12" y2="19" />
      <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  );
}

export function Trash2({ className = '', ...props }) {
  return (
    <svg {...svgProps({ ...props, className: `ki-trash ${className}` })}>
      <g className="ki-trash-lid">
        <path d="M4 7h16" />
        <path d="M9.5 7V4.5a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1V7" />
      </g>
      <path d="M6.5 7l1 12.2a1.8 1.8 0 0 0 1.8 1.8h5.4a1.8 1.8 0 0 0 1.8-1.8L17.5 7" />
      <line x1="10.2" y1="11" x2="10.2" y2="16.5" />
      <line x1="13.8" y1="11" x2="13.8" y2="16.5" />
    </svg>
  );
}

export function RefreshCw({ className = '', ...props }) {
  return (
    <svg {...svgProps({ ...props, className: `ki-spin-cw ${className}` })}>
      <path d="M20 5v5h-5" />
      <path d="M4 19v-5h5" />
      <path d="M5.6 9A7.5 7.5 0 0 1 18.8 7.5L20 10" />
      <path d="M18.4 15a7.5 7.5 0 0 1-13.2 1.5L4 14" />
    </svg>
  );
}

export function RotateCcw({ className = '', ...props }) {
  return (
    <svg {...svgProps({ ...props, className: `ki-spin-ccw ${className}` })}>
      <path d="M4 5v5h5" />
      <path d="M4.5 10a7.8 7.8 0 1 1 2 7.8" />
    </svg>
  );
}

export function Search({ className = '', ...props }) {
  return (
    <svg {...svgProps({ ...props, className: `ki-search ${className}` })}>
      <circle cx="10.8" cy="10.8" r="6.8" />
      <line x1="15.8" y1="15.8" x2="20.5" y2="20.5" />
    </svg>
  );
}

export function ShieldCheck({ className = '', ...props }) {
  return (
    <svg {...svgProps({ ...props, className: `ki-shield ${className}` })}>
      <path d="M12 3l7.5 3.2v5.3c0 4.8-3.2 8.4-7.5 9.8-4.3-1.4-7.5-5-7.5-9.8V6.2L12 3z" />
      <path className="ki-draw" pathLength="24" d="M9 12.2l2.1 2.1 4.2-4.4" />
    </svg>
  );
}

export function CheckCircle2({ className = '', ...props }) {
  return (
    <svg {...svgProps({ ...props, className: `ki-check-circle ${className}` })}>
      <circle cx="12" cy="12" r="9" />
      <path className="ki-draw" pathLength="24" d="M8.5 12.2l2.4 2.4 4.8-5" />
    </svg>
  );
}

export function LogOut({ className = '', ...props }) {
  return (
    <svg {...svgProps({ ...props, className: `ki-nudge-right ${className}` })}>
      <path d="M9.5 4.5H6a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h3.5" />
      <g className="ki-arrow-slide-right">
        <line x1="10" y1="12" x2="20" y2="12" />
        <polyline points="16 8 20 12 16 16" />
      </g>
    </svg>
  );
}

export function LogIn({ className = '', ...props }) {
  return (
    <svg {...svgProps({ ...props, className: `ki-nudge-right ${className}` })}>
      <path d="M16 4.5h2.5a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H16" />
      <g className="ki-arrow-slide-right">
        <line x1="3.5" y1="12" x2="12" y2="12" />
        <polyline points="8.5 8.5 12 12 8.5 15.5" />
      </g>
    </svg>
  );
}

export function ArrowRight({ className = '', ...props }) {
  return (
    <svg {...svgProps({ ...props, className: `ki-arrow-r ${className}` })}>
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="13 6 19 12 13 18" />
    </svg>
  );
}

export function ArrowLeft({ className = '', ...props }) {
  return (
    <svg {...svgProps({ ...props, className: `ki-arrow-l ${className}` })}>
      <line x1="19" y1="12" x2="5" y2="12" />
      <polyline points="11 6 5 12 11 18" />
    </svg>
  );
}

export function User({ className = '', ...props }) {
  return (
    <svg {...svgProps({ ...props, className: `ki-pop ${className}` })}>
      <circle cx="12" cy="8.2" r="3.6" />
      <path d="M5 19.5a7 7 0 0 1 14 0" />
    </svg>
  );
}

export function Calendar({ className = '', ...props }) {
  return (
    <svg {...svgProps({ ...props, className: `ki-pop ${className}` })}>
      <rect x="3.5" y="5" width="17" height="15.5" rx="3" />
      <line x1="8" y1="3" x2="8" y2="6.5" />
      <line x1="16" y1="3" x2="16" y2="6.5" />
      <line x1="3.5" y1="10" x2="20.5" y2="10" />
    </svg>
  );
}

export function Users({ className = '', ...props }) {
  return (
    <svg {...svgProps({ ...props, className: `ki-users ${className}` })}>
      <circle cx="9.2" cy="8.2" r="3.4" />
      <path d="M3.5 19.5a5.7 5.7 0 0 1 11.4 0" />
      <g className="ki-users-peer">
        <circle cx="16.8" cy="9.2" r="2.5" />
        <path d="M16.5 14.3a4.5 4.5 0 0 1 4 5.2" />
      </g>
    </svg>
  );
}

export function CalendarClock({ className = '', ...props }) {
  return (
    <svg {...svgProps({ ...props, className: `ki-clock ${className}` })}>
      <path d="M21 7.5V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.5" />
      <line x1="16" y1="2" x2="16" y2="5.5" />
      <line x1="8" y1="2" x2="8" y2="5.5" />
      <line x1="3" y1="9.5" x2="12" y2="9.5" />
      <circle cx="16.5" cy="16.5" r="5" />
      <path className="ki-clock-hand" d="M16.5 14v2.5l1.6 1" />
    </svg>
  );
}

export function CalendarCheck({ className = '', ...props }) {
  return (
    <svg {...svgProps({ ...props, className: `ki-check-circle ${className}` })}>
      <rect x="3.5" y="4.5" width="17" height="16" rx="3" />
      <line x1="8" y1="2.5" x2="8" y2="6" />
      <line x1="16" y1="2.5" x2="16" y2="6" />
      <line x1="3.5" y1="9.5" x2="20.5" y2="9.5" />
      <path className="ki-draw" pathLength="24" d="M9 15l2 2 4-4" />
    </svg>
  );
}

export function GraduationCap({ className = '', ...props }) {
  return (
    <svg {...svgProps({ ...props, className: `ki-cap ${className}` })}>
      <polygon className="ki-cap-top" points="12 4.5 3 9 12 13.5 21 9 12 4.5" />
      <path d="M6.5 11.2v4.3c0 1.7 2.5 3 5.5 3s5.5-1.3 5.5-3v-4.3" />
      <line className="ki-cap-tassel" x1="20" y1="9.5" x2="20" y2="16" />
    </svg>
  );
}

export function Megaphone({ className = '', ...props }) {
  return (
    <svg {...svgProps({ ...props, className: `ki-megaphone ${className}` })}>
      <path d="M4.5 10.5v3a1.5 1.5 0 0 0 1.5 1.5h2.2l6.2 3.6c.7.4 1.6-.1 1.6-.9V6.3c0-.8-.9-1.3-1.6-.9L8.2 9H6a1.5 1.5 0 0 0-1.5 1.5z" />
      <path className="ki-wave" d="M19 9.2a3.8 3.8 0 0 1 0 5.6" />
    </svg>
  );
}

export function Pencil({ className = '', ...props }) {
  return (
    <svg {...svgProps({ ...props, className: `ki-pencil ${className}` })}>
      <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7.5 18.5 3.5 20l1.5-4L16.5 3.5z" />
      <line x1="14" y1="6" x2="17.5" y2="9.5" />
    </svg>
  );
}

export const AlertCircle = withKinetic(LAlertCircle, 'ki-pop');
export const AlertTriangle = withKinetic(LAlertTriangle, 'ki-pop');
export const Building2 = withKinetic(LBuilding2, 'ki-pop');
export const CalendarDays = withKinetic(LCalendarDays, 'ki-pop');
export const CalendarPlus = withKinetic(LCalendarPlus, 'ki-pop');
export const Check = withKinetic(LCheck, 'ki-pop');
export const FileText = withKinetic(LFileText, 'ki-pop');
export const Info = withKinetic(LInfo, 'ki-pop');
export const Save = withKinetic(LSave, 'ki-pop');
export const Send = withKinetic(LSend, 'ki-send');
export const UserCheck = withKinetic(LUserCheck, 'ki-pop');
export const UserPlus = withKinetic(LUserPlus, 'ki-pop');
export const X = withKinetic(LX, 'ki-pop');

