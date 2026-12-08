import { useEffect, useMemo, useState } from 'react';
import { Check, X, Search, Calendar, UserCheck, Clock } from '../ui/AnimatedIcons';
import { api } from '../../api/client';
import DataTable from '../ui/DataTable';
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

export default function LeaveApplicationsTable({
  leaves = [],
  loading = false,
  onLeaveUpdated,
}) {
  const toast = useToast();
  const [statusFilter, setStatusFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [selectedId, setSelectedId] = useState(null);
  const [submittingId, setSubmittingId] = useState(null);

  const filteredLeaves = useMemo(() => {
    const q = search.trim().toLowerCase();
    return leaves.filter((item) => {
      if (statusFilter !== 'All' && item.status !== statusFilter) return false;
      if (!q) return true;
      const name = item.user?.name?.toLowerCase() || '';
      const email = item.user?.email?.toLowerCase() || '';
      const dept = item.user?.department?.toLowerCase() || '';
      const reason = item.reason?.toLowerCase() || '';
      return (
        name.includes(q) ||
        email.includes(q) ||
        dept.includes(q) ||
        reason.includes(q)
      );
    });
  }, [leaves, statusFilter, search]);

  useEffect(() => {
    if (filteredLeaves.length === 0) {
      setSelectedId(null);
      return;
    }
    const stillExists = filteredLeaves.some((l) => l._id === selectedId);
    if (!stillExists) {
      setSelectedId(filteredLeaves[0]._id);
    }
  }, [filteredLeaves, selectedId]);

  const selectedLeave = useMemo(
    () => filteredLeaves.find((l) => l._id === selectedId) || null,
    [filteredLeaves, selectedId]
  );

  const handleDecision = async (leaveId, status) => {
    setSubmittingId(leaveId);
    try {
      const res = await api.put(`/leaves/${leaveId}/status`, { status });
      const updated = res.leave;
      toast.success(
        `Leave ${status.toLowerCase()}`,
        `${updated?.user?.name || 'Employee'}'s request is now ${status}.`
      );
      onLeaveUpdated?.(updated);
    } catch (err) {
      toast.error('Action failed', err.message || 'Could not update leave status.');
    } finally {
      setSubmittingId(null);
    }
  };

  const columns = [
    {
      key: 'employee',
      header: 'Employee',
      render: (row) => (
        <div>
          <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>
            {row.user?.name || 'Unknown'}
          </div>
          <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
            {row.user?.department || row.user?.role || '—'}
          </div>
        </div>
      ),
    },
    {
      key: 'dates',
      header: 'Duration',
      className: 'tabular-nums',
      render: (row) => (
        <div>
          <div>
            {formatDate(row.startDate)} – {formatDate(row.endDate)}
          </div>
          <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
            {getDayCount(row.startDate, row.endDate)} day(s)
          </div>
        </div>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      render: (row) => <StatusBadge status={row.status} />,
    },
    {
      key: 'approverRole',
      header: 'Reviewed By',
      render: (row) =>
        row.approverRole ? (
          <StatusBadge status={row.approverRole} />
        ) : (
          <span style={{ color: 'var(--text-muted)' }}>Pending</span>
        ),
    },
  ];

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
            placeholder="Search employee, department, reason..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Search leave applications"
          />
        </div>
      </div>

      <div className="split-layout">
        <DataTable
          columns={columns}
          data={filteredLeaves}
          loading={loading}
          selectedId={selectedLeave?._id}
          onRowClick={(row) => setSelectedId(row._id)}
          emptyMessage="No leave applications match the current filter."
        />

        <aside className="detail-panel" aria-label="Selected leave request details">
          {!selectedLeave ? (
            <div style={{ padding: '24px 0', textAlign: 'center' }}>
              <p className="detail-panel-muted" style={{ fontSize: 13 }}>
                Select a leave application from the table to inspect details and take action.
              </p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  justifyContent: 'space-between',
                  gap: 12,
                }}
              >
                <div>
                  <span
                    className="detail-panel-muted"
                    style={{ fontSize: 11.5, textTransform: 'uppercase', letterSpacing: '0.06em' }}
                  >
                    Leave Inspection
                  </span>
                  <h3 style={{ fontSize: 18, marginTop: 4 }}>
                    {selectedLeave.user?.name || 'Employee'}
                  </h3>
                  <p className="detail-panel-muted" style={{ fontSize: 12.5, marginTop: 2 }}>
                    {selectedLeave.user?.email || '—'}
                  </p>
                </div>
                <StatusBadge status={selectedLeave.status} />
              </div>

              <div className="detail-panel-divider" style={{ margin: 0 }} />

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: 12,
                }}
              >
                <div>
                  <div className="detail-panel-muted" style={{ fontSize: 11.5 }}>
                    Department
                  </div>
                  <div style={{ fontSize: 13.5, fontWeight: 600, marginTop: 2 }}>
                    {selectedLeave.user?.department || 'General'}
                  </div>
                </div>
                <div>
                  <div className="detail-panel-muted" style={{ fontSize: 11.5 }}>
                    Role
                  </div>
                  <div style={{ fontSize: 13.5, fontWeight: 600, marginTop: 2 }}>
                    {selectedLeave.user?.role || 'Employee'}
                  </div>
                </div>
                <div>
                  <div className="detail-panel-muted" style={{ fontSize: 11.5, display: 'flex', alignItems: 'center', gap: 5 }}>
                    <Calendar size={12} /> Start Date
                  </div>
                  <div className="tabular-nums" style={{ fontSize: 13.5, fontWeight: 600, marginTop: 2 }}>
                    {formatDate(selectedLeave.startDate)}
                  </div>
                </div>
                <div>
                  <div className="detail-panel-muted" style={{ fontSize: 11.5, display: 'flex', alignItems: 'center', gap: 5 }}>
                    <Clock size={12} /> End Date ({getDayCount(selectedLeave.startDate, selectedLeave.endDate)}d)
                  </div>
                  <div className="tabular-nums" style={{ fontSize: 13.5, fontWeight: 600, marginTop: 2 }}>
                    {formatDate(selectedLeave.endDate)}
                  </div>
                </div>
              </div>

              <div>
                <div className="detail-panel-muted" style={{ fontSize: 11.5, marginBottom: 6 }}>
                  Reason
                </div>
                <div
                  style={{
                    padding: '12px 14px',
                    borderRadius: 'var(--radius-md)',
                    background: 'rgba(255, 255, 255, 0.06)',
                    border: '1px solid var(--detail-border)',
                    fontSize: 13.5,
                    lineHeight: 1.55,
                  }}
                >
                  {selectedLeave.reason}
                </div>
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  fontSize: 12,
                }}
                className="detail-panel-muted"
              >
                <span className="tabular-nums">
                  Submitted {formatDate(selectedLeave.createdAt)}
                </span>
                {selectedLeave.approverRole && (
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                    <UserCheck size={13} /> Reviewed by {selectedLeave.approverRole}
                  </span>
                )}
              </div>

              <div className="detail-panel-divider" style={{ margin: 0 }} />

              <div style={{ display: 'flex', gap: 10 }}>
                <button
                  type="button"
                  className="btn btn-primary"
                  style={{ flex: 1 }}
                  disabled={
                    submittingId === selectedLeave._id ||
                    selectedLeave.status === 'Approved'
                  }
                  onClick={() => handleDecision(selectedLeave._id, 'Approved')}
                >
                  <Check size={15} />
                  {selectedLeave.status === 'Approved' ? 'Approved' : 'Approve'}
                </button>
                <button
                  type="button"
                  className={`btn btn-danger${selectedLeave.status === 'Rejected' ? ' is-already-rejected' : ''}`}
                  style={{ flex: 1 }}
                  disabled={
                    submittingId === selectedLeave._id ||
                    selectedLeave.status === 'Rejected'
                  }
                  onClick={() => handleDecision(selectedLeave._id, 'Rejected')}
                >
                  <X size={15} />
                  {selectedLeave.status === 'Rejected' ? 'Rejected' : 'Reject'}
                </button>
              </div>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
