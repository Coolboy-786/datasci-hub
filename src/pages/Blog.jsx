import { useState } from 'react';
import { blogPosts } from '../data/blogPosts';

export default function Blog() {
    const [selectedPost, setSelectedPost] = useState(null);
    const [showContribute, setShowContribute] = useState(false);

    if (selectedPost) {
        return <BlogPost post={selectedPost} onBack={() => setSelectedPost(null)} />;
    }

    return (
        <div className="animate-fade-in">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
                <div>
                    <h1 className="section-title">💬 Community & Updates</h1>
                    <p className="section-subtitle mb-0">Latest trends in ML/AI, tips, and community contributions.</p>
                </div>
                <button onClick={() => setShowContribute(!showContribute)} className="btn-secondary text-sm whitespace-nowrap">
                    ✍️ Contribute
                </button>
            </div>

            {/* Contribute Section */}
            {showContribute && (
                <div className="glass-card p-6 mb-8 animate-scale-in">
                    <h2 className="font-bold text-lg mb-3" style={{ color: 'var(--text-primary)' }}>📝 Contribute to DataSci Hub</h2>
                    <p className="text-sm mb-4" style={{ color: 'var(--text-secondary)' }}>
                        We welcome contributions! Here's how you can help:
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
                        <div className="p-4 rounded-xl" style={{ background: 'var(--bg-secondary)' }}>
                            <span className="text-2xl block mb-2">📋</span>
                            <h4 className="font-semibold text-sm mb-1" style={{ color: 'var(--text-primary)' }}>Cheatsheets</h4>
                            <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>Submit a new cheatsheet or improve existing ones.</p>
                        </div>
                        <div className="p-4 rounded-xl" style={{ background: 'var(--bg-secondary)' }}>
                            <span className="text-2xl block mb-2">📚</span>
                            <h4 className="font-semibold text-sm mb-1" style={{ color: 'var(--text-primary)' }}>Resources</h4>
                            <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>Suggest tutorials, papers, or courses to add.</p>
                        </div>
                        <div className="p-4 rounded-xl" style={{ background: 'var(--bg-secondary)' }}>
                            <span className="text-2xl block mb-2">✏️</span>
                            <h4 className="font-semibold text-sm mb-1" style={{ color: 'var(--text-primary)' }}>Blog Posts</h4>
                            <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>Write articles on ML/AI trends and techniques.</p>
                        </div>
                    </div>
                    <a
                        href="https://github.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary text-sm inline-flex items-center gap-2"
                    >
                        🔗 Open GitHub to Contribute
                    </a>
                </div>
            )}

            {/* Newsletter Banner */}
            <div className="glass-card p-6 mb-8 relative overflow-hidden">
                <div className="ambient-glow bg-brand-500" style={{ top: '-100px', right: '-100px', width: '200px', height: '200px' }} />
                <div className="relative z-10 flex flex-col sm:flex-row sm:items-center gap-4">
                    <div className="flex-1">
                        <h3 className="font-bold text-lg mb-1" style={{ color: 'var(--text-primary)' }}>📬 Weekly DS/ML Newsletter</h3>
                        <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                            Curated articles, tutorials, and industry news — every Sunday.
                        </p>
                    </div>
                    <div className="flex gap-2">
                        <input type="email" placeholder="your@email.com" className="input-field text-sm w-48" />
                        <button className="btn-primary text-sm whitespace-nowrap">Subscribe</button>
                    </div>
                </div>
            </div>

            {/* Blog Posts */}
            <div className="space-y-5">
                {blogPosts.map((post, i) => (
                    <button
                        key={post.id}
                        onClick={() => setSelectedPost(post)}
                        className="glass-card p-6 w-full text-left group block"
                        style={{ animationDelay: `${i * 60}ms`, animation: 'slide-up 0.4s ease-out both' }}
                    >
                        <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                            <div className="flex-1">
                                <div className="flex items-center gap-2 mb-2">
                                    <span className="tag tag-brand text-xs">{post.category}</span>
                                    <span className="text-xs" style={{ color: 'var(--text-tertiary)' }}>{post.readTime} read</span>
                                </div>
                                <h3 className="font-bold text-lg mb-2 group-hover:text-brand-500 transition-colors" style={{ color: 'var(--text-primary)' }}>
                                    {post.title}
                                </h3>
                                <p className="text-sm leading-relaxed mb-3" style={{ color: 'var(--text-secondary)' }}>
                                    {post.excerpt}
                                </p>
                                <div className="flex items-center gap-3">
                                    <span className="text-xs" style={{ color: 'var(--text-tertiary)' }}>{post.date}</span>
                                    <span className="text-xs" style={{ color: 'var(--text-tertiary)' }}>by {post.author}</span>
                                </div>
                            </div>
                            <div className="flex flex-wrap gap-1.5 sm:flex-col sm:items-end">
                                {post.tags.slice(0, 3).map(tag => (
                                    <span key={tag} className="tag text-xs">{tag}</span>
                                ))}
                            </div>
                        </div>
                    </button>
                ))}
            </div>
        </div>
    );
}

function BlogPost({ post, onBack }) {
    return (
        <div className="animate-fade-in max-w-3xl mx-auto">
            <button onClick={onBack} className="flex items-center gap-2 mb-6 text-sm font-medium hover:text-brand-500 transition-colors" style={{ color: 'var(--text-secondary)' }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="19" y1="12" x2="5" y2="12" /><polyline points="12 19 5 12 12 5" /></svg>
                Back to Blog
            </button>

            <article>
                <div className="flex items-center gap-2 mb-3">
                    <span className="tag tag-brand">{post.category}</span>
                    <span className="text-xs" style={{ color: 'var(--text-tertiary)' }}>{post.readTime} read</span>
                </div>

                <h1 className="text-3xl md:text-4xl font-extrabold mb-4 leading-tight" style={{ color: 'var(--text-primary)' }}>
                    {post.title}
                </h1>

                <div className="flex items-center gap-4 mb-8 pb-6" style={{ borderBottom: '1px solid var(--border-color)' }}>
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center text-white font-bold text-sm">
                        {post.author.charAt(0)}
                    </div>
                    <div>
                        <div className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>{post.author}</div>
                        <div className="text-xs" style={{ color: 'var(--text-tertiary)' }}>{post.date}</div>
                    </div>
                </div>

                <div className="prose max-w-none">
                    {post.content.split('\n\n').map((paragraph, i) => {
                        if (paragraph.startsWith('**') && paragraph.endsWith('**')) {
                            return <h3 key={i} className="text-lg font-bold mt-8 mb-3" style={{ color: 'var(--text-primary)' }}>{paragraph.replace(/\*\*/g, '')}</h3>;
                        }
                        if (paragraph.startsWith('- ')) {
                            return (
                                <ul key={i} className="space-y-1.5 mb-4 ml-4">
                                    {paragraph.split('\n').map((line, j) => (
                                        <li key={j} className="text-sm flex items-start gap-2" style={{ color: 'var(--text-secondary)' }}>
                                            <span className="text-brand-500 mt-1">•</span>
                                            <span dangerouslySetInnerHTML={{ __html: line.replace(/^- /, '').replace(/\*\*(.*?)\*\*/g, '<strong style="color: var(--text-primary)">$1</strong>') }} />
                                        </li>
                                    ))}
                                </ul>
                            );
                        }
                        if (/^\d+\./.test(paragraph)) {
                            return (
                                <ol key={i} className="space-y-1.5 mb-4 ml-4">
                                    {paragraph.split('\n').map((line, j) => (
                                        <li key={j} className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                                            <span dangerouslySetInnerHTML={{ __html: line.replace(/\*\*(.*?)\*\*/g, '<strong style="color: var(--text-primary)">$1</strong>') }} />
                                        </li>
                                    ))}
                                </ol>
                            );
                        }
                        return (
                            <p key={i} className="text-sm leading-relaxed mb-4" style={{ color: 'var(--text-secondary)' }}>
                                <span dangerouslySetInnerHTML={{ __html: paragraph.replace(/\*\*(.*?)\*\*/g, '<strong style="color: var(--text-primary)">$1</strong>') }} />
                            </p>
                        );
                    })}
                </div>

                <div className="flex flex-wrap gap-2 mt-8 pt-6" style={{ borderTop: '1px solid var(--border-color)' }}>
                    {post.tags.map(tag => (
                        <span key={tag} className="tag">{tag}</span>
                    ))}
                </div>
            </article>
        </div>
    );
}
