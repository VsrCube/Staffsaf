import { Calendar, GraduationCap, Megaphone, User } from '../ui/AnimatedIcons';
import StatusBadge from '../ui/StatusBadge';

function formatDate(dateStr) {
  if (!dateStr) return '—';
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export default function AnnouncementsFeed({
  announcements = [],
  trainings = [],
  loading = false,
}) {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
        gap: 20,
        alignItems: 'start',
      }}
    >
      <section className="card">
        <div className="card-header">
          <div>
            <h2 className="card-title" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Megaphone size={17} style={{ color: 'var(--accent-primary)' }} />
              <span>Company Announcements</span>
            </h2>
            <p className="card-subtitle">Updates relevant to your role and organization</p>
          </div>
          <span
            className="tabular-nums"
            style={{
              fontSize: 12,
              fontWeight: 600,
              color: 'var(--text-secondary)',
              backgroundColor: 'var(--bg-surface-alt)',
              padding: '4px 10px',
              borderRadius: 'var(--radius-pill)',
            }}
          >
            {announcements.length}
          </span>
        </div>

        {loading ? (
          <div style={{ color: 'var(--text-muted)', padding: '20px 0', fontSize: 13.5 }}>
            Loading announcements...
          </div>
        ) : announcements.length === 0 ? (
          <div style={{ color: 'var(--text-muted)', padding: '20px 0', fontSize: 13.5 }}>
            No announcements at this time.
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {announcements.map((item) => (
              <article
                key={item._id}
                style={{
                  padding: 16,
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: 'var(--bg-surface-alt)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    justifyContent: 'space-between',
                    gap: 12,
                    marginBottom: 8,
                  }}
                >
                  <h3 style={{ fontSize: 15, fontWeight: 600 }}>{item.title}</h3>
                  <StatusBadge status={item.targetAudience || 'All'} />
                </div>
                <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', lineHeight: 1.55, marginBottom: 12 }}>
                  {item.message}
                </p>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    fontSize: 12,
                    color: 'var(--text-muted)',
                  }}
                >
                  <span>Posted by {item.createdBy?.name || 'HR Team'}</span>
                  <span className="tabular-nums">{formatDate(item.createdAt)}</span>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="card">
        <div className="card-header">
          <div>
            <h2 className="card-title" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <GraduationCap size={17} style={{ color: 'var(--accent-primary)' }} />
              <span>Assigned Trainings</span>
            </h2>
            <p className="card-subtitle">Scheduled learning sessions and workshops</p>
          </div>
          <span
            className="tabular-nums"
            style={{
              fontSize: 12,
              fontWeight: 600,
              color: 'var(--text-secondary)',
              backgroundColor: 'var(--bg-surface-alt)',
              padding: '4px 10px',
              borderRadius: 'var(--radius-pill)',
            }}
          >
            {trainings.length}
          </span>
        </div>

        {loading ? (
          <div style={{ color: 'var(--text-muted)', padding: '20px 0', fontSize: 13.5 }}>
            Loading trainings...
          </div>
        ) : trainings.length === 0 ? (
          <div style={{ color: 'var(--text-muted)', padding: '20px 0', fontSize: 13.5 }}>
            No trainings assigned yet.
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {trainings.map((training) => {
              const isOpenAll = !training.assignedTo || training.assignedTo.length === 0;
              return (
                <article
                  key={training._id}
                  style={{
                    padding: 16,
                    borderRadius: 'var(--radius-md)',
                    backgroundColor: 'var(--bg-surface-alt)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      justifyContent: 'space-between',
                      gap: 12,
                      marginBottom: 8,
                    }}
                  >
                    <h3 style={{ fontSize: 15, fontWeight: 600 }}>{training.title}</h3>
                    <StatusBadge
                      status={isOpenAll ? 'All' : 'Assigned'}
                      variant={isOpenAll ? 'neutral' : 'info'}
                    />
                  </div>
                  <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', lineHeight: 1.55, marginBottom: 12 }}>
                    {training.description}
                  </p>
                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      alignItems: 'center',
                      gap: 16,
                      fontSize: 12,
                      color: 'var(--text-muted)',
                    }}
                  >
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                      <Calendar size={13} />
                      <span className="tabular-nums">{formatDate(training.date)}</span>
                    </span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                      <User size={13} />
                      <span>Trainer: {training.trainer || 'TBD'}</span>
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
