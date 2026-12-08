import { useMemo, useState } from 'react';
import { Plus, Pencil, Trash2, Calendar, User, Users } from '../ui/AnimatedIcons';
import { api } from '../../api/client';
import ModalDrawer from '../ui/ModalDrawer';
import { useToast } from '../ui/Toast';

const EMPTY_FORM = {
  title: '',
  date: new Date().toISOString().slice(0, 10),
  trainer: '',
  description: '',
  assignedTo: [],
};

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

export default function TrainingManagement({
  trainings = [],
  employees = [],
  loading = false,
  onRefresh,
}) {
  const toast = useToast();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editingTraining, setEditingTraining] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [formError, setFormError] = useState('');
  const [saving, setSaving] = useState(false);

  const [deletingTraining, setDeletingTraining] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const assignableUsers = useMemo(() => {
    return employees
      .map((emp) => ({
        userId: emp.user?._id || (typeof emp.user === 'string' ? emp.user : null),
        name: emp.name,
        department: emp.department,
        position: emp.position,
      }))
      .filter((item) => Boolean(item.userId));
  }, [employees]);

  const openCreate = () => {
    setEditingTraining(null);
    setForm(EMPTY_FORM);
    setFormError('');
    setDrawerOpen(true);
  };

  const openEdit = (training) => {
    setEditingTraining(training);
    const assignedIds = Array.isArray(training.assignedTo)
      ? training.assignedTo.map((u) => (typeof u === 'string' ? u : u._id)).filter(Boolean)
      : [];

    setForm({
      title: training.title || '',
      date: training.date ? new Date(training.date).toISOString().slice(0, 10) : '',
      trainer: training.trainer || '',
      description: training.description || '',
      assignedTo: assignedIds,
    });
    setFormError('');
    setDrawerOpen(true);
  };

  const toggleAssignee = (userId) => {
    setForm((prev) => {
      const exists = prev.assignedTo.includes(userId);
      return {
        ...prev,
        assignedTo: exists
          ? prev.assignedTo.filter((id) => id !== userId)
          : [...prev.assignedTo, userId],
      };
    });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setFormError('');

    if (!form.title.trim() || !form.date || !form.description.trim()) {
      setFormError('Title, date, and description are required.');
      return;
    }

    setSaving(true);
    try {
      const payload = {
        title: form.title.trim(),
        date: form.date,
        trainer: form.trainer.trim() || 'TBD',
        description: form.description.trim(),
        assignedTo: form.assignedTo,
      };

      if (editingTraining) {
        await api.put(`/trainings/${editingTraining._id}`, payload);
        toast.success('Training updated', `${payload.title} has been updated.`);
      } else {
        await api.post('/trainings', payload);
        toast.success('Training created', `${payload.title} has been scheduled.`);
      }

      setDrawerOpen(false);
      await onRefresh?.();
    } catch (err) {
      setFormError(err.message || 'Failed to save training program.');
    } finally {
      setSaving(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deletingTraining) return;
    setDeleting(true);
    try {
      await api.del(`/trainings/${deletingTraining._id}`);
      toast.success('Training deleted', `${deletingTraining.title} was removed.`);
      setDeletingTraining(null);
      await onRefresh?.();
    } catch (err) {
      toast.error('Delete failed', err.message || 'Could not delete training.');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div
        className="card"
        style={{
          padding: '14px 16px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
          flexWrap: 'wrap',
        }}
      >
        <div>
          <h3 className="card-title">Training & Development Programs</h3>
          <p className="card-subtitle">
            Schedule workshops and assign team members.
          </p>
        </div>

        <button type="button" className="btn btn-primary" onClick={openCreate}>
          <Plus size={16} />
          New Training
        </button>
      </div>

      {loading ? (
        <div className="card" style={{ padding: 36, textAlign: 'center', color: 'var(--text-muted)' }}>
          Loading training programs...
        </div>
      ) : trainings.length === 0 ? (
        <div className="card" style={{ padding: 36, textAlign: 'center', color: 'var(--text-muted)' }}>
          No training programs scheduled yet. Create one to get started.
        </div>
      ) : (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
            gap: 16,
          }}
        >
          {trainings.map((training) => {
            const assignees = Array.isArray(training.assignedTo)
              ? training.assignedTo
              : [];

            return (
              <article
                key={training._id}
                className="card"
                style={{ display: 'flex', flexDirection: 'column', gap: 12 }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    justifyContent: 'space-between',
                    gap: 10,
                  }}
                >
                  <h3 style={{ fontSize: 16, fontWeight: 600 }}>{training.title}</h3>
                  <div style={{ display: 'inline-flex', gap: 6, flexShrink: 0 }}>
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() => openEdit(training)}
                      aria-label={`Edit ${training.title}`}
                    >
                      <Pencil size={13} />
                    </button>
                    <button
                      type="button"
                      className="btn btn-danger btn-sm"
                      onClick={() => setDeletingTraining(training)}
                      aria-label={`Delete ${training.title}`}
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>

                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: 14,
                    fontSize: 12.5,
                    color: 'var(--text-secondary)',
                  }}
                >
                  <span
                    className="tabular-nums"
                    style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}
                  >
                    <Calendar size={14} />
                    {formatDate(training.date)}
                  </span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                    <User size={14} />
                    {training.trainer || 'TBD'}
                  </span>
                </div>

                <p
                  style={{
                    fontSize: 13.5,
                    color: 'var(--text-secondary)',
                    lineHeight: 1.55,
                    flex: 1,
                  }}
                >
                  {training.description}
                </p>

                <div
                  style={{
                    paddingTop: 10,
                    borderTop: '1px solid var(--border-subtle)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 6,
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 6,
                      fontSize: 12,
                      color: 'var(--text-muted)',
                    }}
                  >
                    <Users size={13} />
                    <span>
                      {assignees.length === 0
                        ? 'Open to all employees'
                        : `Assigned to ${assignees.length} employee(s)`}
                    </span>
                  </div>

                  {assignees.length > 0 && (
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                      {assignees.map((u) => (
                        <span
                          key={u._id || u}
                          style={{
                            fontSize: 11.5,
                            padding: '2px 8px',
                            borderRadius: 'var(--radius-pill)',
                            background: 'var(--bg-surface-alt)',
                            border: '1px solid var(--border-subtle)',
                            color: 'var(--text-primary)',
                          }}
                        >
                          {u.name || 'Employee'}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}

      <ModalDrawer
        open={drawerOpen}
        onClose={() => !saving && setDrawerOpen(false)}
        variant="drawer"
        title={editingTraining ? 'Edit Training Program' : 'Create Training Program'}
        subtitle="Configure session details and assign team members."
        footer={
          <>
            <button
              type="button"
              className="btn btn-secondary"
              disabled={saving}
              onClick={() => setDrawerOpen(false)}
            >
              Cancel
            </button>
            <button
              type="submit"
              form="training-form"
              className="btn btn-primary"
              disabled={saving}
            >
              {saving
                ? 'Saving...'
                : editingTraining
                  ? 'Save Changes'
                  : 'Create Training'}
            </button>
          </>
        }
      >
        <form
          id="training-form"
          onSubmit={handleSave}
          style={{ display: 'flex', flexDirection: 'column', gap: 14 }}
        >
          {formError && <div className="alert-banner error">{formError}</div>}

          <div className="form-group">
            <label className="form-label" htmlFor="tr-title">
              Program Title *
            </label>
            <input
              id="tr-title"
              type="text"
              className="form-input"
              placeholder="e.g. Security & Compliance Workshop"
              value={form.title}
              onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
              required
            />
          </div>

          <div className="form-grid">
            <div className="form-group">
              <label className="form-label" htmlFor="tr-date">
                Session Date *
              </label>
              <input
                id="tr-date"
                type="date"
                className="form-input tabular-nums"
                value={form.date}
                onChange={(e) => setForm((p) => ({ ...p, date: e.target.value }))}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="tr-trainer">
                Trainer
              </label>
              <input
                id="tr-trainer"
                type="text"
                className="form-input"
                placeholder="e.g. Priya Nair (or TBD)"
                value={form.trainer}
                onChange={(e) => setForm((p) => ({ ...p, trainer: e.target.value }))}
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="tr-desc">
              Description *
            </label>
            <textarea
              id="tr-desc"
              className="form-textarea"
              placeholder="Objectives, agenda, and prerequisites..."
              value={form.description}
              onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
              required
            />
          </div>

          <div className="form-group">
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <label className="form-label">
                Assign Employees ({form.assignedTo.length} selected)
              </label>
              {form.assignedTo.length > 0 && (
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() => setForm((p) => ({ ...p, assignedTo: [] }))}
                >
                  Clear
                </button>
              )}
            </div>
            <p style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 4 }}>
              Leave empty to make this training visible to all employees.
            </p>

            <div
              style={{
                maxHeight: 220,
                overflowY: 'auto',
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-md)',
                background: 'var(--bg-surface-alt)',
                padding: 8,
                display: 'flex',
                flexDirection: 'column',
                gap: 4,
              }}
            >
              {assignableUsers.length === 0 ? (
                <div style={{ padding: 12, fontSize: 12.5, color: 'var(--text-muted)' }}>
                  No employees available to assign.
                </div>
              ) : (
                assignableUsers.map((emp) => {
                  const checked = form.assignedTo.includes(emp.userId);
                  return (
                    <label
                      key={emp.userId}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 10,
                        padding: '7px 10px',
                        borderRadius: 'var(--radius-sm)',
                        cursor: 'pointer',
                        background: checked ? 'var(--accent-primary-soft)' : 'transparent',
                      }}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleAssignee(emp.userId)}
                      />
                      <div style={{ minWidth: 0 }}>
                        <div style={{ fontSize: 13, fontWeight: 600 }}>{emp.name}</div>
                        <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>
                          {emp.department} · {emp.position}
                        </div>
                      </div>
                    </label>
                  );
                })
              )}
            </div>
          </div>
        </form>
      </ModalDrawer>

      <ModalDrawer
        open={Boolean(deletingTraining)}
        onClose={() => !deleting && setDeletingTraining(null)}
        variant="modal"
        maxWidth={420}
        title="Delete Training Program"
        subtitle="This action permanently removes the training session."
        footer={
          <>
            <button
              type="button"
              className="btn btn-secondary"
              disabled={deleting}
              onClick={() => setDeletingTraining(null)}
            >
              Cancel
            </button>
            <button
              type="button"
              className="btn btn-danger"
              disabled={deleting}
              onClick={handleConfirmDelete}
            >
              {deleting ? 'Deleting...' : 'Delete Training'}
            </button>
          </>
        }
      >
        <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', lineHeight: 1.55 }}>
          Are you sure you want to delete{' '}
          <strong style={{ color: 'var(--text-primary)' }}>
            {deletingTraining?.title}
          </strong>
          ?
        </p>
      </ModalDrawer>
    </div>
  );
}
