import { createContext, useContext, useState, useCallback } from 'react';
import { CheckCircle2, AlertCircle, Info, X } from './AnimatedIcons';

const ToastContext = createContext(null);

let toastSeq = 0;

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const dismiss = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const toast = useCallback(
    ({ title, description, type = 'info', duration = 3800 }) => {
      const id = ++toastSeq;
      setToasts((prev) => [...prev, { id, title, description, type }]);
      if (duration > 0) {
        setTimeout(() => {
          dismiss(id);
        }, duration);
      }
      return id;
    },
    [dismiss]
  );

  const success = useCallback(
    (title, description) => toast({ title, description, type: 'success' }),
    [toast]
  );

  const error = useCallback(
    (title, description) => toast({ title, description, type: 'error' }),
    [toast]
  );

  const info = useCallback(
    (title, description) => toast({ title, description, type: 'info' }),
    [toast]
  );

  return (
    <ToastContext.Provider value={{ toast, success, error, info, dismiss }}>
      {children}
      <div className="toast-viewport" aria-live="polite">
        {toasts.map((item) => {
          const Icon =
            item.type === 'success'
              ? CheckCircle2
              : item.type === 'error'
                ? AlertCircle
                : Info;
          const iconColor =
            item.type === 'success'
              ? 'var(--status-success-text)'
              : item.type === 'error'
                ? 'var(--status-danger-text)'
                : 'var(--accent-primary)';

          return (
            <div key={item.id} className={`toast-item ${item.type}`}>
              <Icon size={18} style={{ color: iconColor, flexShrink: 0, marginTop: 1 }} />
              <div className="toast-content">
                {item.title && <div className="toast-title">{item.title}</div>}
                {item.description && <div className="toast-desc">{item.description}</div>}
              </div>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                style={{ padding: 2 }}
                onClick={() => dismiss(item.id)}
                aria-label="Dismiss notification"
              >
                <X size={14} />
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return ctx;
}
