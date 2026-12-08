import { useEffect, useState } from 'react';
import { AlertCircle, Save, UserCheck } from '../ui/AnimatedIcons';
import { api } from '../../api/client';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../ui/Toast';
import StatusBadge from '../ui/StatusBadge';
import DefaultAvatar from '../ui/DefaultAvatar';

export default function ProfileEditor() {
  const { user, setUser } = useAuth();
  const toast = useToast();

  const [form, setForm] = useState({
    name: user?.name || '',
    department: user?.department || '',
    phone: user?.phone || '',
    address: user?.address || '',
  });
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (user) {
      setForm({
        name: user.name || '',
        department: user.department || '',
        phone: user.phone || '',
        address: user.address || '',
      });
    }
  }, [user]);

  function updateField(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');

    if (!form.name.trim()) {
      setError('Full name is required.');
      return;
    }

    setSaving(true);
    try {
      const data = await api.put('/auth/profile', {
        name: form.name.trim(),
        department: form.department.trim(),
        phone: form.phone.trim(),
        address: form.address.trim(),
      });
      if (data?.user) {
        setUser(data.user);
      }
      toast.success('Profile updated', 'Your personal details have been saved.');
    } catch (err) {
      setError(err.message || 'Failed to update profile.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <section className="card" style={{ maxWidth: 680 }}>
      <div className="card-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <DefaultAvatar role={user?.role} name={user?.name} size={46} />
          <div>
            <h2 className="card-title" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <UserCheck size={17} style={{ color: 'var(--accent-primary)' }} />
              <span>Personal Profile</span>
            </h2>
            <p className="card-subtitle">Keep your contact and department information up to date</p>
          </div>
        </div>
        {user?.role && <StatusBadge status={user.role} />}
      </div>

      {error && (
        <div className="alert-banner error" role="alert" style={{ marginBottom: 16 }}>
          <AlertCircle size={16} style={{ flexShrink: 0, marginTop: 1 }} />
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div className="form-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14 }}>
          <div className="form-group">
            <label className="form-label" htmlFor="profile-name">
              Full Name
            </label>
            <input
              id="profile-name"
              type="text"
              className="form-input"
              value={form.name}
              onChange={(e) => updateField('name', e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="profile-email">
              Work Email
            </label>
            <input
              id="profile-email"
              type="email"
              className="form-input"
              value={user?.email || ''}
              disabled
              style={{ opacity: 0.7, cursor: 'not-allowed' }}
            />
          </div>
        </div>

        <div className="form-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14 }}>
          <div className="form-group">
            <label className="form-label" htmlFor="profile-department">
              Department
            </label>
            <input
              id="profile-department"
              type="text"
              className="form-input"
              value={form.department}
              onChange={(e) => updateField('department', e.target.value)}
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="profile-phone">
              Phone Number
            </label>
            <input
              id="profile-phone"
              type="tel"
              className="form-input tabular-nums"
              placeholder="+1 (555) 010-9900"
              value={form.phone}
              onChange={(e) => updateField('phone', e.target.value)}
            />
          </div>
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="profile-address">
            Address
          </label>
          <textarea
            id="profile-address"
            className="form-textarea"
            rows={2}
            placeholder="Street address, city, postal code"
            value={form.address}
            onChange={(e) => updateField('address', e.target.value)}
          />
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 4 }}>
          <button type="submit" className="btn btn-primary" disabled={saving}>
            <Save size={15} />
            <span>{saving ? 'Saving...' : 'Save Changes'}</span>
          </button>
        </div>
      </form>
    </section>
  );
}
