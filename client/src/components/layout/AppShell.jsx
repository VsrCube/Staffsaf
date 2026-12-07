import { useNavigate, useLocation, Link } from 'react-router-dom';
import { Sun, Moon, LogOut } from 'lucide-react';
import { useAuth, getRoleHome } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import StaffSafLogo from '../ui/StaffSafLogo';
import DefaultAvatar from '../ui/DefaultAvatar';

export default function AppShell({
  tabs = [],
  activeTab,
  onTabChange,
  children,
}) {
  const { user, logout } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const defaultRouteTabs = user
    ? [
        user.role === 'Employee' && { id: '/employee', label: 'Employee Portal', to: '/employee' },
        user.role === 'HR' && { id: '/hr', label: 'HR Workspace', to: '/hr' },
        user.role === 'Manager' && { id: '/manager', label: 'Manager Hub', to: '/manager' },
      ].filter(Boolean)
    : [];

  return (
    <div className="app-shell">
      <header className="top-nav-wrap">
        <nav className="top-nav" aria-label="Primary navigation">
          <Link to={user ? getRoleHome(user.role) : '/'} className="nav-brand">
            <StaffSafLogo size={28} />
            <span>StaffSaf</span>
          </Link>

          <div className="nav-tabs" role="tablist">
            {tabs.length > 0
              ? tabs.map((tab) => {
                  const Icon = tab.icon;
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`nav-tab${isActive ? ' active' : ''}`}
                      onClick={() => onTabChange?.(tab.id)}
                    >
                      {Icon && <Icon size={15} />}
                      <span>{tab.label}</span>
                    </button>
                  );
                })
              : defaultRouteTabs.map((item) => {
                  const isActive = location.pathname === item.to;
                  return (
                    <Link
                      key={item.id}
                      to={item.to}
                      className={`nav-tab${isActive ? ' active' : ''}`}
                    >
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
          </div>

          <div className="nav-actions">
            <button
              type="button"
              className="nav-icon-btn"
              onClick={toggleTheme}
              title={isDark ? 'Switch to Finnova Light' : 'Switch to Helios Dark'}
              aria-label="Toggle theme"
            >
              {isDark ? <Sun size={16} /> : <Moon size={16} />}
            </button>

            {user && (
              <>
                <div className="user-chip">
                  <DefaultAvatar role={user.role} name={user.name} size={28} />
                  <div className="user-chip-info">
                    <span className="user-chip-name">{user.name}</span>
                    <span className="user-chip-role">{user.role}</span>
                  </div>
                </div>

                <button
                  type="button"
                  className="nav-icon-btn"
                  onClick={handleLogout}
                  title="Sign out"
                  aria-label="Sign out"
                >
                  <LogOut size={15} />
                </button>
              </>
            )}
          </div>
        </nav>
      </header>

      <main className="page-container">{children}</main>
    </div>
  );
}
