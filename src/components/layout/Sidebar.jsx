import { NavLink } from 'react-router-dom';
import { useApp } from '../../context/AppContext';

const navItems = [
    { path: '/', label: 'Dashboard', icon: '🏠' },
    { path: '/cheatsheets', label: 'Cheatsheets', icon: '📋' },
    { path: '/resources', label: 'Resources', icon: '📚' },
    { path: '/playground', label: 'Playground', icon: '🧪' },
    { path: '/revision', label: 'Revision', icon: '🧠' },
    { path: '/blog', label: 'Community', icon: '💬' },
];

export default function Sidebar() {
    const { sidebarOpen, setSidebarOpen } = useApp();

    return (
        <>
            {/* Overlay for mobile */}
            {sidebarOpen && (
                <div
                    className="fixed inset-0 z-40 lg:hidden"
                    style={{ background: 'var(--overlay)' }}
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            <aside
                className={`
                    fixed top-0 left-0 z-50 h-full w-64 pt-20 pb-6 px-4
                    flex flex-col transition-transform duration-300 ease-out
                    lg:translate-x-0 lg:z-30
                    ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
                `}
                style={{
                    background: 'var(--sidebar-bg)',
                    borderRight: '1px solid var(--border-color)',
                }}
            >
                {/* Nav Links */}
                <nav className="flex-1 space-y-1 mt-2">
                    {navItems.map(item => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            onClick={() => setSidebarOpen(false)}
                            className={({ isActive }) => `
                                flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium
                                transition-all duration-200
                                ${isActive
                                    ? 'bg-brand-500/10 text-brand-600 dark:text-brand-400'
                                    : 'hover:bg-black/5 dark:hover:bg-white/5'
                                }
                            `}
                            style={({ isActive }) => ({
                                color: isActive ? undefined : 'var(--text-secondary)',
                            })}
                        >
                            <span className="text-lg">{item.icon}</span>
                            <span>{item.label}</span>
                        </NavLink>
                    ))}
                </nav>

                {/* Bottom section */}
                <div className="pt-4 mt-auto" style={{ borderTop: '1px solid var(--border-color)' }}>
                    <div className="px-4 py-3 rounded-xl" style={{ background: 'var(--bg-secondary)' }}>
                        <p className="text-xs font-semibold mb-1" style={{ color: 'var(--text-secondary)' }}>
                            DataSci Hub v1.0
                        </p>
                        <p className="text-xs" style={{ color: 'var(--text-tertiary)' }}>
                            Your revision companion
                        </p>
                    </div>
                </div>
            </aside>
        </>
    );
}
