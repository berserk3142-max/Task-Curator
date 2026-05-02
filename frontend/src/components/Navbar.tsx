import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const navLinks = [
  { to: '/dashboard', label: 'Daily Ledger', icon: 'grid_view' },
  { to: '/projects', label: 'Projects', icon: 'folder_open' },
];

const bottomNavLinks = [
  { to: '/settings', label: 'Settings', icon: 'settings' },
  { to: '/support', label: 'Support', icon: 'help_outline' },
];

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  function handleLogout() {
    logout();
    navigate('/login');
  }

  function handleNewEntry() {
    // Navigate to projects so user can pick a project and add a task
    navigate('/projects');
  }

  const initials = user?.name
    ?.split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2) || 'U';

  const allDesktopLinks = [...navLinks, ...bottomNavLinks];

  return (
    <>
      {/* ═══ Desktop Side Navigation ═══ */}
      <nav className="hidden md:flex flex-col h-screen w-64 border-r border-border bg-[var(--sidebar)] py-8 px-4 flex-shrink-0 sticky top-0 z-10">
        {/* Brand Header */}
        <div className="mb-10 px-4">
          <Link to="/dashboard" className="flex items-center gap-3 mb-1 hover:opacity-80 transition-opacity">
            <div className="w-9 h-9 bg-primary text-primary-foreground flex items-center justify-center font-serif font-bold text-lg">
              T
            </div>
            <div>
              <h2 className="text-lg font-bold text-primary font-serif tracking-tight">TaskFlow</h2>
              <p className="label-caps text-muted-foreground text-[10px]">Task Curator</p>
            </div>
          </Link>
        </div>

        {/* Main Navigation Links */}
        <div className="flex-grow space-y-1">
          {navLinks.map((link) => {
            const isActive =
              location.pathname === link.to ||
              location.pathname.startsWith(link.to + '/');
            return (
              <Link
                key={link.to}
                to={link.to}
                className={`flex items-center gap-4 px-4 py-3 label-caps tracking-widest transition-all duration-300 ease-in-out ${
                  isActive
                    ? 'bg-accent text-primary font-bold border-l-2 border-primary'
                    : 'text-muted-foreground hover:bg-accent/50'
                }`}
              >
                <span
                  className="material-symbols-outlined text-[20px]"
                  style={{
                    fontVariationSettings: isActive ? "'FILL' 1" : "'FILL' 0",
                  }}
                >
                  {link.icon}
                </span>
                {link.label}
              </Link>
            );
          })}
        </div>

        {/* New Entry Button */}
        <div className="mb-6 px-4">
          <button
            onClick={handleNewEntry}
            className="w-full py-3 bg-primary text-primary-foreground font-sans text-sm font-semibold hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
          >
            <span className="material-symbols-outlined text-[18px]">add</span>
            New Entry
          </button>
        </div>

        {/* Bottom Links — Settings & Support */}
        <div className="mt-auto space-y-1 pt-6 hairline-t">
          {bottomNavLinks.map((link) => {
            const isActive = location.pathname === link.to;
            return (
              <Link
                key={link.to}
                to={link.to}
                className={`w-full flex items-center gap-4 px-4 py-2 label-caps tracking-widest transition-all duration-300 ${
                  isActive
                    ? 'bg-accent text-primary font-bold border-l-2 border-primary'
                    : 'text-muted-foreground hover:bg-accent/50'
                }`}
              >
                <span
                  className="material-symbols-outlined text-[18px]"
                  style={{
                    fontVariationSettings: isActive ? "'FILL' 1" : "'FILL' 0",
                  }}
                >
                  {link.icon}
                </span>
                {link.label}
              </Link>
            );
          })}

          {/* User Info + Logout */}
          <div className="mt-4 pt-4 hairline-t flex items-center justify-between px-4">
            <Link to="/settings" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
              <div className="w-8 h-8 bg-accent text-primary flex items-center justify-center font-serif font-bold text-xs border border-border">
                {initials}
              </div>
              <div>
                <p className="text-xs font-semibold text-foreground truncate max-w-[100px]">{user?.name}</p>
                <p className="text-[10px] text-muted-foreground truncate max-w-[100px]">{user?.email}</p>
              </div>
            </Link>
            <button
              onClick={handleLogout}
              className="text-muted-foreground hover:text-destructive transition-colors"
              title="Log out"
            >
              <span className="material-symbols-outlined text-[18px]">logout</span>
            </button>
          </div>
        </div>
      </nav>

      {/* ═══ Mobile Top App Bar ═══ */}
      <header className="md:hidden flex justify-between items-center w-full px-6 py-4 bg-[var(--sidebar)] border-b border-border fixed top-0 z-50">
        <Link to="/dashboard" className="font-serif text-xl font-bold tracking-tighter text-primary">
          TaskFlow
        </Link>
        <div className="flex items-center gap-3">
          <Link
            to="/settings"
            className="w-7 h-7 bg-accent text-primary flex items-center justify-center font-serif font-bold text-[10px] border border-border"
          >
            {initials}
          </Link>
          <button
            onClick={handleLogout}
            className="text-muted-foreground hover:text-destructive transition-colors"
          >
            <span className="material-symbols-outlined text-[20px]">logout</span>
          </button>
        </div>
      </header>

      {/* ═══ Mobile Bottom Navigation ═══ */}
      <nav className="md:hidden fixed bottom-0 w-full bg-[var(--sidebar)] flex justify-around items-center h-14 z-50 border-t border-border">
        {[...navLinks, { to: '/settings', label: 'Settings', icon: 'settings' }].map((link) => {
          const isActive =
            location.pathname === link.to ||
            location.pathname.startsWith(link.to + '/');
          return (
            <Link
              key={link.to}
              to={link.to}
              className={`flex flex-col items-center justify-center w-full h-full transition-colors ${
                isActive
                  ? 'text-primary border-t-2 border-primary'
                  : 'text-muted-foreground hover:text-primary'
              }`}
            >
              <span
                className="material-symbols-outlined text-[22px]"
                style={{
                  fontVariationSettings: isActive ? "'FILL' 1" : "'FILL' 0",
                }}
              >
                {link.icon}
              </span>
              <span className="text-[9px] font-semibold mt-0.5 tracking-wider uppercase">
                {link.label}
              </span>
            </Link>
          );
        })}
      </nav>
    </>
  );
}
