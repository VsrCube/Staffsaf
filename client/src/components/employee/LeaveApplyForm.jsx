import { useState } from 'react';
import { AlertCircle, CalendarPlus } from '../ui/AnimatedIcons';
import { api } from '../../api/client';
import { useToast } from '../ui/Toast';

export default function LeaveApplyForm({ onSuccess }) {
  const toast = useToast();
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [reason, setReason] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');

    if (!startDate || !endDate || !reason.trim()) {
      setError('Start date, end date, and reason are all required.');
      return;
    }

    if (new Date(endDate) < new Date(startDate)) {
      setError('End date cannot be earlier than start date.');
      return;
    }

    setSubmitting(true);
    try {
      const data = await api.post('/leaves', {
        startDate,
        endDate,
        reason: reason.trim(),
      });
      toast.success('Leave submitted', 'Your leave request has been sent for review.');
      setStartDate('');
      setEndDate('');
      setReason('');
      if (onSuccess && data?.leave) {
        onSuccess(data.leave);
      }
    } catch (err) {
      setError(err.message || 'Failed to submit leave request.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="card">
      <div className="card-header">
        <div>
          <h2 className="card-title" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <CalendarPlus size={17} style={{ color: 'var(--accent-primary)' }} />
            <span>Request Time Off</span>
          </h2>
          <p className="card-subtitle">Submit a leave application for HR or Manager approval</p>
        </div>
      </div>

      {error && (
        <div className="alert-banner error" role="alert" style={{ marginBottom: 16 }}>
          <AlertCircle size={16} style={{ flexShrink: 0, marginTop: 1 }} />
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div className="form-grid" style={{ gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <div className="form-group">
            <label className="form-label" htmlFor="leave-start-date">
              Start Date
            </label>
            <input
              id="leave-start-date"
              type="date"
              className="form-input tabular-nums"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="leave-end-date">
              End Date
            </label>
            <input
              id="leave-end-date"
              type="date"
              className="form-input tabular-nums"
              value={endDate}
              min={startDate || undefined}
              onChange={(e) => setEndDate(e.target.value)}
              required
            />
          </div>
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="leave-reason">
            Reason
          </label>
          <textarea
            id="leave-reason"
            className="form-textarea"
            rows={3}
            placeholder="Briefly describe the reason for your leave..."
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            required
          />
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 4 }}>
          <button type="submit" className="btn btn-primary" disabled={submitting}>
            <CalendarPlus size={15} />
            <span>{submitting ? 'Submitting...' : 'Submit Leave Request'}</span>
          </button>
        </div>
      </form>
    </section>
  );
}
