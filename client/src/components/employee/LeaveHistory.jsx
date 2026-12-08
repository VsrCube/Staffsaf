import { useMemo, useState } from 'react';
import { CalendarDays } from '../ui/AnimatedIcons';
import DataTable from '../ui/DataTable';
import StatusBadge from '../ui/StatusBadge';

const STATUS_FILTERS = ['All', 'Pending', 'Approved', 'Rejected'];

function formatDate(dateStr) {
  if (!dateStr) return '—';
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

function formatDateRange(startStr, endStr) {
  if (!startStr && !endStr) return '—';
  const s = new Date(startStr);
  const e = new Date(endStr);
  if (Number.isNaN(s.getTime()) || Number.isNaN(e.getTime())) {
    return `${formatDate(startStr)} – ${formatDate(endStr)}`;
  }
  const sameYear = s.getUTCFullYear() === e.getUTCFullYear();
  const startFormatted = s.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    ...(sameYear ? {} : { year: 'numeric' }),
    timeZone: 'UTC',
  });
  return `${startFormatted} – ${formatDate(endStr)}`;
}

function calculateDays(startStr, endStr) {
  const s = new Date(startStr);
  const e = new Date(endStr);
  if (Number.isNaN(s.getTime()) || Number.isNaN(e.getTime())) return '—';
  const diff = Math.round((e - s) / (1000 * 60 * 60 * 24)) + 1;
  return `${Math.max(1, diff)}d`;
}

export default function LeaveHistory({ leaves = [], loading = false }) {
  const [statusFilter, setStatusFilter] = useState('All');

  const filteredLeaves = useMemo(() => {
    if (statusFilter === 'All') return leaves;
    return leaves.filter((item) => item.status === statusFilter);
  }, [leaves, statusFilter]);

  const columns = [
    {
      key: 'dates',
      header: 'Dates',
      render: (row) => (
        <span className="tabular-nums" style={{ fontWeight: 500, whiteSpace: 'nowrap' }}>
          {formatDateRange(row.startDate, row.endDate)}
        </span>
      ),
    },
    {
      key: 'duration',
      header: 'Duration',
      align: 'center',
      render: (row) => (
        <span className="tabular-nums" style={{ color: 'var(--text-secondary)', whiteSpace: 'nowrap' }}>
          {calculateDays(row.startDate, row.endDate)}
        </span>
      ),
    },
    {
      key: 'reason',
      header: 'Reason',
      render: (row) => (
        <span style={{ color: 'var(--text-secondary)', display: 'inline-block', minWidth: 150, lineHeight: 1.45 }}>
          {row.reason}
        </span>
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
          <span style={{ color: 'var(--text-muted)', fontSize: 13, whiteSpace: 'nowrap' }}>
            Awaiting review
          </span>
        ),
    },
  ];

  return (
    <section className="card">
      <div className="card-header" style={{ flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h2 className="card-title" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <CalendarDays size={17} style={{ color: 'var(--accent-primary)' }} />
            <span>Leave History</span>
          </h2>
          <p className="card-subtitle">Track submitted requests and approval status</p>
        </div>

        <div className="sub-tabs" role="tablist" aria-label="Filter leave history">
          {STATUS_FILTERS.map((filter) => (
            <button
              key={filter}
              type="button"
              role="tab"
              aria-selected={statusFilter === filter}
              className={`sub-tab ${statusFilter === filter ? 'active' : ''}`}
              onClick={() => setStatusFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      <DataTable
        columns={columns}
        data={filteredLeaves}
        loading={loading}
        emptyMessage={
          statusFilter === 'All'
            ? 'You have not submitted any leave requests yet.'
            : `No ${statusFilter.toLowerCase()} leave requests.`
        }
      />
    </section>
  );
}
