import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';

const categories = [
    {
        title: 'Python',
        icon: '🐍',
        description: 'Core language, data structures, OOP, and essential libraries',
        color: 'from-blue-500 to-cyan-500',
        glow: 'rgba(59, 130, 246, 0.2)',
        link: '/cheatsheets',
        tags: ['NumPy', 'Pandas', 'Basics'],
    },
    {
        title: 'SQL',
        icon: '🗃️',
        description: 'Queries, joins, window functions, CTEs, and optimization',
        color: 'from-amber-500 to-orange-500',
        glow: 'rgba(245, 158, 11, 0.2)',
        link: '/cheatsheets',
        tags: ['Joins', 'Subqueries', 'Window'],
    },
    {
        title: 'Machine Learning',
        icon: '🤖',
        description: 'Algorithms, model evaluation, feature engineering, pipelines',
        color: 'from-emerald-500 to-green-500',
        glow: 'rgba(16, 185, 129, 0.2)',
        link: '/cheatsheets',
        tags: ['Regression', 'Trees', 'Ensemble'],
    },
    {
        title: 'AI & Deep Learning',
        icon: '🧠',
        description: 'Neural networks, CNNs, RNNs, Transformers, and architectures',
        color: 'from-purple-500 to-pink-500',
        glow: 'rgba(168, 85, 247, 0.2)',
        link: '/cheatsheets',
        tags: ['CNN', 'RNN', 'Transformers'],
    },
    {
        title: 'Visualization',
        icon: '📈',
        description: 'Matplotlib, Seaborn, Plotly — charts, plots, and dashboards',
        color: 'from-rose-500 to-red-500',
        glow: 'rgba(244, 63, 94, 0.2)',
        link: '/cheatsheets',
        tags: ['Matplotlib', 'Seaborn', 'Charts'],
    },
];

const stats = [
    { label: 'Cheatsheets', value: '8+', icon: '📋' },
    { label: 'Resources', value: '50+', icon: '📚' },
    { label: 'Quiz Questions', value: '40+', icon: '❓' },
    { label: 'Flashcards', value: '30+', icon: '🃏' },
];

const quickLinks = [
    { label: 'Start a Quiz', path: '/revision', icon: '🎯', desc: 'Test your knowledge' },
    { label: 'Open Playground', path: '/playground', icon: '🧪', desc: 'Run code snippets' },
    { label: 'Browse Resources', path: '/resources', icon: '🔍', desc: 'Curated tutorials' },
];

export default function Dashboard() {
    const { progress } = useApp();

    const totalBadges = progress.badges.length;
    const quizzesTaken = Object.keys(progress.quizScores).length;

    return (
        <div className="animate-fade-in">
            {/* Hero Section */}
            <section className="relative overflow-hidden rounded-3xl mb-10">
                <div className="hero-gradient absolute inset-0 opacity-90" />
                <div className="ambient-glow bg-white" style={{ top: '-100px', right: '-100px', opacity: '0.1' }} />
                <div className="relative z-10 px-8 py-14 md:px-14 md:py-20 text-white">
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-4 leading-tight">
                        Master Data Science
                        <br />
                        <span className="opacity-80">One Concept at a Time</span>
                    </h1>
                    <p className="text-lg md:text-xl opacity-80 max-w-2xl mb-8 leading-relaxed">
                        Your ultimate revision companion — cheatsheets, interactive practice,
                        curated resources, and quizzes for Python, SQL, ML, and AI.
                    </p>
                    <div className="flex flex-wrap gap-3">
                        <Link to="/cheatsheets" className="px-6 py-3 rounded-xl font-semibold text-sm bg-white text-gray-900 hover:bg-gray-100 transition-all duration-200 shadow-lg">
                            📋 Browse Cheatsheets
                        </Link>
                        <Link to="/revision" className="px-6 py-3 rounded-xl font-semibold text-sm bg-white/15 text-white border border-white/25 hover:bg-white/25 transition-all duration-200 backdrop-blur-sm">
                            🧠 Start Revision
                        </Link>
                    </div>
                </div>
            </section>

            {/* Stats */}
            <section className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
                {stats.map(stat => (
                    <div key={stat.label} className="glass-card p-5 text-center">
                        <span className="text-2xl block mb-2">{stat.icon}</span>
                        <div className="text-2xl font-bold gradient-text">{stat.value}</div>
                        <div className="text-xs mt-1" style={{ color: 'var(--text-secondary)' }}>{stat.label}</div>
                    </div>
                ))}
            </section>

            {/* Progress Summary */}
            {(totalBadges > 0 || quizzesTaken > 0) && (
                <section className="glass-card p-6 mb-10">
                    <h2 className="text-lg font-bold mb-3">📊 Your Progress</h2>
                    <div className="flex flex-wrap gap-6">
                        <div>
                            <span className="text-2xl font-bold text-brand-500">{quizzesTaken}</span>
                            <span className="text-sm ml-2" style={{ color: 'var(--text-secondary)' }}>Quizzes taken</span>
                        </div>
                        <div>
                            <span className="text-2xl font-bold text-accent-500">{totalBadges}</span>
                            <span className="text-sm ml-2" style={{ color: 'var(--text-secondary)' }}>Badges earned</span>
                        </div>
                        <div>
                            <span className="text-2xl font-bold text-warm-500">{progress.flashcardsReviewed.length}</span>
                            <span className="text-sm ml-2" style={{ color: 'var(--text-secondary)' }}>Cards reviewed</span>
                        </div>
                    </div>
                </section>
            )}

            {/* Category Cards */}
            <section className="mb-12">
                <h2 className="section-title">Explore by Topic</h2>
                <p className="section-subtitle">Dive into comprehensive resources across core data science domains</p>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {categories.map((cat, i) => (
                        <Link
                            key={cat.title}
                            to={cat.link}
                            className="glass-card group p-6 block"
                            style={{ animationDelay: `${i * 80}ms`, animation: 'slide-up 0.5s ease-out both' }}
                        >
                            <div
                                className={`w-12 h-12 rounded-xl bg-gradient-to-br ${cat.color} flex items-center justify-center text-2xl mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}
                            >
                                {cat.icon}
                            </div>
                            <h3 className="text-lg font-bold mb-2" style={{ color: 'var(--text-primary)' }}>
                                {cat.title}
                            </h3>
                            <p className="text-sm mb-4 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                                {cat.description}
                            </p>
                            <div className="flex flex-wrap gap-1.5">
                                {cat.tags.map(tag => (
                                    <span key={tag} className="tag text-xs">{tag}</span>
                                ))}
                            </div>
                        </Link>
                    ))}
                </div>
            </section>

            {/* Quick Actions */}
            <section className="mb-8">
                <h2 className="section-title">Quick Actions</h2>
                <p className="section-subtitle">Jump right in with these shortcuts</p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {quickLinks.map(link => (
                        <Link
                            key={link.label}
                            to={link.path}
                            className="glass-card p-5 flex items-center gap-4 group"
                        >
                            <span className="text-3xl group-hover:scale-110 transition-transform duration-300">
                                {link.icon}
                            </span>
                            <div>
                                <div className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>
                                    {link.label}
                                </div>
                                <div className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>
                                    {link.desc}
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>
        </div>
    );
}
