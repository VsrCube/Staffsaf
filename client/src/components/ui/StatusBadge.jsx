const STATUS_VARIANT_MAP = {
  approved: 'success',
  present: 'success',
  active: 'success',
  completed: 'success',
  pending: 'warning',
  'half day': 'warning',
  halfday: 'warning',
  rejected: 'danger',
  absent: 'danger',
  inactive: 'danger',
  hr: 'info',
  manager: 'info',
  employee: 'neutral',
  all: 'info',
  employees: 'neutral',
  managers: 'info',
};

export default function StatusBadge({ status, variant, children }) {
  const label = children ?? status ?? '—';
  const normalized = String(status || children || '').trim().toLowerCase();
  const resolvedVariant = variant || STATUS_VARIANT_MAP[normalized] || 'neutral';

  return (
    <span className={`status-badge ${resolvedVariant}`}>
      <span className="status-badge-dot" aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}
