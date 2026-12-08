import { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { AlertCircle, ArrowLeft, ArrowRight } from '../components/ui/AnimatedIcons';
import { useAuth, getRoleHome } from '../context/AuthContext';
import { useToast } from '../components/ui/Toast';
import StaffSafLogo from '../components/ui/StaffSafLogo';
import LoginRabbit from '../components/ui/LoginRabbit';

const DEMO_ACCOUNTS = [
  { role: 'HR', email: 'hr@staffsaf.io', password: 'Demo@1234' },
  { role: 'Manager', email: 'manager@staffsaf.io', password: 'Demo@1234' },
  { role: 'Employee', email: 'employee@staffsaf.io', password: 'Demo@1234' },
];

export default function Login() {
  const { user, login } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const demoParam = searchParams.get('demo');

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [focusedField, setFocusedField] = useState('idle');
  const [signInHovered, setSignInHovered] = useState(false);
  const [backHovered, setBackHovered] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const rabbitMode =
    focusedField === 'password'
      ? 'shy'
      : focusedField === 'email'
        ? 'awe'
        : 'idle';
  const lookProgress = Math.min(1, email.length / 22);
  const isFormFilled = Boolean(email.trim() && password.length > 0);

  const lowerEmail = email.trim().toLowerCase();
  const detectedRole = lowerEmail.includes('hr')
    ? 'hr'
    : lowerEmail.includes('manager')
      ? 'manager'
      : lowerEmail.includes('employee')
        ? 'employee'
        : undefined;

  useEffect(() => {
    const matchedDemo = demoParam
      ? DEMO_ACCOUNTS.find((a) => a.role.toLowerCase() === demoParam.toLowerCase())
      : null;

    if (matchedDemo) {
      if (user?.role === matchedDemo.role) {
        navigate(getRoleHome(matchedDemo.role), { replace: true });
        return;
      }
      setEmail(matchedDemo.email);
      setPassword(matchedDemo.password);
      setSubmitting(true);
      login(matchedDemo.email, matchedDemo.password)
        .then((data) => {
          const role = data?.user?.role || matchedDemo.role;
          toast.success('Demo Workspace Ready', `Signed in as ${matchedDemo.role}`);
          navigate(getRoleHome(role), { replace: true });
        })
        .catch((err) => {
          setError(err.message || 'Unable to launch demo account.');
          setSubmitting(false);
        });
      return;
    }

    if (user?.role) {
      navigate(getRoleHome(user.role), { replace: true });
    }
  }, [demoParam, user, login, navigate, toast]);

  function handleDemoFill(account) {
    setEmail(account.email);
    setPassword(account.password);
    setError('');
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !password) {
      setError('Please enter both your email address and password.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    setSubmitting(true);
    try {
      const data = await login(trimmedEmail, password);
      const role = data?.user?.role || 'Employee';
      toast.success('Signed in', `Welcome back, ${data?.user?.name || trimmedEmail}`);
      navigate(getRoleHome(role), { replace: true });
    } catch (err) {
      setError(err.message || 'Invalid email or password.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div
      data-role={detectedRole}
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: 'var(--bg-canvas)',
        backgroundImage: 'var(--bg-canvas-gradient, none)',
        padding: '20px 24px 40px',
        transition: 'background-color 260ms ease',
      }}
    >
      <header
        style={{
          maxWidth: 1120,
          width: '100%',
          margin: '0 auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingBottom: 24,
        }}
      >
        <Link
          to="/"
          onMouseEnter={() => setBackHovered(true)}
          onMouseLeave={() => setBackHovered(false)}
          onFocus={() => setBackHovered(true)}
          onBlur={() => setBackHovered(false)}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            fontSize: 13.5,
            fontWeight: 600,
            color: 'var(--text-secondary)',
          }}
        >
          <ArrowLeft size={15} />
          <span>Back to StaffSaf</span>
        </Link>
      </header>

      <main
        style={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div
          className="card"
          style={{
            width: '100%',
            maxWidth: 440,
            padding: 32,
            borderRadius: 'var(--radius-xl)',
            boxShadow: 'var(--shadow-md)',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', marginBottom: 22 }}>
            <LoginRabbit
              mode={rabbitMode}
              lookProgress={lookProgress}
              completed={signInHovered && isFormFilled}
              sad={signInHovered && !isFormFilled}
              waving={backHovered}
              role={detectedRole}
            />
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 14, marginBottom: 6 }}>
              <StaffSafLogo size={24} />
              <span style={{ fontWeight: 700, fontSize: 15, fontFamily: 'var(--font-display)' }}>
                StaffSaf
              </span>
            </div>
            <h1 style={{ fontSize: 21, fontWeight: 700 }}>Sign in to your workspace</h1>
            <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', marginTop: 4 }}>
              Enter your credentials or use a demo account below.
            </p>
          </div>

          {error && (
            <div className="alert-banner error" role="alert" style={{ marginBottom: 18 }}>
              <AlertCircle size={16} style={{ flexShrink: 0, marginTop: 1 }} />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div className="form-group">
              <label className="form-label" htmlFor="login-email">
                Work Email
              </label>
              <input
                id="login-email"
                type="email"
                className="form-input"
                placeholder="name@staffsaf.io"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onFocus={() => setFocusedField('email')}
                onBlur={() => setFocusedField((prev) => (prev === 'email' ? 'idle' : prev))}
                autoComplete="email"
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="login-password">
                Password
              </label>
              <input
                id="login-password"
                type="password"
                className="form-input"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onFocus={() => setFocusedField('password')}
                onBlur={() => setFocusedField((prev) => (prev === 'password' ? 'idle' : prev))}
                autoComplete="current-password"
                required
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary"
              disabled={submitting}
              onMouseEnter={() => setSignInHovered(true)}
              onMouseLeave={() => setSignInHovered(false)}
              onFocus={() => setSignInHovered(true)}
              onBlur={() => setSignInHovered(false)}
              style={{ width: '100%', marginTop: 4, padding: '11px 16px' }}
            >
              <span>{submitting ? 'Signing in...' : 'Sign In'}</span>
              <ArrowRight size={16} />
            </button>
          </form>

          <div
            style={{
              marginTop: 24,
              paddingTop: 20,
              borderTop: '1px solid var(--border-subtle)',
            }}
          >
            <div
              style={{
                fontSize: 11.5,
                fontWeight: 600,
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
                color: 'var(--text-muted)',
                marginBottom: 10,
              }}
            >
              Demo Account Quick-Fill
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
              {DEMO_ACCOUNTS.map((account) => {
                const isSelected = email === account.email && password === account.password;
                return (
                  <button
                    key={account.role}
                    type="button"
                    onClick={() => handleDemoFill(account)}
                    className={`btn btn-sm ${isSelected ? 'btn-primary' : 'btn-secondary'}`}
                    style={{ width: '100%' }}
                  >
                    {account.role}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            style={{
              marginTop: 22,
              textAlign: 'center',
              fontSize: 13,
              color: 'var(--text-secondary)',
            }}
          >
            New to StaffSaf?{' '}
            <Link
              to="/register"
              style={{ color: 'var(--accent-primary)', fontWeight: 600 }}
            >
              Create an account
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
