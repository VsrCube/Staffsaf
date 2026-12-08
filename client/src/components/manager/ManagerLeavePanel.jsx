import { useMemo, useState } from 'react';
import { Check, X, Search, Calendar, UserCheck } from '../ui/AnimatedIcons';
import { api } from '../../api/client';
import StatusBadge from '../ui/StatusBadge';
import { useToast } from '../ui/Toast';

function formatDate(value) {
  if (!value) return '—';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

function getDayCount(start, end) {
  if (!start || !end) return 0;
  const s = new Date(start);
  const e = new Date(end);
  if (Number.isNaN(s.getTime()) || Number.isNaN(e.getTime())) return 0;
  const diff = Math.round((e - s) / (1000 * 60 * 60 * 24)) + 1;
  return Math.max(1, diff);
}

const STATUS_FILTERS = ['All', 'Pending', 'Approved', 'Rejected'];

export default function ManagerLeavePanel({
  leaves = [],
  loading = false,
  onLeaveUpdated,
}) {
  const toast = useToast();
  const [statusFilter, setStatusFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [submittingId, setSubmittingId] = useState(null);

  const filteredLeaves = useMemo(() => {
    const q = search.trim().toLowerCase();
    return leaves.filter((item) => {
      if (statusFilter !== 'All' && item.status !== statusFilter) return false;
      if (!q) return true;
      const name = item.user?.name?.toLowerCase() || '';
      const dept = item.user?.department?.toLowerCase() || '';
      const reason = item.reason?.toLowerCase() || '';
      return name.includes(q) || dept.includes(q) || reason.includes(q);
    });
  }, [leaves, statusFilter, search]);

  const handleDecision = async (leaveId, status) => {
    setSubmittingId(leaveId);
    try {
      const res = await api.put(`/leaves/${leaveId}/status`, { status });
      const updated = res.leave;
      toast.success(
        `Leave ${status.toLowerCase()}`,
        `${updated?.user?.name || 'Team member'}'s leave is now ${status}.`
      );
      onLeaveUpdated?.(updated);
    } catch (err) {
      toast.error('Action failed', err.message || 'Could not update leave status.');
    } finally {
      setSubmittingId(null);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div
        className="card"
        style={{
          padding: '14px 16px',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
        }}
      >
        <div className="sub-tabs" style={{ marginBottom: 0 }}>
          {STATUS_FILTERS.map((status) => (
            <button
              key={status}
              type="button"
              className={`sub-tab${statusFilter === status ? ' active' : ''}`}
              onClick={() => setStatusFilter(status)}
            >
              {status}
            </button>
          ))}
        </div>

        <div style={{ position: 'relative', minWidth: 240, flex: '0 1 300px' }}>
          <Search
            size={15}
            style={{
              position: 'absolute',
              left: 11,
              top: '50%',
              transform: 'translateY(-50%)',
              color: 'var(--text-muted)',
              pointerEvents: 'none',
            }}
          />
          <input
            type="text"
            className="form-input"
            style={{ paddingLeft: 34 }}
            placeholder="Search team member or reason..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Search team leave requests"
          />
        </div>
      </div>

      {loading ? (
        <div className="card" style={{ padding: 36, textAlign: 'center', color: 'var(--text-muted)' }}>
          Loading leave applications...
        </div>
      ) : filteredLeaves.length === 0 ? (
        <div className="card" style={{ padding: 36, textAlign: 'center', color: 'var(--text-muted)' }}>
          No leave requests match the current filter.
        </div>
      ) : (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
            gap: 16,
          }}
        >
          {filteredLeaves.map((leave) => (
            <article
              key={leave._id}
              className="card"
              style={{ display: 'flex', flexDirection: 'column', gap: 14 }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  justifyContent: 'space-between',
                  gap: 12,
                }}
              >
                <div>
                  <h3 style={{ fontSize: 15.5, fontWeight: 600 }}>
                    {leave.user?.name || 'Team Member'}
                  </h3>
                  <p style={{ fontSize: 12.5, color: 'var(--text-secondary)', marginTop: 2 }}>
                    {leave.user?.department || leave.user?.role || 'General'}
                  </p>
                </div>
                <StatusBadge status={leave.status} />
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  fontSize: 12.5,
                  color: 'var(--text-secondary)',
                }}
                className="tabular-nums"
              >
                <Calendar size={14} />
                <span>
                  {formatDate(leave.startDate)} – {formatDate(leave.endDate)}
                </span>
                <span style={{ color: 'var(--text-muted)' }}>
                  ({getDayCount(leave.startDate, leave.endDate)}d)
                </span>
              </div>

              <p
                style={{
                  fontSize: 13.5,
                  color: 'var(--text-primary)',
                  lineHeight: 1.5,
                  padding: '10px 12px',
                  borderRadius: 'var(--radius-md)',
                  background: 'var(--bg-surface-alt)',
                  border: '1px solid var(--border-subtle)',
                  flex: 1,
                }}
              >
                {leave.reason}
              </p>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 8,
                  fontSize: 12,
                  color: 'var(--text-muted)',
                }}
              >
                <span className="tabular-nums">Submitted {formatDate(leave.createdAt)}</span>
                {leave.approverRole ? (
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                    <UserCheck size={13} />
                    Action by <StatusBadge status={leave.approverRole} />
                  </span>
                ) : (
                  <span>Awaiting decision</span>
                )}
              </div>

              <div
                style={{
                  display: 'flex',
                  gap: 8,
                  paddingTop: 10,
                  borderTop: '1px solid var(--border-subtle)',
                }}
              >
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  style={{ flex: 1 }}
                  disabled={submittingId === leave._id || leave.status === 'Approved'}
                  onClick={() => handleDecision(leave._id, 'Approved')}
                >
                  <Check size={14} />
                  {leave.status === 'Approved' ? 'Approved' : 'Approve'}
                </button>
                <button
                  type="button"
                  className={`btn btn-danger btn-sm${leave.status === 'Rejected' ? ' is-already-rejected' : ''}`}
                  style={{ flex: 1 }}
                  disabled={submittingId === leave._id || leave.status === 'Rejected'}
                  onClick={() => handleDecision(leave._id, 'Rejected')}
                >
                  <X size={14} />
                  {leave.status === 'Rejected' ? 'Rejected' : 'Reject'}
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
