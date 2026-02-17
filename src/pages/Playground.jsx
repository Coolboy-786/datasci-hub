import { useState } from 'react';
import { datasets, codeExamples } from '../data/datasets';

export default function Playground() {
    const [selectedExample, setSelectedExample] = useState(codeExamples[0]);
    const [code, setCode] = useState(codeExamples[0].code);
    const [output, setOutput] = useState(codeExamples[0].output);
    const [isRunning, setIsRunning] = useState(false);
    const [activeDataset, setActiveDataset] = useState(null);

    const handleRun = () => {
        setIsRunning(true);
        // Simulate execution delay
        setTimeout(() => {
            setOutput(selectedExample.output);
            setIsRunning(false);
        }, 800);
    };

    const handleExampleChange = (example) => {
        setSelectedExample(example);
        setCode(example.code);
        setOutput(example.output);
    };

    return (
        <div className="animate-fade-in">
            <h1 className="section-title">🧪 Interactive Playground</h1>
            <p className="section-subtitle">
                Explore code examples and sample datasetsin a Jupyter-like environment.
            </p>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                {/* Left Sidebar - Examples & Datasets */}
                <div className="lg:col-span-1 space-y-6">
                    {/* Examples */}
                    <div>
                        <h3 className="text-sm font-bold mb-3 uppercase tracking-wider" style={{ color: 'var(--text-tertiary)' }}>
                            Code Examples
                        </h3>
                        <div className="space-y-2">
                            {codeExamples.map(ex => (
                                <button
                                    key={ex.id}
                                    onClick={() => handleExampleChange(ex)}
                                    className={`w-full text-left p-3 rounded-xl text-sm transition-all duration-200 ${selectedExample.id === ex.id
                                            ? 'bg-brand-500/10 text-brand-600 dark:text-brand-400 font-medium'
                                            : ''
                                        }`}
                                    style={selectedExample.id !== ex.id ? {
                                        color: 'var(--text-secondary)',
                                        background: 'var(--bg-secondary)',
                                    } : {}}
                                >
                                    <span className="text-xs uppercase tracking-wider font-semibold block mb-0.5"
                                        style={{ color: 'var(--text-tertiary)' }}>
                                        {ex.language}
                                    </span>
                                    {ex.title}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Datasets */}
                    <div>
                        <h3 className="text-sm font-bold mb-3 uppercase tracking-wider" style={{ color: 'var(--text-tertiary)' }}>
                            Sample Datasets
                        </h3>
                        <div className="space-y-2">
                            {Object.entries(datasets).map(([key, ds]) => (
                                <button
                                    key={key}
                                    onClick={() => setActiveDataset(activeDataset === key ? null : key)}
                                    className={`w-full text-left p-3 rounded-xl text-sm transition-all duration-200 ${activeDataset === key
                                            ? 'bg-accent-500/10 text-accent-600 dark:text-accent-400 font-medium'
                                            : ''
                                        }`}
                                    style={activeDataset !== key ? {
                                        color: 'var(--text-secondary)',
                                        background: 'var(--bg-secondary)',
                                    } : {}}
                                >
                                    {ds.name}
                                    <span className="block text-xs mt-0.5" style={{ color: 'var(--text-tertiary)' }}>
                                        {ds.rows.length} rows × {ds.columns.length} cols
                                    </span>
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Main Content */}
                <div className="lg:col-span-3 space-y-4">
                    {/* Dataset Preview */}
                    {activeDataset && (
                        <div className="glass-card p-4 animate-scale-in">
                            <div className="flex items-center justify-between mb-3">
                                <h3 className="font-bold text-sm" style={{ color: 'var(--text-primary)' }}>
                                    📊 {datasets[activeDataset].name}
                                </h3>
                                <button
                                    onClick={() => setActiveDataset(null)}
                                    className="text-xs px-2 py-1 rounded-lg hover:bg-black/5 dark:hover:bg-white/5"
                                    style={{ color: 'var(--text-tertiary)' }}
                                >
                                    ✕ Close
                                </button>
                            </div>
                            <p className="text-xs mb-3" style={{ color: 'var(--text-secondary)' }}>
                                {datasets[activeDataset].description}
                            </p>
                            <div className="overflow-x-auto">
                                <table className="w-full text-xs">
                                    <thead>
                                        <tr>
                                            {datasets[activeDataset].columns.map(col => (
                                                <th key={col} className="px-3 py-2 text-left font-semibold" style={{
                                                    borderBottom: '2px solid var(--border-color)',
                                                    color: 'var(--text-primary)',
                                                }}>
                                                    {col}
                                                </th>
                                            ))}
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {datasets[activeDataset].rows.map((row, i) => (
                                            <tr key={i}>
                                                {row.map((cell, j) => (
                                                    <td key={j} className="px-3 py-1.5" style={{
                                                        borderBottom: '1px solid var(--border-color)',
                                                        color: 'var(--text-secondary)',
                                                    }}>
                                                        {cell === null ? <span className="italic text-red-400">NaN</span> : String(cell)}
                                                    </td>
                                                ))}
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}

                    {/* Code Editor */}
                    <div className="glass-card overflow-hidden">
                        <div className="flex items-center justify-between px-4 py-3" style={{ borderBottom: '1px solid var(--border-color)' }}>
                            <div className="flex items-center gap-2">
                                <div className="flex gap-1.5">
                                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                                </div>
                                <span className="text-xs font-medium ml-2" style={{ color: 'var(--text-tertiary)' }}>
                                    {selectedExample.title} ({selectedExample.language})
                                </span>
                            </div>
                            <button
                                onClick={handleRun}
                                disabled={isRunning}
                                className="btn-primary text-xs py-1.5 px-4 flex items-center gap-1.5"
                            >
                                {isRunning ? (
                                    <>
                                        <span className="animate-spin">⏳</span> Running...
                                    </>
                                ) : (
                                    <>▶ Run</>
                                )}
                            </button>
                        </div>
                        <textarea
                            value={code}
                            onChange={(e) => setCode(e.target.value)}
                            className="w-full p-4 font-mono text-sm leading-relaxed resize-none outline-none"
                            rows={Math.max(code.split('\n').length + 2, 12)}
                            spellCheck={false}
                            style={{
                                background: 'var(--code-bg)',
                                color: 'var(--code-text)',
                                tabSize: 4,
                            }}
                        />
                    </div>

                    {/* Output */}
                    <div className="glass-card overflow-hidden">
                        <div className="px-4 py-3 flex items-center gap-2" style={{ borderBottom: '1px solid var(--border-color)' }}>
                            <span className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--text-tertiary)' }}>
                                Output
                            </span>
                            {isRunning && (
                                <span className="tag tag-brand text-xs animate-pulse">Running...</span>
                            )}
                        </div>
                        <pre className="p-4 overflow-x-auto text-sm font-mono leading-relaxed"
                            style={{ background: 'var(--code-bg)', color: 'var(--code-text)', minHeight: '120px' }}>
                            {isRunning ? '⏳ Executing...' : output}
                        </pre>
                    </div>
                </div>
            </div>
        </div>
    );
}
