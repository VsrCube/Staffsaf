import { useMemo, useState } from 'react';
import { RotateCcw } from '../ui/AnimatedIcons';
import DataTable from '../ui/DataTable';
import StatusBadge from '../ui/StatusBadge';
import MiniChart from '../ui/MiniChart';

function formatDate(value) {
  if (!value) return '—';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

function toUtcDateKey(value) {
  if (!value) return '';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return '';
  return d.toISOString().slice(0, 10);
}

export default function AttendanceSummary({
  attendance = [],
  loading = false,
}) {
  const [dateFilter, setDateFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  const filteredRecords = useMemo(() => {
    return attendance.filter((rec) => {
      if (statusFilter !== 'All' && rec.status !== statusFilter) return false;
      if (dateFilter && toUtcDateKey(rec.date) !== dateFilter) return false;
      return true;
    });
  }, [attendance, dateFilter, statusFilter]);

  const distribution = useMemo(() => {
    const counts = { Present: 0, 'Half Day': 0, Absent: 0 };
    for (const rec of filteredRecords) {
      if (counts[rec.status] !== undefined) {
        counts[rec.status] += 1;
      }
    }
    return [
      { label: 'Present', value: counts.Present },
      { label: 'Half Day', value: counts['Half Day'] },
      { label: 'Absent', value: counts.Absent },
    ];
  }, [filteredRecords]);

  const totalCount = filteredRecords.length;
  const presentCount = distribution[0].value;
  const halfDayCount = distribution[1].value;
  const absentCount = distribution[2].value;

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
      key: 'date',
      header: 'Date',
      className: 'tabular-nums',
      render: (row) => formatDate(row.date),
    },
    {
      key: 'checkInTime',
      header: 'Check In',
      className: 'tabular-nums',
      render: (row) => row.checkInTime || '—',
    },
    {
      key: 'checkOutTime',
      header: 'Check Out',
      className: 'tabular-nums',
      render: (row) => row.checkOutTime || '—',
    },
    {
      key: 'status',
      header: 'Status',
      render: (row) => <StatusBadge status={row.status} />,
    },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div className="split-layout">
        <div className="card">
          <div className="card-header">
            <div>
              <h3 className="card-title">Attendance Distribution</h3>
              <p className="card-subtitle">
                Breakdown across {totalCount} filtered record(s)
              </p>
            </div>
          </div>

          <MiniChart
            data={distribution}
            type="bar"
            height={170}
            valueSuffix=" records"
            emptyText="No attendance records to visualize"
          />

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
              gap: 10,
              marginTop: 14,
              paddingTop: 14,
              borderTop: '1px solid var(--border-subtle)',
            }}
          >
            <div>
              <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>Present</div>
              <div className="tabular-nums" style={{ fontSize: 18, fontWeight: 700 }}>
                {presentCount}
              </div>
            </div>
            <div>
              <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>Half Day</div>
              <div className="tabular-nums" style={{ fontSize: 18, fontWeight: 700 }}>
                {halfDayCount}
              </div>
            </div>
            <div>
              <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>Absent</div>
              <div className="tabular-nums" style={{ fontSize: 18, fontWeight: 700 }}>
                {absentCount}
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <div>
              <h3 className="card-title">Filter Attendance</h3>
              <p className="card-subtitle">Narrow organization logs by date or status.</p>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div className="form-group">
              <label className="form-label" htmlFor="att-date-filter">
                Date
              </label>
              <input
                id="att-date-filter"
                type="date"
                className="form-input tabular-nums"
                value={dateFilter}
                onChange={(e) => setDateFilter(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="att-status-filter">
                Status
              </label>
              <select
                id="att-status-filter"
                className="form-select"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="All">All Statuses</option>
                <option value="Present">Present</option>
                <option value="Half Day">Half Day</option>
                <option value="Absent">Absent</option>
              </select>
            </div>

            {(dateFilter || statusFilter !== 'All') && (
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => {
                  setDateFilter('');
                  setStatusFilter('All');
                }}
              >
                <RotateCcw size={14} />
                Reset Filters
              </button>
            )}
          </div>
        </div>
      </div>

      <DataTable
        columns={columns}
        data={filteredRecords}
        loading={loading}
        emptyMessage="No attendance records match the selected filters."
      />
    </div>
  );
}
