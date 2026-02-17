import { useState } from 'react';
import { cheatsheets } from '../data/cheatsheets';
import CheatsheetViewer from '../components/CheatsheetViewer';

const categories = ['All', 'Python', 'SQL', 'Machine Learning', 'AI & Deep Learning', 'Visualization'];

export default function CheatsheetPage() {
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [activeSheet, setActiveSheet] = useState(null);

    const filtered = selectedCategory === 'All'
        ? cheatsheets
        : cheatsheets.filter(c => c.category === selectedCategory);

    if (activeSheet) {
        return (
            <CheatsheetViewer
                cheatsheet={activeSheet}
                onBack={() => setActiveSheet(null)}
            />
        );
    }

    return (
        <div className="animate-fade-in">
            <h1 className="section-title">📋 Cheatsheets</h1>
            <p className="section-subtitle">
                Quick-reference guides for every data science topic. Click to view, download as PDF.
            </p>

            {/* Category Filter */}
            <div className="flex flex-wrap gap-2 mb-8">
                {categories.map(cat => (
                    <button
                        key={cat}
                        onClick={() => setSelectedCategory(cat)}
                        className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${selectedCategory === cat
                                ? 'bg-brand-500 text-white shadow-md'
                                : 'hover:bg-black/5 dark:hover:bg-white/5'
                            }`}
                        style={selectedCategory !== cat ? {
                            background: 'var(--bg-secondary)',
                            color: 'var(--text-secondary)',
                            border: '1px solid var(--border-color)',
                        } : {}}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            {/* Cheatsheet Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {filtered.map((sheet, i) => (
                    <button
                        key={sheet.id}
                        onClick={() => setActiveSheet(sheet)}
                        className="glass-card p-6 text-left group cursor-pointer"
                        style={{ animationDelay: `${i * 60}ms`, animation: 'slide-up 0.4s ease-out both' }}
                    >
                        <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${sheet.color} flex items-center justify-center text-2xl mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                            {sheet.icon}
                        </div>
                        <h3 className="text-lg font-bold mb-1" style={{ color: 'var(--text-primary)' }}>
                            {sheet.title}
                        </h3>
                        <p className="text-sm mb-3 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                            {sheet.description}
                        </p>
                        <div className="flex items-center gap-2">
                            <span className="tag tag-brand">{sheet.category}</span>
                            <span className="tag">{sheet.sections.length} sections</span>
                        </div>
                    </button>
                ))}
            </div>
        </div>
    );
}
