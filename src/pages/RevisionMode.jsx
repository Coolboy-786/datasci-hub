import { useState, useCallback } from 'react';
import { quizzes } from '../data/quizData';
import { flashcards } from '../data/flashcards';
import { useApp } from '../context/AppContext';

const flashcardCategories = ['All', ...new Set(flashcards.map(f => f.category))];

export default function RevisionMode() {
    const [mode, setMode] = useState('menu'); // menu | flashcards | quiz | progress
    const [selectedQuiz, setSelectedQuiz] = useState(null);
    const [flashcardCategory, setFlashcardCategory] = useState('All');

    return (
        <div className="animate-fade-in">
            {mode === 'menu' && <RevisionMenu onSelect={setMode} onQuizSelect={(q) => { setSelectedQuiz(q); setMode('quiz'); }} />}
            {mode === 'flashcards' && <FlashcardMode category={flashcardCategory} setCategory={setFlashcardCategory} onBack={() => setMode('menu')} />}
            {mode === 'quiz' && selectedQuiz && <QuizMode quiz={selectedQuiz} onBack={() => setMode('menu')} />}
            {mode === 'progress' && <ProgressView onBack={() => setMode('menu')} />}
        </div>
    );
}

function RevisionMenu({ onSelect, onQuizSelect }) {
    const { progress } = useApp();

    return (
        <>
            <h1 className="section-title">🧠 Revision Mode</h1>
            <p className="section-subtitle">Test your knowledge with flashcards and quizzes. Track your progress.</p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
                <button onClick={() => onSelect('flashcards')} className="glass-card p-6 text-left group">
                    <span className="text-4xl block mb-3 group-hover:scale-110 transition-transform duration-300">🃏</span>
                    <h3 className="font-bold text-lg mb-1" style={{ color: 'var(--text-primary)' }}>Flashcards</h3>
                    <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                        Review key concepts with flip cards. {flashcards.length} cards available.
                    </p>
                    <span className="tag tag-accent mt-3">{progress.flashcardsReviewed.length} reviewed</span>
                </button>

                <button onClick={() => onSelect('progress')} className="glass-card p-6 text-left group">
                    <span className="text-4xl block mb-3 group-hover:scale-110 transition-transform duration-300">🏆</span>
                    <h3 className="font-bold text-lg mb-1" style={{ color: 'var(--text-primary)' }}>Progress</h3>
                    <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                        View your scores, badges, and learning streak.
                    </p>
                    <span className="tag tag-warm mt-3">{progress.badges.length} badges</span>
                </button>

                <div className="glass-card p-6">
                    <span className="text-4xl block mb-3">📊</span>
                    <h3 className="font-bold text-lg mb-1" style={{ color: 'var(--text-primary)' }}>Quick Stats</h3>
                    <div className="space-y-2 mt-3">
                        <div className="flex justify-between text-sm">
                            <span style={{ color: 'var(--text-secondary)' }}>Quizzes taken</span>
                            <span className="font-bold" style={{ color: 'var(--text-primary)' }}>{Object.keys(progress.quizScores).length}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                            <span style={{ color: 'var(--text-secondary)' }}>Cards reviewed</span>
                            <span className="font-bold" style={{ color: 'var(--text-primary)' }}>{progress.flashcardsReviewed.length}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                            <span style={{ color: 'var(--text-secondary)' }}>Badges earned</span>
                            <span className="font-bold" style={{ color: 'var(--text-primary)' }}>{progress.badges.length}</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Quiz Selection */}
            <h2 className="text-xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>📝 Take a Quiz</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {quizzes.map(quiz => {
                    const score = progress.quizScores[quiz.id];
                    return (
                        <button
                            key={quiz.id}
                            onClick={() => onQuizSelect(quiz)}
                            className="glass-card p-5 text-left group"
                        >
                            <span className="text-3xl block mb-2 group-hover:scale-110 transition-transform duration-300">{quiz.icon}</span>
                            <h3 className="font-bold text-sm mb-1" style={{ color: 'var(--text-primary)' }}>{quiz.title}</h3>
                            <p className="text-xs mb-2" style={{ color: 'var(--text-secondary)' }}>{quiz.questions.length} questions</p>
                            {score && (
                                <span className={`tag text-xs ${score.score / score.total >= 0.7 ? 'tag-accent' : 'tag-warm'}`}>
                                    Last: {score.score}/{score.total}
                                </span>
                            )}
                        </button>
                    );
                })}
            </div>
        </>
    );
}

function FlashcardMode({ category, setCategory, onBack }) {
    const { markFlashcardReviewed, progress } = useApp();
    const filtered = category === 'All' ? flashcards : flashcards.filter(f => f.category === category);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [flipped, setFlipped] = useState(false);

    const card = filtered[currentIndex];
    const isReviewed = progress.flashcardsReviewed.includes(card?.id);

    const next = useCallback(() => {
        if (card) markFlashcardReviewed(card.id);
        setFlipped(false);
        setTimeout(() => setCurrentIndex(i => Math.min(i + 1, filtered.length - 1)), 100);
    }, [card, filtered.length, markFlashcardReviewed]);

    const prev = useCallback(() => {
        setFlipped(false);
        setTimeout(() => setCurrentIndex(i => Math.max(i - 1, 0)), 100);
    }, []);

    if (!card) return null;

    return (
        <>
            <div className="flex items-center gap-3 mb-6">
                <button onClick={onBack} className="p-2 rounded-lg hover:bg-black/5 dark:hover:bg-white/5 transition-colors">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="19" y1="12" x2="5" y2="12" /><polyline points="12 19 5 12 12 5" /></svg>
                </button>
                <h1 className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>🃏 Flashcards</h1>
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap gap-2 mb-6">
                {flashcardCategories.map(cat => (
                    <button
                        key={cat}
                        onClick={() => { setCategory(cat); setCurrentIndex(0); setFlipped(false); }}
                        className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${category === cat ? 'bg-brand-500 text-white shadow-md' : ''
                            }`}
                        style={category !== cat ? { background: 'var(--bg-secondary)', color: 'var(--text-secondary)', border: '1px solid var(--border-color)' } : {}}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            {/* Progress */}
            <div className="flex items-center gap-3 mb-6">
                <span className="text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>
                    {currentIndex + 1} of {filtered.length}
                </span>
                <div className="progress-bar flex-1">
                    <div className="progress-fill" style={{ width: `${((currentIndex + 1) / filtered.length) * 100}%` }} />
                </div>
                {isReviewed && <span className="tag tag-accent text-xs">✓ Reviewed</span>}
            </div>

            {/* Flashcard */}
            <div className="flashcard-container max-w-2xl mx-auto mb-8" onClick={() => setFlipped(!flipped)}>
                <div className={`flashcard-inner relative cursor-pointer ${flipped ? 'flipped' : ''}`} style={{ minHeight: '300px' }}>
                    {/* Front */}
                    <div className="flashcard-front absolute inset-0 glass-card p-8 flex flex-col items-center justify-center">
                        <span className="tag tag-brand text-xs mb-4">{card.category}</span>
                        <h3 className="text-xl font-bold text-center leading-relaxed" style={{ color: 'var(--text-primary)' }}>
                            {card.front}
                        </h3>
                        <p className="text-xs mt-6" style={{ color: 'var(--text-tertiary)' }}>Click to flip</p>
                    </div>
                    {/* Back */}
                    <div className="flashcard-back absolute inset-0 glass-card p-8 flex items-center justify-center" style={{ background: 'var(--bg-secondary)' }}>
                        <pre className="text-sm leading-relaxed whitespace-pre-wrap font-sans" style={{ color: 'var(--text-primary)' }}>
                            {card.back}
                        </pre>
                    </div>
                </div>
            </div>

            {/* Navigation */}
            <div className="flex justify-center gap-4">
                <button onClick={prev} disabled={currentIndex === 0} className="btn-secondary text-sm disabled:opacity-30">
                    ← Previous
                </button>
                <button onClick={next} disabled={currentIndex === filtered.length - 1} className="btn-primary text-sm disabled:opacity-30">
                    Next →
                </button>
            </div>
        </>
    );
}

function QuizMode({ quiz, onBack }) {
    const { updateQuizScore, earnBadge } = useApp();
    const [currentQ, setCurrentQ] = useState(0);
    const [selected, setSelected] = useState(null);
    const [showResult, setShowResult] = useState(false);
    const [score, setScore] = useState(0);
    const [finished, setFinished] = useState(false);
    const [answers, setAnswers] = useState([]);

    const question = quiz.questions[currentQ];

    const handleSelect = (idx) => {
        if (showResult) return;
        setSelected(idx);
        setShowResult(true);
        const isCorrect = idx === question.answer;
        if (isCorrect) setScore(s => s + 1);
        setAnswers(a => [...a, { selected: idx, correct: question.answer, isCorrect }]);
    };

    const handleNext = () => {
        if (currentQ === quiz.questions.length - 1) {
            const finalScore = score;
            updateQuizScore(quiz.id, finalScore, quiz.questions.length);

            if (finalScore === quiz.questions.length) {
                earnBadge({ id: `perfect-${quiz.id}`, name: `${quiz.title} Perfect`, emoji: '🏆', tier: 'gold' });
            } else if (finalScore >= quiz.questions.length * 0.8) {
                earnBadge({ id: `great-${quiz.id}`, name: `${quiz.title} Expert`, emoji: '⭐', tier: 'silver' });
            } else if (finalScore >= quiz.questions.length * 0.5) {
                earnBadge({ id: `pass-${quiz.id}`, name: `${quiz.title} Learner`, emoji: '📘', tier: 'bronze' });
            }

            setFinished(true);
        } else {
            setCurrentQ(q => q + 1);
            setSelected(null);
            setShowResult(false);
        }
    };

    if (finished) {
        const pct = (score / quiz.questions.length) * 100;
        return (
            <div className="max-w-2xl mx-auto animate-fade-in">
                <div className="glass-card p-8 text-center">
                    <span className="text-6xl block mb-4">{pct >= 80 ? '🎉' : pct >= 50 ? '👍' : '📖'}</span>
                    <h2 className="text-2xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>Quiz Complete!</h2>
                    <p className="text-4xl font-bold gradient-text mb-2">{score}/{quiz.questions.length}</p>
                    <p className="text-sm mb-6" style={{ color: 'var(--text-secondary)' }}>
                        {pct >= 80 ? 'Excellent work!' : pct >= 50 ? 'Good effort! Keep practicing.' : 'Keep studying and try again!'}
                    </p>
                    <div className="progress-bar mb-6 max-w-xs mx-auto">
                        <div className="progress-fill" style={{ width: `${pct}%` }} />
                    </div>
                    <div className="flex justify-center gap-3">
                        <button onClick={onBack} className="btn-secondary text-sm">Back to Revision</button>
                        <button onClick={() => { setCurrentQ(0); setSelected(null); setShowResult(false); setScore(0); setFinished(false); setAnswers([]); }} className="btn-primary text-sm">Retry Quiz</button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <>
            <div className="flex items-center gap-3 mb-6">
                <button onClick={onBack} className="p-2 rounded-lg hover:bg-black/5 dark:hover:bg-white/5 transition-colors">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="19" y1="12" x2="5" y2="12" /><polyline points="12 19 5 12 12 5" /></svg>
                </button>
                <h1 className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>{quiz.icon} {quiz.title}</h1>
            </div>

            {/* Progress */}
            <div className="flex items-center gap-3 mb-8">
                <span className="text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>
                    Question {currentQ + 1} of {quiz.questions.length}
                </span>
                <div className="progress-bar flex-1">
                    <div className="progress-fill" style={{ width: `${((currentQ + 1) / quiz.questions.length) * 100}%` }} />
                </div>
                <span className="text-sm font-bold text-accent-500">{score} correct</span>
            </div>

            {/* Question */}
            <div className="max-w-2xl mx-auto">
                <div className="glass-card p-6 mb-6">
                    <h2 className="text-lg font-bold leading-relaxed" style={{ color: 'var(--text-primary)' }}>
                        {question.q}
                    </h2>
                </div>

                <div className="space-y-3 mb-6">
                    {question.options.map((opt, i) => (
                        <button
                            key={i}
                            onClick={() => handleSelect(i)}
                            className={`quiz-option ${showResult && i === question.answer ? 'correct' :
                                    showResult && i === selected && i !== question.answer ? 'incorrect' :
                                        selected === i && !showResult ? 'selected' : ''
                                }`}
                        >
                            <span className="inline-flex items-center gap-3">
                                <span className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0" style={{
                                    background: 'var(--bg-tertiary)',
                                    color: 'var(--text-secondary)',
                                }}>
                                    {String.fromCharCode(65 + i)}
                                </span>
                                {opt}
                            </span>
                        </button>
                    ))}
                </div>

                {showResult && (
                    <div className="flex justify-end">
                        <button onClick={handleNext} className="btn-primary text-sm">
                            {currentQ === quiz.questions.length - 1 ? 'See Results' : 'Next Question →'}
                        </button>
                    </div>
                )}
            </div>
        </>
    );
}

function ProgressView({ onBack }) {
    const { progress, resetProgress } = useApp();

    const allBadgeTiers = { gold: 'badge-gold', silver: 'badge-silver', bronze: 'badge-bronze' };

    return (
        <>
            <div className="flex items-center gap-3 mb-6">
                <button onClick={onBack} className="p-2 rounded-lg hover:bg-black/5 dark:hover:bg-white/5 transition-colors">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="19" y1="12" x2="5" y2="12" /><polyline points="12 19 5 12 12 5" /></svg>
                </button>
                <h1 className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>🏆 Your Progress</h1>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                <div className="glass-card p-5 text-center">
                    <span className="text-2xl block mb-1">📝</span>
                    <div className="text-2xl font-bold gradient-text">{Object.keys(progress.quizScores).length}</div>
                    <div className="text-xs" style={{ color: 'var(--text-secondary)' }}>Quizzes Taken</div>
                </div>
                <div className="glass-card p-5 text-center">
                    <span className="text-2xl block mb-1">🃏</span>
                    <div className="text-2xl font-bold gradient-text">{progress.flashcardsReviewed.length}</div>
                    <div className="text-xs" style={{ color: 'var(--text-secondary)' }}>Cards Reviewed</div>
                </div>
                <div className="glass-card p-5 text-center">
                    <span className="text-2xl block mb-1">🏅</span>
                    <div className="text-2xl font-bold gradient-text">{progress.badges.length}</div>
                    <div className="text-xs" style={{ color: 'var(--text-secondary)' }}>Badges Earned</div>
                </div>
                <div className="glass-card p-5 text-center">
                    <span className="text-2xl block mb-1">📋</span>
                    <div className="text-2xl font-bold gradient-text">{progress.completedCheatsheets.length}</div>
                    <div className="text-xs" style={{ color: 'var(--text-secondary)' }}>Cheatsheets Done</div>
                </div>
            </div>

            {/* Badges */}
            <div className="glass-card p-6 mb-6">
                <h2 className="font-bold text-lg mb-4" style={{ color: 'var(--text-primary)' }}>🏅 Badges</h2>
                {progress.badges.length === 0 ? (
                    <p className="text-sm" style={{ color: 'var(--text-tertiary)' }}>Take quizzes to earn badges!</p>
                ) : (
                    <div className="flex flex-wrap gap-3">
                        {progress.badges.map(badge => (
                            <div key={badge.id} className={`badge ${allBadgeTiers[badge.tier] || 'badge-bronze'} animate-bounce-in`}>
                                {badge.emoji} {badge.name}
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Quiz Scores */}
            <div className="glass-card p-6 mb-6">
                <h2 className="font-bold text-lg mb-4" style={{ color: 'var(--text-primary)' }}>📊 Quiz History</h2>
                {Object.keys(progress.quizScores).length === 0 ? (
                    <p className="text-sm" style={{ color: 'var(--text-tertiary)' }}>No quizzes taken yet.</p>
                ) : (
                    <div className="space-y-3">
                        {Object.entries(progress.quizScores).map(([id, data]) => {
                            const quiz = quizzes.find(q => q.id === id);
                            const pct = (data.score / data.total) * 100;
                            return (
                                <div key={id} className="flex items-center gap-4">
                                    <span className="text-2xl">{quiz?.icon || '📝'}</span>
                                    <div className="flex-1">
                                        <div className="flex justify-between text-sm mb-1">
                                            <span className="font-medium" style={{ color: 'var(--text-primary)' }}>{quiz?.title || id}</span>
                                            <span className="font-bold" style={{ color: pct >= 70 ? '#22c55e' : '#f97316' }}>{data.score}/{data.total}</span>
                                        </div>
                                        <div className="progress-bar">
                                            <div className="progress-fill" style={{ width: `${pct}%` }} />
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>

            {/* Reset */}
            <div className="text-center">
                <button onClick={() => { if (window.confirm('Reset all progress? This cannot be undone.')) resetProgress(); }} className="text-xs underline" style={{ color: 'var(--text-tertiary)' }}>
                    Reset all progress
                </button>
            </div>
        </>
    );
}
