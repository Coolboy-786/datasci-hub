import { useState } from 'react';

export default function Footer() {
    const [email, setEmail] = useState('');
    const [subscribed, setSubscribed] = useState(false);

    const handleSubscribe = (e) => {
        e.preventDefault();
        if (email.trim()) {
            setSubscribed(true);
            setEmail('');
            setTimeout(() => setSubscribed(false), 3000);
        }
    };

    return (
        <footer
            className="mt-16 py-12 px-6"
            style={{ borderTop: '1px solid var(--border-color)', background: 'var(--bg-secondary)' }}
        >
            <div className="max-w-6xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                    {/* Brand */}
                    <div>
                        <div className="flex items-center gap-2.5 mb-3">
                            <img src={import.meta.env.BASE_URL + 'logo.svg'} alt="DataSci Hub" className="w-8 h-8" />
                            <span className="text-lg font-bold gradient-text">DataSci Hub</span>
                        </div>
                        <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                            The ultimate revision companion for Data Science & Analytics learners.
                            Cheatsheets, resources, quizzes, and more — all in one place.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider" style={{ color: 'var(--text-tertiary)' }}>
                            Quick Links
                        </h4>
                        <ul className="space-y-2.5">
                            {[
                                { label: 'Cheatsheets', href: '#/cheatsheets' },
                                { label: 'Resource Library', href: '#/resources' },
                                { label: 'Playground', href: '#/playground' },
                                { label: 'Revision Mode', href: '#/revision' },
                                { label: 'Blog', href: '#/blog' },
                            ].map(link => (
                                <li key={link.label}>
                                    <a
                                        href={link.href}
                                        className="text-sm transition-colors duration-200 hover:text-brand-500"
                                        style={{ color: 'var(--text-secondary)' }}
                                    >
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider" style={{ color: 'var(--text-tertiary)' }}>
                            Weekly Newsletter
                        </h4>
                        <p className="text-sm mb-4" style={{ color: 'var(--text-secondary)' }}>
                            Get curated DS/ML content delivered to your inbox every week.
                        </p>
                        <form onSubmit={handleSubscribe} className="flex gap-2">
                            <input
                                type="email"
                                placeholder="your@email.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="input-field flex-1 text-sm"
                                required
                            />
                            <button type="submit" className="btn-primary whitespace-nowrap text-sm">
                                {subscribed ? '✓ Done!' : 'Subscribe'}
                            </button>
                        </form>
                    </div>
                </div>

                <div
                    className="mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs"
                    style={{ borderTop: '1px solid var(--border-color)', color: 'var(--text-tertiary)' }}
                >
                    <span>© 2026 DataSci Hub. All rights reserved.</span>
                    <span>
                        Created with ❤️ by <strong className="font-semibold" style={{ color: 'var(--text-secondary)' }}>ESHAN KUMAR JAIN</strong>
                    </span>
                </div>
            </div>
        </footer>
    );
}
