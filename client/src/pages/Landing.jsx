import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  CalendarClock,
  CheckCircle2,
  GraduationCap,
  ShieldCheck,
  Users,
} from '../components/ui/AnimatedIcons';
import { useAuth, getRoleHome } from '../context/AuthContext';
import StaffSafLogo from '../components/ui/StaffSafLogo';
import { WorkspaceDeskArt } from '../components/ui/WorkspaceArt';

const CAPABILITIES = [
  {
    id: 'employees',
    icon: Users,
    title: 'Employee Management',
    description:
      'Centralized directory with department mapping, compensation records, and self-service profile updates.',
    meta: 'Directory & Records',
  },
  {
    id: 'attendance',
    icon: CalendarClock,
    title: 'Attendance & Leave',
    description:
      'Live daily check-in and check-out tracking paired with structured leave requests and status auditing.',
    meta: 'Time & Absence',
  },
  {
    id: 'hr-mgr',
    icon: ShieldCheck,
    title: 'HR & Manager Tools',
    description:
      'Role-scoped approval queues, organization-wide attendance summaries, and targeted announcements.',
    meta: 'Governance & Approvals',
  },
  {
    id: 'training',
    icon: GraduationCap,
    title: 'Training & Growth',
    description:
      'Structured learning programs with trainer assignments, schedules, and employee enrollment tracking.',
    meta: 'Learning & Development',
  },
];

const ROLE_PREVIEWS = {
  Employee: {
    label: 'Employee Portal',
    route: '/employee',
    headline: 'Self-service clarity for daily work.',
    summary:
      'Check in with a single click, track weekly attendance hours, submit leave requests, and stay aligned with company announcements and assigned trainings.',
    highlights: [
      'Live Check-In / Check-Out with UTC-normalized daily records',
      'Leave application workflow with real-time Pending, Approved, and Rejected tracking',
      'Assigned training schedule and targeted company announcements feed',
      'Direct personal profile editing synced with HR directory records',
    ],
    metrics: [
      { label: 'Daily Status', value: 'Present' },
      { label: 'Weekly Hours', value: '38.5h' },
      { label: 'Pending Leaves', value: '1' },
    ],
  },
  HR: {
    label: 'HR Command',
    route: '/hr',
    headline: 'Organization-wide oversight and compliance.',
    summary:
      'Manage the complete employee lifecycle, review all leave applications in a high-contrast split inspector, publish announcements, and audit daily attendance.',
    highlights: [
      'Full Employee CRUD with salary, department, and join-date management',
      'Split-panel leave inspector with one-click Approve / Reject decisions',
      'Audience-targeted announcements (All, Employees, or Managers)',
      'Organization attendance distribution chart and filterable daily logs',
    ],
    metrics: [
      { label: 'Headcount', value: '7 Active' },
      { label: 'Present Today', value: '85.7%' },
      { label: 'Open Requests', value: '2' },
    ],
  },
  Manager: {
    label: 'Manager Workspace',
    route: '/manager',
    headline: 'Focused team approvals and skill development.',
    summary:
      'Keep team velocity high by resolving leave requests with clear approver attribution and orchestrating training programs across departments.',
    highlights: [
      'Team leave queue with HR/Manager approver role attribution',
      'Create, update, and assign training sessions to specific team members',
      'Track upcoming training dates and trainer allocations',
      'Scoped access to manager-targeted announcements and team metrics',
    ],
    metrics: [
      { label: 'Team Members', value: '7' },
      { label: 'Active Trainings', value: '3' },
      { label: 'Approved Leaves', value: '4' },
    ],
  },
};

const ROLE_BG_THEMES = {
  Employee: {
    gradient:
      'radial-gradient(ellipse at center, rgba(92, 122, 170, 0.24) 0%, rgba(108, 127, 173, 0.14) 68%, rgba(92, 122, 170, 0.04) 100%)',
    ring: 'rgba(108, 127, 173, 0.5)',
    cardBg: 'linear-gradient(155deg, #2B2F40 0%, #5C7AAA 52%, #6C7FAD 100%)',
    cardBorder: 'rgba(212, 221, 233, 0.3)',
    cardShadow: '0 20px 44px rgba(43, 47, 64, 0.24)',
    cardMuted: '#D4DDE9',
    pillBg: 'rgba(255, 255, 255, 0.12)',
    pillText: '#F4F7FA',
    accent: '#5C7AAA',
    secondary: '#6C7FAD',
  },
  HR: {
    gradient:
      'radial-gradient(ellipse at center, rgba(72, 118, 40, 0.22) 0%, rgba(71, 159, 119, 0.14) 68%, rgba(72, 118, 40, 0.04) 100%)',
    ring: 'rgba(71, 159, 119, 0.48)',
    cardBg: 'linear-gradient(155deg, #0D211A 0%, #487628 52%, #479F77 100%)',
    cardBorder: 'rgba(188, 222, 202, 0.28)',
    cardShadow: '0 20px 44px rgba(13, 33, 26, 0.24)',
    cardMuted: '#DCEFE3',
    pillBg: 'rgba(255, 255, 255, 0.12)',
    pillText: '#F1F8F4',
    accent: '#487628',
    secondary: '#479F77',
  },
  Manager: {
    gradient:
      'radial-gradient(ellipse at center, rgba(231, 218, 189, 0.55) 0%, rgba(201, 188, 173, 0.32) 68%, rgba(231, 218, 189, 0.08) 100%)',
    ring: 'rgba(201, 188, 173, 0.58)',
    cardBg: 'linear-gradient(155deg, #2B221F 0%, #7A6054 52%, #A0846F 100%)',
    cardBorder: 'rgba(201, 188, 173, 0.36)',
    cardShadow: '0 20px 44px rgba(43, 34, 31, 0.24)',
    cardMuted: '#E7DABD',
    pillBg: 'rgba(201, 188, 173, 0.22)',
    pillText: '#F8F6F4',
    accent: '#8A6B3E',
    secondary: '#C9BCAD',
  },
};

export default function Landing() {
  const { user } = useAuth();
  const [activeRole, setActiveRole] = useState('Employee');
  const [ripple, setRipple] = useState(null);
  const employeeTabRef = useRef(null);

  useEffect(() => {
    const el = employeeTabRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setRipple({
      role: 'Employee',
      x: Math.round(rect.left + rect.width / 2),
      y: Math.round(rect.top + rect.height / 2),
      key: Date.now(),
    });
  }, []);

  const preview = ROLE_PREVIEWS[activeRole];
  const activeCardTheme = ROLE_BG_THEMES[activeRole] || ROLE_BG_THEMES.Employee;
  const roleTheme = ripple ? ROLE_BG_THEMES[ripple.role] : null;

  const handleRoleSelect = (roleKey, event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    setActiveRole(roleKey);
    setRipple({
      role: roleKey,
      x: Math.round(rect.left + rect.width / 2),
      y: Math.round(rect.top + rect.height / 2),
      key: Date.now(),
    });
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--bg-canvas)', color: 'var(--text-primary)', position: 'relative' }}>
      {ripple && roleTheme && (
        <div
          key={ripple.key}
          className="role-bg-stage"
          style={{
            '--ripple-x': `${ripple.x}px`,
            '--ripple-y': `${ripple.y}px`,
            '--ripple-gradient': roleTheme.gradient,
            '--ripple-ring': roleTheme.ring,
          }}
          aria-hidden="true"
        >
          <div className="role-bg-circle" />
          <div className="role-bg-ring" />
        </div>
      )}

      <header className="top-nav-wrap" style={{ position: 'sticky', zIndex: 40 }}>
        <nav className="top-nav top-nav-compact" aria-label="Primary navigation">
          <Link to="/" className="nav-brand">
            <StaffSafLogo size={28} />
            <span>StaffSaf</span>
          </Link>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            {user ? (
              <Link
                to={getRoleHome(user.role)}
                className="btn btn-primary btn-sm"
                style={{ borderRadius: 'var(--radius-pill)' }}
              >
                <span>Open {user.role} Portal</span>
                <ArrowRight size={14} />
              </Link>
            ) : (
              <>
                <Link
                  to="/login"
                  className="btn btn-sm btn-nav-fill"
                >
                  Sign in
                </Link>
                <Link
                  to="/register"
                  className="btn btn-sm btn-nav-primary-fill"
                >
                  <span>Get started</span>
                  <ArrowRight size={14} />
                </Link>
              </>
            )}
          </div>
        </nav>
      </header>

      <main className="page-container" style={{ paddingTop: 48, paddingBottom: 72, position: 'relative', zIndex: 1 }}>
        <section
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: 32,
            alignItems: 'center',
            paddingBottom: 56,
            borderBottom: '1px solid var(--border-subtle)',
          }}
        >
          <div style={{ maxWidth: 640 }}>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                padding: '5px 12px',
                borderRadius: 'var(--radius-pill)',
                backgroundColor: 'var(--bg-surface)',
                border: '1px solid var(--border-subtle)',
                fontSize: 12,
                fontWeight: 600,
                color: 'var(--text-secondary)',
                marginBottom: 20,
              }}
            >
              <Building2 size={14} style={{ color: 'var(--accent-primary)' }} />
              <span>Modern Workforce Operations</span>
            </div>

            <h1
              style={{
                fontSize: 'clamp(32px, 4.4vw, 48px)',
                lineHeight: 1.08,
                fontWeight: 700,
                letterSpacing: '-0.03em',
                marginBottom: 18,
              }}
            >
              Structured HR operations, built for clarity.
            </h1>

            <p
              style={{
                fontSize: 16,
                lineHeight: 1.6,
                color: 'var(--text-secondary)',
                marginBottom: 28,
                maxWidth: 540,
              }}
            >
              StaffSaf unifies employee records, daily attendance, leave approvals, announcements,
              and training programs into one role-based workspace—without clutter.
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              <Link to={user ? getRoleHome(user.role) : '/login'} className="btn btn-lg btn-fill-primary">
                <span>{user ? 'Go to Dashboard' : 'Sign in to Workspace'}</span>
                <ArrowRight size={16} />
              </Link>
              {!user && (
                <Link to="/register" className="btn btn-lg btn-fill-secondary">
                  Create Account
                </Link>
              )}
            </div>
          </div>

          <div
            className="card"
            style={{
              background: activeCardTheme.cardBg,
              color: '#F8FAFC',
              border: `1px solid ${activeCardTheme.cardBorder}`,
              boxShadow: activeCardTheme.cardShadow,
              padding: 28,
              borderRadius: 'var(--radius-xl)',
              transition: 'background 320ms ease, border-color 320ms ease, box-shadow 320ms ease',
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                paddingBottom: 16,
                marginBottom: 20,
                borderBottom: `1px solid ${activeCardTheme.cardBorder}`,
              }}
            >
              <div>
                <div style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.08em', color: activeCardTheme.cardMuted }}>
                  System Architecture
                </div>
                <div style={{ fontSize: 16, fontWeight: 600, marginTop: 4, color: '#FFFFFF' }}>
                  Three-Role RBAC Workspace
                </div>
              </div>
              <span
                className="tabular-nums"
                style={{
                  fontSize: 12,
                  fontWeight: 600,
                  padding: '4px 10px',
                  borderRadius: 'var(--radius-pill)',
                  backgroundColor: activeCardTheme.pillBg,
                  color: activeCardTheme.pillText,
                  border: `1px solid ${activeCardTheme.cardBorder}`,
                }}
              >
                v2.0
              </span>
            </div>

            <div style={{ marginBottom: 18 }}>
              <WorkspaceDeskArt activeRole={activeRole} />
            </div>

            <div style={{ fontSize: 13, color: activeCardTheme.cardMuted, lineHeight: 1.55 }}>
              Instant demo access available on the sign-in screen for <strong style={{ color: '#FFFFFF' }}>HR</strong>,{' '}
              <strong style={{ color: '#FFFFFF' }}>Manager</strong>, and{' '}
              <strong style={{ color: '#FFFFFF' }}>Employee</strong> accounts.
            </div>
          </div>
        </section>

        <section style={{ paddingTop: 48, paddingBottom: 16 }}>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              gap: 16,
              marginBottom: 20,
            }}
          >
            <div>
              <h2 style={{ fontSize: 22, fontWeight: 700 }}>Role-Based Workspaces</h2>
              <p style={{ fontSize: 14, color: 'var(--text-secondary)', marginTop: 4 }}>
                Inspect how each role experiences StaffSaf.
              </p>
            </div>

            <div className="sub-tabs" role="tablist" aria-label="Role preview tabs">
              {Object.keys(ROLE_PREVIEWS).map((roleKey) => (
                <button
                  key={roleKey}
                  ref={roleKey === 'Employee' ? employeeTabRef : undefined}
                  type="button"
                  role="tab"
                  aria-selected={activeRole === roleKey}
                  className={`sub-tab ${activeRole === roleKey ? 'active' : ''}`}
                  onClick={(e) => handleRoleSelect(roleKey, e)}
                >
                  {roleKey}
                </button>
              ))}
            </div>
          </div>

          <div
            className="card"
            style={{
              padding: 28,
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: 28,
              alignItems: 'start',
            }}
          >
            <div>
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  color: activeCardTheme.accent,
                  marginBottom: 8,
                  transition: 'color 260ms ease',
                }}
              >
                {preview.label}
              </div>
              <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 10 }}>{preview.headline}</h3>
              <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 20 }}>
                {preview.summary}
              </p>

              <Link
                to={`/login?demo=${activeRole}`}
                className="btn btn-sm btn-fill-primary"
                style={{
                  backgroundColor: activeCardTheme.accent,
                  borderColor: activeCardTheme.accent,
                  color: '#FFFFFF',
                  transition: 'background-color 260ms ease, border-color 260ms ease, transform 140ms ease',
                }}
              >
                <span>Try {activeRole} Demo</span>
                <ArrowRight size={14} />
              </Link>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
                {preview.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    style={{
                      padding: '12px 14px',
                      borderRadius: 'var(--radius-md)',
                      backgroundColor: 'var(--bg-surface-alt)',
                      border: '1px solid var(--border-subtle)',
                    }}
                  >
                    <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{metric.label}</div>
                    <div className="tabular-nums" style={{ fontSize: 16, fontWeight: 700, marginTop: 4 }}>
                      {metric.value}
                    </div>
                  </div>
                ))}
              </div>

              <ul
                style={{
                  listStyle: 'none',
                  margin: 0,
                  padding: 0,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 10,
                }}
              >
                {preview.highlights.map((item) => (
                  <li
                    key={item}
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: 10,
                      fontSize: 13.5,
                      color: 'var(--text-secondary)',
                    }}
                  >
                    <CheckCircle2
                      size={16}
                      style={{ color: activeCardTheme.accent, flexShrink: 0, marginTop: 2, transition: 'color 260ms ease' }}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section style={{ paddingTop: 40, paddingBottom: 48 }}>
          <div style={{ marginBottom: 24 }}>
            <h2 style={{ fontSize: 22, fontWeight: 700 }}>Core Capabilities</h2>
            <p style={{ fontSize: 14, color: 'var(--text-secondary)', marginTop: 4 }}>
              Purpose-built modules designed around real workforce workflows.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
              gap: 16,
            }}
          >
            {CAPABILITIES.map((cap) => {
              const Icon = cap.icon;
              return (
                <article
                  key={cap.id}
                  className="card"
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: 16,
                    padding: 22,
                  }}
                >
                  <div>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        marginBottom: 16,
                      }}
                    >
                      <div
                        style={{
                          color: activeCardTheme.accent,
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          transition: 'color 260ms ease',
                        }}
                      >
                        <Icon size={22} strokeWidth={1.75} />
                      </div>
                      <span style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-muted)', letterSpacing: '0.03em' }}>
                        {cap.meta}
                      </span>
                    </div>

                    <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 8 }}>{cap.title}</h3>
                    <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      {cap.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}
