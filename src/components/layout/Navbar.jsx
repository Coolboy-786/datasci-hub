import { useApp } from '../../context/AppContext';
import { useNavigate, Link } from 'react-router-dom';

export default function Navbar() {
    const { theme, toggleTheme, searchQuery, setSearchQuery, setSidebarOpen, user, logout } = useApp();
    const navigate = useNavigate();

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            navigate(`/resources?q=${encodeURIComponent(searchQuery.trim())}`);
        }
    };

    return (
        <header
            className="fixed top-0 left-0 right-0 z-40 h-16 flex items-center px-4 lg:px-6"
            style={{
                background: theme === 'dark'
                    ? 'rgba(15, 23, 42, 0.85)'
                    : 'rgba(248, 250, 252, 0.85)',
                backdropFilter: 'blur(16px)',
                WebkitBackdropFilter: 'blur(16px)',
                borderBottom: '1px solid var(--border-color)',
            }}
        >
            {/* Hamburger */}
            <button
                onClick={() => setSidebarOpen(prev => !prev)}
                className="lg:hidden p-2 rounded-lg hover:bg-black/5 dark:hover:bg-white/5 mr-2 transition-colors"
                aria-label="Toggle sidebar"
            >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <line x1="3" y1="6" x2="21" y2="6" />
                    <line x1="3" y1="12" x2="21" y2="12" />
                    <line x1="3" y1="18" x2="21" y2="18" />
                </svg>
            </button>

            {/* Logo */}
            <Link to="/" className="flex items-center gap-2.5 mr-6 group">
                <img
                    src={import.meta.env.BASE_URL + 'logo.svg'}
                    alt="DataSci Hub"
                    className="w-9 h-9 group-hover:scale-110 transition-transform duration-300"
                />
                <span className="text-lg font-bold tracking-tight hidden sm:block gradient-text">
                    DataSci Hub
                </span>
            </Link>

            {/* Search */}
            <form onSubmit={handleSearch} className="flex-1 max-w-lg mx-auto relative">
                <div className="relative">
                    <svg
                        className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4"
                        style={{ color: 'var(--text-tertiary)' }}
                        fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"
                    >
                        <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
                    </svg>
                    <input
                        type="text"
                        placeholder="Search resources, cheatsheets..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="input-field pl-10 pr-4 py-2 text-sm"
                    />
                </div>
            </form>

            {/* Right side */}
            <div className="flex items-center gap-2 ml-4">
                {/* Theme toggle */}
                <button
                    onClick={toggleTheme}
                    className="p-2.5 rounded-xl transition-all duration-200 hover:bg-black/5 dark:hover:bg-white/5"
                    aria-label="Toggle theme"
                >
                    <span className="text-xl">{theme === 'dark' ? '☀️' : '🌙'}</span>
                </button>

                {/* Auth */}
                {user ? (
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-brand-400 to-accent-500 flex items-center justify-center text-white text-xs font-bold">
                            {user.name?.charAt(0)?.toUpperCase() || 'U'}
                        </div>
                        <button
                            onClick={logout}
                            className="hidden sm:block text-xs font-medium px-3 py-1.5 rounded-lg hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
                            style={{ color: 'var(--text-secondary)' }}
                        >
                            Sign Out
                        </button>
                    </div>
                ) : (
                    <div className="flex items-center gap-2">
                        <Link
                            to="/login"
                            className="text-sm font-medium px-3 py-1.5 rounded-lg hover:bg-black/5 dark:hover:bg-white/5 transition-colors hidden sm:block"
                            style={{ color: 'var(--text-secondary)' }}
                        >
                            Sign In
                        </Link>
                        <Link
                            to="/signup"
                            className="btn-primary text-xs py-1.5 px-4"
                        >
                            Sign Up
                        </Link>
                    </div>
                )}
            </div>
        </header>
    );
}
