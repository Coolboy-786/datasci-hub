import { useState } from 'react';
import { useApp } from '../context/AppContext';

export default function CheatsheetViewer({ cheatsheet, onBack }) {
    const [activeSection, setActiveSection] = useState(0);
    const { markCheatsheetComplete, progress } = useApp();
    const isCompleted = progress.completedCheatsheets.includes(cheatsheet.id);

    const handlePrint = () => {
        const printWin = window.open('', '_blank');
        const section = cheatsheet.sections[activeSection];
        printWin.document.write(`
            <!DOCTYPE html>
            <html>
            <head>
                <title>${cheatsheet.title} - ${section.title}</title>
                <style>
                    body { font-family: 'Segoe UI', sans-serif; padding: 40px; color: #1a1a2e; }
                    h1 { color: #338bff; border-bottom: 2px solid #338bff; padding-bottom: 8px; }
                    h2 { color: #475569; margin-top: 24px; }
                    table { width: 100%; border-collapse: collapse; margin-top: 12px; }
                    th, td { border: 1px solid #ddd; padding: 10px; text-align: left; }
                    th { background: #f1f5f9; font-weight: 600; }
                    code { background: #1e293b; color: #e2e8f0; padding: 2px 6px; border-radius: 4px; font-family: 'Consolas', monospace; font-size: 0.85em; }
                    pre { background: #1e293b; color: #e2e8f0; padding: 16px; border-radius: 8px; overflow-x: auto; font-family: 'Consolas', monospace; font-size: 0.85em; line-height: 1.6; }
                    .note { color: #64748b; font-size: 0.85em; font-style: italic; }
                    @media print { body { padding: 20px; } }
                </style>
            </head>
            <body>
                <h1>${cheatsheet.title}</h1>
                ${cheatsheet.sections.map(sec => `
                    <h2>${sec.title}</h2>
                    <table>
                        <tr><th>Concept</th><th>Code / Formula</th>${sec.items[0]?.note ? '<th>Notes</th>' : ''}</tr>
                        ${sec.items.map(item => `
                            <tr>
                                <td><strong>${item.label}</strong></td>
                                <td><pre>${item.code}</pre></td>
                                ${item.note ? `<td class="note">${item.note}</td>` : ''}
                            </tr>
                        `).join('')}
                    </table>
                `).join('')}
                <p style="margin-top: 30px; color: #94a3b8; font-size: 0.8em;">Generated from DataSci Hub</p>
            </body>
            </html>
        `);
        printWin.document.close();
        printWin.print();
    };

    return (
        <div className="animate-fade-in">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                <div className="flex items-center gap-3">
                    <button
                        onClick={onBack}
                        className="p-2 rounded-lg hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
                    >
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                            <line x1="19" y1="12" x2="5" y2="12" />
                            <polyline points="12 19 5 12 12 5" />
                        </svg>
                    </button>
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${cheatsheet.color} flex items-center justify-center text-xl shadow-md`}>
                        {cheatsheet.icon}
                    </div>
                    <div>
                        <h1 className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>{cheatsheet.title}</h1>
                        <span className="tag tag-brand text-xs">{cheatsheet.category}</span>
                    </div>
                </div>
                <div className="flex gap-2">
                    <button onClick={handlePrint} className="btn-secondary text-sm flex items-center gap-2">
                        📄 Print / PDF
                    </button>
                    {!isCompleted && (
                        <button
                            onClick={() => markCheatsheetComplete(cheatsheet.id)}
                            className="btn-primary text-sm flex items-center gap-2"
                        >
                            ✅ Mark Complete
                        </button>
                    )}
                    {isCompleted && (
                        <span className="badge badge-gold">✓ Completed</span>
                    )}
                </div>
            </div>

            {/* Section Tabs */}
            <div className="flex overflow-x-auto gap-2 pb-2 mb-6 no-scrollbar">
                {cheatsheet.sections.map((sec, i) => (
                    <button
                        key={i}
                        onClick={() => setActiveSection(i)}
                        className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all duration-200 ${activeSection === i
                                ? 'bg-brand-500 text-white shadow-md'
                                : ''
                            }`}
                        style={activeSection !== i ? {
                            background: 'var(--bg-secondary)',
                            color: 'var(--text-secondary)',
                            border: '1px solid var(--border-color)',
                        } : {}}
                    >
                        {sec.title}
                    </button>
                ))}
            </div>

            {/* Content */}
            <div className="space-y-4">
                {cheatsheet.sections[activeSection].items.map((item, i) => (
                    <div
                        key={i}
                        className="glass-card p-5"
                        style={{ animationDelay: `${i * 40}ms`, animation: 'slide-up 0.3s ease-out both' }}
                    >
                        <div className="flex items-start justify-between mb-3">
                            <h3 className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>
                                {item.label}
                            </h3>
                            {item.note && (
                                <span className="tag text-xs ml-2 shrink-0">{item.note}</span>
                            )}
                        </div>
                        <pre className="code-block p-4 overflow-x-auto">
                            <code className="text-sm font-mono" style={{ color: 'var(--code-text)' }}>
                                {item.code}
                            </code>
                        </pre>
                    </div>
                ))}
            </div>

            {/* Navigation */}
            <div className="flex justify-between mt-8">
                <button
                    onClick={() => setActiveSection(Math.max(0, activeSection - 1))}
                    disabled={activeSection === 0}
                    className="btn-secondary text-sm disabled:opacity-30"
                >
                    ← Previous
                </button>
                <button
                    onClick={() => setActiveSection(Math.min(cheatsheet.sections.length - 1, activeSection + 1))}
                    disabled={activeSection === cheatsheet.sections.length - 1}
                    className="btn-primary text-sm disabled:opacity-30"
                >
                    Next →
                </button>
            </div>
        </div>
    );
}
