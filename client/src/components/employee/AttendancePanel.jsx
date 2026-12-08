import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Clock, LogIn, LogOut } from '../ui/AnimatedIcons';
import { api } from '../../api/client';
import { useToast } from '../ui/Toast';
import DataTable from '../ui/DataTable';
import MiniChart from '../ui/MiniChart';
import StatusBadge from '../ui/StatusBadge';

const HOLD_DURATION_MS = 1200;

function HoldActionButton({
  className = 'btn btn-primary',
  icon: Icon,
  label,
  holdingLabel = 'Keep holding...',
  loadingLabel = 'Recording...',
  loading = false,
  onComplete,
}) {
  const [holding, setHolding] = useState(false);
  const [progress, setProgress] = useState(0);
  const rafRef = useRef(null);
  const startTimeRef = useRef(null);
  const completedRef = useRef(false);

  const stopHold = useCallback(() => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    startTimeRef.current = null;
    setHolding(false);
    setProgress(0);
  }, []);

  useEffect(() => () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
  }, []);

  const startHold = useCallback(() => {
    if (loading || holding) return;
    completedRef.current = false;
    setHolding(true);
    startTimeRef.current = performance.now();

    const tick = (now) => {
      if (!startTimeRef.current) return;
      const elapsed = now - startTimeRef.current;
      const pct = Math.min(100, (elapsed / HOLD_DURATION_MS) * 100);
      setProgress(pct);

      if (pct >= 100) {
        if (!completedRef.current) {
          completedRef.current = true;
          stopHold();
          onComplete?.();
        }
        return;
      }
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
  }, [loading, holding, onComplete, stopHold]);

  const handlePointerDown = (e) => {
    if (e.button !== undefined && e.button !== 0) return;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    startHold();
  };

  const handleKeyDown = (e) => {
    if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) {
      e.preventDefault();
      startHold();
    }
  };

  const handleKeyUp = (e) => {
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      stopHold();
    }
  };

  return (
    <button
      type="button"
      className={`${className} hold-btn${holding ? ' is-holding' : ''}`}
      disabled={loading}
      onPointerDown={handlePointerDown}
      onPointerUp={stopHold}
      onPointerCancel={stopHold}
      onKeyDown={handleKeyDown}
      onKeyUp={handleKeyUp}
      onBlur={stopHold}
      aria-label={label}
      style={{ width: '100%' }}
    >
      <span
        className="hold-btn-fill"
        aria-hidden="true"
        style={{ transform: `scaleX(${progress / 100})` }}
      />
      <span className="hold-btn-content">
        {Icon && <Icon size={16} />}
        <span>{loading ? loadingLabel : holding ? holdingLabel : label}</span>
      </span>
    </button>
  );
}

function getTodayUtcKey() {
  const now = new Date();
  return new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()))
    .toISOString()
    .slice(0, 10);
}

function formatUtcDate(dateStr) {
  if (!dateStr) return '—';
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

function parseHours(checkInTime, checkOutTime) {
  if (!checkInTime || !checkOutTime) return null;
  const [inH, inM, inS = 0] = checkInTime.split(':').map(Number);
  const [outH, outM, outS = 0] = checkOutTime.split(':').map(Number);
  if ([inH, inM, outH, outM].some((n) => Number.isNaN(n))) return null;
  const startMinutes = inH * 60 + inM + inS / 60;
  const endMinutes = outH * 60 + outM + outS / 60;
  const diff = (endMinutes - startMinutes) / 60;
  return diff > 0 ? Number(diff.toFixed(1)) : null;
}

export default function AttendancePanel({
  attendance = [],
  loading = false,
  onAttendanceUpdated,
}) {
  const toast = useToast();
  const [actionLoading, setActionLoading] = useState(false);

  const todayKey = getTodayUtcKey();

  const todayRecord = useMemo(() => {
    return attendance.find((rec) => {
      if (!rec.date) return false;
      return new Date(rec.date).toISOString().slice(0, 10) === todayKey;
    });
  }, [attendance, todayKey]);

  const weeklyChartData = useMemo(() => {
    const days = [];
    const now = new Date();
    for (let i = 6; i >= 0; i -= 1) {
      const d = new Date(
        Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() - i)
      );
      const key = d.toISOString().slice(0, 10);
      const label = d.toLocaleDateString('en-US', { weekday: 'short', timeZone: 'UTC' });
      const rec = attendance.find(
        (item) => item.date && new Date(item.date).toISOString().slice(0, 10) === key
      );

      let value = 0;
      let meta = 'No record';
      if (rec) {
        const hrs = parseHours(rec.checkInTime, rec.checkOutTime);
        if (hrs !== null) {
          value = hrs;
          meta = `${rec.status} (${hrs}h)`;
        } else if (rec.status === 'Present') {
          value = rec.checkInTime ? 4 : 8;
          meta = rec.checkInTime ? 'Checked in' : 'Present';
        } else if (rec.status === 'Half Day') {
          value = 4;
          meta = 'Half Day';
        } else {
          value = 0;
          meta = rec.status;
        }
      }
      days.push({ label, value, meta });
    }
    return days;
  }, [attendance]);

  async function handleCheckIn() {
    setActionLoading(true);
    try {
      const data = await api.post('/attendance/check-in');
      toast.success('Checked in', `Recorded at ${data?.attendance?.checkInTime || 'now'}`);
      if (onAttendanceUpdated) {
        onAttendanceUpdated(data?.attendance);
      }
    } catch (err) {
      toast.error('Check-in failed', err.message || 'Unable to check in');
    } finally {
      setActionLoading(false);
    }
  }

  async function handleCheckOut() {
    setActionLoading(true);
    try {
      const data = await api.post('/attendance/check-out');
      toast.success('Checked out', `Recorded at ${data?.attendance?.checkOutTime || 'now'}`);
      if (onAttendanceUpdated) {
        onAttendanceUpdated(data?.attendance);
      }
    } catch (err) {
      toast.error('Check-out failed', err.message || 'Unable to check out');
    } finally {
      setActionLoading(false);
    }
  }

  const columns = [
    {
      key: 'date',
      header: 'Date',
      render: (row) => (
        <span className="tabular-nums" style={{ fontWeight: 500 }}>
          {formatUtcDate(row.date)}
        </span>
      ),
    },
    {
      key: 'checkInTime',
      header: 'Check In',
      render: (row) => (
        <span className="tabular-nums" style={{ color: 'var(--text-secondary)' }}>
          {row.checkInTime || '—'}
        </span>
      ),
    },
    {
      key: 'checkOutTime',
      header: 'Check Out',
      render: (row) => (
        <span className="tabular-nums" style={{ color: 'var(--text-secondary)' }}>
          {row.checkOutTime || '—'}
        </span>
      ),
    },
    {
      key: 'hours',
      header: 'Duration',
      align: 'right',
      render: (row) => {
        const hrs = parseHours(row.checkInTime, row.checkOutTime);
        return (
          <span className="tabular-nums" style={{ color: 'var(--text-secondary)' }}>
            {hrs !== null ? `${hrs}h` : '—'}
          </span>
        );
      },
    },
    {
      key: 'status',
      header: 'Status',
      render: (row) => <StatusBadge status={row.status} />,
    },
  ];

  const isCheckedIn = Boolean(todayRecord?.checkInTime);
  const isCheckedOut = Boolean(todayRecord?.checkOutTime);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: 20,
        }}
      >
        <section className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 18 }}>
          <div>
            <div className="card-header" style={{ marginBottom: 14 }}>
              <div>
                <h2 className="card-title" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <Clock size={17} style={{ color: 'var(--accent-primary)' }} />
                  <span>Today&apos;s Attendance</span>
                </h2>
                <p className="card-subtitle tabular-nums">{formatUtcDate(todayKey)}</p>
              </div>
              <StatusBadge
                status={todayRecord ? todayRecord.status : 'Not Checked In'}
                variant={todayRecord ? undefined : 'neutral'}
              />
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: 12,
                padding: 14,
                borderRadius: 'var(--radius-md)',
                backgroundColor: 'var(--bg-surface-alt)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <div>
                <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>Check-In Time</div>
                <div className="tabular-nums" style={{ fontSize: 18, fontWeight: 700, marginTop: 4 }}>
                  {todayRecord?.checkInTime || '--:--:--'}
                </div>
              </div>
              <div>
                <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>Check-Out Time</div>
                <div className="tabular-nums" style={{ fontSize: 18, fontWeight: 700, marginTop: 4 }}>
                  {todayRecord?.checkOutTime || '--:--:--'}
                </div>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 10 }}>
            {!isCheckedIn ? (
              <HoldActionButton
                className="btn btn-primary"
                icon={LogIn}
                label="Hold to Check In"
                holdingLabel="Holding to Check In..."
                loading={actionLoading}
                onComplete={handleCheckIn}
              />
            ) : !isCheckedOut ? (
              <HoldActionButton
                className="btn btn-secondary"
                icon={LogOut}
                label="Hold to Check Out"
                holdingLabel="Holding to Check Out..."
                loading={actionLoading}
                onComplete={handleCheckOut}
              />
            ) : (
              <div
                className="alert-banner success"
                style={{ width: '100%', justifyContent: 'center', fontWeight: 600 }}
              >
                Shift completed for today
              </div>
            )}
          </div>
        </section>

        <section className="card">
          <div className="card-header" style={{ marginBottom: 12 }}>
            <div>
              <h2 className="card-title">Weekly Hours</h2>
              <p className="card-subtitle">Last 7 days logged hours</p>
            </div>
          </div>
          <MiniChart
            data={weeklyChartData}
            type="bar"
            height={165}
            valueSuffix="h"
            emptyText="No attendance logged in the last 7 days"
          />
        </section>
      </div>

      <section className="card">
        <div className="card-header">
          <div>
            <h2 className="card-title">Attendance History</h2>
            <p className="card-subtitle">Your recorded daily check-in and check-out logs</p>
          </div>
        </div>
        <DataTable
          columns={columns}
          data={attendance}
          loading={loading}
          emptyMessage="No attendance records found."
        />
      </section>
    </div>
  );
}
