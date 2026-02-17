import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { resources, allTags, allCategories, allLevels, allTypes } from '../data/resources';
import { useApp } from '../context/AppContext';

export default function ResourceLibrary() {
    const { searchQuery } = useApp();
    const [searchParams] = useSearchParams();
    const [query, setQuery] = useState(searchParams.get('q') || searchQuery || '');
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [selectedLevel, setSelectedLevel] = useState('All');
    const [selectedType, setSelectedType] = useState('All');
    const [selectedTags, setSelectedTags] = useState([]);

    useEffect(() => {
        const q = searchParams.get('q');
        if (q) setQuery(q);
    }, [searchParams]);

    const filtered = resources.filter(r => {
        const matchesQuery = !query ||
            r.title.toLowerCase().includes(query.toLowerCase()) ||
            r.desc.toLowerCase().includes(query.toLowerCase()) ||
            r.tags.some(t => t.toLowerCase().includes(query.toLowerCase()));
        const matchesCat = selectedCategory === 'All' || r.category === selectedCategory;
        const matchesLevel = selectedLevel === 'All' || r.level === selectedLevel;
        const matchesType = selectedType === 'All' || r.type === selectedType;
        const matchesTags = selectedTags.length === 0 || selectedTags.every(t => r.tags.includes(t));
        return matchesQuery && matchesCat && matchesLevel && matchesType && matchesTags;
    });

    const toggleTag = (tag) => {
        setSelectedTags(prev =>
            prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
        );
    };

    const levelColors = {
        beginner: 'tag-accent',
        intermediate: 'tag-brand',
        advanced: 'tag-warm',
    };

    return (
        <div className="animate-fade-in">
            <h1 className="section-title">📚 Resource Library</h1>
            <p className="section-subtitle">
                Curated tutorials, documentation, courses, and papers for every skill level.
            </p>

            {/* Search */}
            <div className="mb-6">
                <div className="relative max-w-xl">
                    <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: 'var(--text-tertiary)' }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
                    </svg>
                    <input
                        type="text"
                        placeholder="Search by title, description, or tag..."
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        className="input-field pl-10"
                    />
                </div>
            </div>

            {/* Filters Row */}
            <div className="flex flex-wrap gap-3 mb-6">
                <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="input-field w-auto text-sm"
                >
                    <option value="All">All Categories</option>
                    {allCategories.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
                <select
                    value={selectedLevel}
                    onChange={(e) => setSelectedLevel(e.target.value)}
                    className="input-field w-auto text-sm"
                >
                    <option value="All">All Levels</option>
                    {allLevels.map(l => <option key={l} value={l}>{l.charAt(0).toUpperCase() + l.slice(1)}</option>)}
                </select>
                <select
                    value={selectedType}
                    onChange={(e) => setSelectedType(e.target.value)}
                    className="input-field w-auto text-sm"
                >
                    <option value="All">All Types</option>
                    {allTypes.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-1.5 mb-8 max-h-24 overflow-y-auto">
                {allTags.map(tag => (
                    <button
                        key={tag}
                        onClick={() => toggleTag(tag)}
                        className={`tag text-xs cursor-pointer transition-all duration-200 ${selectedTags.includes(tag) ? 'tag-brand ring-1 ring-brand-400' : ''
                            }`}
                    >
                        {selectedTags.includes(tag) && '✓ '}{tag}
                    </button>
                ))}
            </div>

            {/* Results count */}
            <p className="text-sm mb-4" style={{ color: 'var(--text-tertiary)' }}>
                Showing {filtered.length} of {resources.length} resources
            </p>

            {/* Resource Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filtered.map((r, i) => (
                    <a
                        key={r.id}
                        href={r.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="glass-card p-5 group block"
                        style={{ animationDelay: `${i * 40}ms`, animation: 'slide-up 0.3s ease-out both' }}
                    >
                        <div className="flex items-start justify-between mb-2">
                            <h3 className="font-bold text-sm group-hover:text-brand-500 transition-colors" style={{ color: 'var(--text-primary)' }}>
                                {r.title}
                                <svg className="inline-block w-3.5 h-3.5 ml-1 opacity-0 group-hover:opacity-100 transition-opacity" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                    <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" /><polyline points="15 3 21 3 21 9" /><line x1="10" y1="14" x2="21" y2="3" />
                                </svg>
                            </h3>
                            <span className={`tag ${levelColors[r.level]} text-xs shrink-0 ml-2`}>
                                {r.level}
                            </span>
                        </div>
                        <p className="text-xs mb-3 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                            {r.desc}
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                            <span className="tag text-xs">{r.type}</span>
                            {r.tags.slice(0, 3).map(tag => (
                                <span key={tag} className="tag text-xs">{tag}</span>
                            ))}
                        </div>
                    </a>
                ))}
            </div>

            {filtered.length === 0 && (
                <div className="text-center py-16">
                    <span className="text-5xl block mb-4">🔍</span>
                    <p className="text-lg font-semibold" style={{ color: 'var(--text-primary)' }}>No resources found</p>
                    <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>Try adjusting your search or filters</p>
                </div>
            )}
        </div>
    );
}
