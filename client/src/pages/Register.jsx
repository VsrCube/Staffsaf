import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AlertCircle, ArrowLeft, ArrowRight } from '../components/ui/AnimatedIcons';
import { useAuth, getRoleHome } from '../context/AuthContext';
import { useToast } from '../components/ui/Toast';
import StaffSafLogo from '../components/ui/StaffSafLogo';
import LoginRabbit from '../components/ui/LoginRabbit';

export default function Register() {
  const { user, register } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    department: 'Engineering',
    role: 'Employee',
  });
  const [focusedField, setFocusedField] = useState('idle');
  const [submitHovered, setSubmitHovered] = useState(false);
  const [backHovered, setBackHovered] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const roleAttr = form.role ? form.role.toLowerCase() : 'employee';
  const isFormFilled = Boolean(form.name.trim() && form.email.trim() && form.password.length > 0);
  const rabbitMode =
    focusedField === 'password'
      ? 'shy'
      : focusedField === 'name' || focusedField === 'email' || focusedField === 'department'
        ? 'awe'
        : 'idle';
  const activeText =
    focusedField === 'name'
      ? form.name
      : focusedField === 'department'
        ? form.department
        : form.email;
  const lookProgress = Math.min(1, activeText.length / 22);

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
      data-role={roleAttr}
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
            maxWidth: 460,
            padding: 32,
            borderRadius: 'var(--radius-xl)',
            boxShadow: 'var(--shadow-md)',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', marginBottom: 22 }}>
            <LoginRabbit
              mode={rabbitMode}
              lookProgress={lookProgress}
              completed={submitHovered && isFormFilled}
              sad={submitHovered && !isFormFilled}
              waving={backHovered}
              role={roleAttr}
            />
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 14, marginBottom: 6 }}>
              <StaffSafLogo size={24} />
              <span style={{ fontWeight: 700, fontSize: 15, fontFamily: 'var(--font-display)' }}>
                StaffSaf
              </span>
            </div>
            <h1 style={{ fontSize: 21, fontWeight: 700 }}>Create your account</h1>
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
                onFocus={() => setFocusedField('name')}
                onBlur={() => setFocusedField((prev) => (prev === 'name' ? 'idle' : prev))}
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
                onFocus={() => setFocusedField('email')}
                onBlur={() => setFocusedField((prev) => (prev === 'email' ? 'idle' : prev))}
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
                  onFocus={() => setFocusedField('department')}
                  onBlur={() => setFocusedField((prev) => (prev === 'department' ? 'idle' : prev))}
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
                onFocus={() => setFocusedField('password')}
                onBlur={() => setFocusedField((prev) => (prev === 'password' ? 'idle' : prev))}
                autoComplete="new-password"
                required
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary"
              disabled={submitting}
              onMouseEnter={() => setSubmitHovered(true)}
              onMouseLeave={() => setSubmitHovered(false)}
              onFocus={() => setSubmitHovered(true)}
              onBlur={() => setSubmitHovered(false)}
              style={{ width: '100%', marginTop: 6, padding: '11px 16px' }}
            >
              <span>{submitting ? 'Creating account...' : 'Create Account'}</span>
              <ArrowRight size={16} />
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
