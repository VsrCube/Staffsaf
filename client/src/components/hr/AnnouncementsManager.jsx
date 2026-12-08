import { useState } from 'react';
import { Megaphone, Trash2, Send } from '../ui/AnimatedIcons';
import { api } from '../../api/client';
import StatusBadge from '../ui/StatusBadge';
import { useToast } from '../ui/Toast';

function formatDateTime(value) {
  if (!value) return '—';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export default function AnnouncementsManager({
  announcements = [],
  loading = false,
  onRefresh,
}) {
  const toast = useToast();
  const [title, setTitle] = useState('');
  const [targetAudience, setTargetAudience] = useState('All');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [error, setError] = useState('');

  const handleCreate = async (e) => {
    e.preventDefault();
    setError('');

    if (!title.trim() || !message.trim()) {
      setError('Title and message are required.');
      return;
    }

    setSubmitting(true);
    try {
      await api.post('/announcements', {
        title: title.trim(),
        message: message.trim(),
        targetAudience,
      });
      toast.success('Announcement published', `Sent to ${targetAudience}.`);
      setTitle('');
      setMessage('');
      setTargetAudience('All');
      await onRefresh?.();
    } catch (err) {
      setError(err.message || 'Failed to create announcement.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    setDeletingId(id);
    try {
      await api.del(`/announcements/${id}`);
      toast.success('Announcement deleted');
      await onRefresh?.();
    } catch (err) {
      toast.error('Delete failed', err.message || 'Could not delete announcement.');
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="split-layout">
      <div className="card">
        <div className="card-header">
          <div>
            <h3 className="card-title">Published Announcements</h3>
            <p className="card-subtitle">
              Organization updates visible to selected audiences.
            </p>
          </div>
          <span className="tabular-nums" style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>
            {announcements.length} total
          </span>
        </div>

        {loading ? (
          <div style={{ padding: '28px 0', textAlign: 'center', color: 'var(--text-muted)' }}>
            Loading announcements...
          </div>
        ) : announcements.length === 0 ? (
          <div style={{ padding: '28px 0', textAlign: 'center', color: 'var(--text-muted)' }}>
            No announcements published yet.
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {announcements.map((item) => (
              <div
                key={item._id}
                style={{
                  padding: '14px 16px',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-subtle)',
                  background: 'var(--bg-surface-alt)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 8,
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    justifyContent: 'space-between',
                    gap: 12,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                    <h4 style={{ fontSize: 14.5, fontWeight: 600 }}>{item.title}</h4>
                    <StatusBadge status={item.targetAudience} />
                  </div>

                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    disabled={deletingId === item._id}
                    onClick={() => handleDelete(item._id)}
                    aria-label={`Delete ${item.title}`}
                    style={{ color: 'var(--status-danger-text)' }}
                  >
                    <Trash2 size={14} />
                  </button>
                </div>

                <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  {item.message}
                </p>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    fontSize: 12,
                    color: 'var(--text-muted)',
                    marginTop: 2,
                  }}
                >
                  <span>Posted by {item.createdBy?.name || 'HR'}</span>
                  <span className="tabular-nums">{formatDateTime(item.createdAt)}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="card">
        <div className="card-header">
          <div>
            <h3 className="card-title" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Megaphone size={16} />
              New Announcement
            </h3>
            <p className="card-subtitle">Broadcast a message to staff or managers.</p>
          </div>
        </div>

        <form
          onSubmit={handleCreate}
          style={{ display: 'flex', flexDirection: 'column', gap: 14 }}
        >
          {error && <div className="alert-banner error">{error}</div>}

          <div className="form-group">
            <label className="form-label" htmlFor="ann-title">
              Title *
            </label>
            <input
              id="ann-title"
              type="text"
              className="form-input"
              placeholder="e.g. Q3 Town Hall Schedule"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="ann-audience">
              Target Audience
            </label>
            <select
              id="ann-audience"
              className="form-select"
              value={targetAudience}
              onChange={(e) => setTargetAudience(e.target.value)}
            >
              <option value="All">All</option>
              <option value="Employees">Employees</option>
              <option value="Managers">Managers</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="ann-message">
              Message *
            </label>
            <textarea
              id="ann-message"
              className="form-textarea"
              placeholder="Write clear, concise details..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn btn-primary" disabled={submitting}>
            <Send size={15} />
            {submitting ? 'Publishing...' : 'Publish Announcement'}
          </button>
        </form>
      </div>
    </div>
  );
}
