import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AlertCircle, ArrowLeft, Moon, Sun, UserPlus } from 'lucide-react';
import { useAuth, getRoleHome } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { useToast } from '../components/ui/Toast';
import StaffSafLogo from '../components/ui/StaffSafLogo';

export default function Register() {
  const { user, register } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const toast = useToast();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    department: 'Engineering',
    role: 'Employee',
  });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (user?.role) {
      navigate(getRoleHome(user.role), { replace: true });
    }
  }, [user, navigate]);

  function updateField(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');

    const name = form.name.trim();
    const email = form.email.trim();
    const department = form.department.trim();

    if (!name || !email || !form.password) {
      setError('Name, email, and password are required.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (form.password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    setSubmitting(true);
    try {
      const data = await register({
        name,
        email,
        password: form.password,
        department: department || 'General',
        role: form.role,
      });
      const role = data?.user?.role || form.role;
      toast.success('Account created', `Welcome to StaffSaf, ${name}`);
      navigate(getRoleHome(role), { replace: true });
    } catch (err) {
      setError(err.message || 'Unable to create account.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: 'var(--bg-canvas)',
        padding: '20px 24px 40px',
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

        <button
          type="button"
          onClick={toggleTheme}
          className="btn btn-secondary btn-sm"
          aria-label={isDark ? 'Switch to Finnova light theme' : 'Switch to Helios dark theme'}
        >
          {isDark ? <Sun size={14} /> : <Moon size={14} />}
          <span>{isDark ? 'Finnova' : 'Helios'}</span>
        </button>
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
            maxWidth: 460,
            padding: 32,
            borderRadius: 'var(--radius-xl)',
            boxShadow: 'var(--shadow-md)',
          }}
        >
          <div style={{ marginBottom: 22 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
              <StaffSafLogo size={30} />
              <span style={{ fontWeight: 700, fontSize: 15, fontFamily: 'var(--font-display)' }}>
                StaffSaf
              </span>
            </div>
            <h1 style={{ fontSize: 22, fontWeight: 700 }}>Create your account</h1>
            <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', marginTop: 4 }}>
              Set up your profile to access your StaffSaf workspace.
            </p>
          </div>

          {error && (
            <div className="alert-banner error" role="alert" style={{ marginBottom: 18 }}>
              <AlertCircle size={16} style={{ flexShrink: 0, marginTop: 1 }} />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div className="form-group">
              <label className="form-label" htmlFor="reg-name">
                Full Name
              </label>
              <input
                id="reg-name"
                type="text"
                className="form-input"
                placeholder="Alex Morgan"
                value={form.name}
                onChange={(e) => updateField('name', e.target.value)}
                autoComplete="name"
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="reg-email">
                Work Email
              </label>
              <input
                id="reg-email"
                type="email"
                className="form-input"
                placeholder="alex@staffsaf.io"
                value={form.email}
                onChange={(e) => updateField('email', e.target.value)}
                autoComplete="email"
                required
              />
            </div>

            <div className="form-grid" style={{ gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <div className="form-group">
                <label className="form-label" htmlFor="reg-department">
                  Department
                </label>
                <input
                  id="reg-department"
                  type="text"
                  className="form-input"
                  placeholder="Engineering"
                  value={form.department}
                  onChange={(e) => updateField('department', e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="reg-role">
                  Role
                </label>
                <select
                  id="reg-role"
                  className="form-select"
                  value={form.role}
                  onChange={(e) => updateField('role', e.target.value)}
                >
                  <option value="Employee">Employee</option>
                  <option value="Manager">Manager</option>
                  <option value="HR">HR</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="reg-password">
                Password
              </label>
              <input
                id="reg-password"
                type="password"
                className="form-input"
                placeholder="Minimum 6 characters"
                value={form.password}
                onChange={(e) => updateField('password', e.target.value)}
                autoComplete="new-password"
                required
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary"
              disabled={submitting}
              style={{ width: '100%', marginTop: 6, padding: '11px 16px' }}
            >
              <UserPlus size={16} />
              <span>{submitting ? 'Creating account...' : 'Create Account'}</span>
            </button>
          </form>

          <div
            style={{
              marginTop: 22,
              textAlign: 'center',
              fontSize: 13,
              color: 'var(--text-secondary)',
            }}
          >
            Already have an account?{' '}
            <Link
              to="/login"
              style={{ color: 'var(--accent-primary)', fontWeight: 600 }}
            >
              Sign in
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
