import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  if (!isAuthenticated) return null;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navLinks = [
    { name: 'Overview', path: '/' },
    { name: 'Employees', path: '/employees' },
    { name: 'Departments', path: '/departments' },
    { name: 'Profile', path: '/profile' },
  ];

  const initials = user?.fullName
    ? user.fullName
        .split(' ')
        .map((n) => n[0])
        .slice(0, 2)
        .join('')
        .toUpperCase()
    : 'U';

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--color-border-subtle)] bg-[var(--color-canvas)]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--color-forest)] text-xs font-bold tracking-wider text-white shadow-sm">
            ET
          </span>
          <div className="leading-tight">
            <span className="block text-base font-bold tracking-tight text-[var(--color-ink)]">
              EmpTrack
            </span>
            <span className="block text-[10px] font-medium uppercase tracking-widest text-[var(--color-muted)]">
              Workforce Suite
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 rounded-full border border-[var(--color-border-subtle)] bg-white p-1 shadow-xs md:flex">
          {navLinks.map((link) => {
            const active =
              link.path === '/'
                ? location.pathname === '/'
                : location.pathname.startsWith(link.path);
            return (
              <Link
                key={link.path}
                to={link.path}
                className={`rounded-full px-4 py-1.5 text-sm font-medium transition-all ${
                  active
                    ? 'bg-[var(--color-forest)] text-white shadow-xs'
                    : 'text-[var(--color-muted)] hover:text-[var(--color-ink)]'
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            to="/profile"
            className="hidden items-center gap-2.5 rounded-full border border-[var(--color-border-subtle)] bg-white py-1 pl-1 pr-3 transition hover:border-[var(--color-forest)]/30 sm:flex"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--color-sage)] text-xs font-semibold text-[var(--color-forest)]">
              {initials}
            </span>
            <div className="text-left leading-tight">
              <p className="text-xs font-semibold text-[var(--color-ink)]">{user?.fullName}</p>
              <p className="text-[10px] font-medium text-[var(--color-terracotta)]">{user?.role}</p>
            </div>
          </Link>
          <button
            onClick={handleLogout}
            className="rounded-full border border-[var(--color-border-subtle)] bg-white px-3.5 py-1.5 text-xs font-semibold text-[var(--color-ink)] transition hover:bg-[var(--color-forest)] hover:text-white"
          >
            Sign out
          </button>
        </div>
      </div>

      <nav className="flex items-center gap-1 overflow-x-auto border-t border-[var(--color-border-subtle)] bg-white/70 px-4 py-2 md:hidden">
        {navLinks.map((link) => {
          const active =
            link.path === '/'
              ? location.pathname === '/'
              : location.pathname.startsWith(link.path);
          return (
            <Link
              key={link.path}
              to={link.path}
              className={`shrink-0 rounded-full px-3.5 py-1 text-xs font-medium transition ${
                active
                  ? 'bg-[var(--color-forest)] text-white'
                  : 'text-[var(--color-muted)] hover:bg-[var(--color-sage)]'
              }`}
            >
              {link.name}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}