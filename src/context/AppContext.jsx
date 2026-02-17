import { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

const defaultProgress = {
    quizScores: {},
    flashcardsReviewed: [],
    badges: [],
    completedCheatsheets: [],
};

export function AppProvider({ children }) {
    const [theme, setTheme] = useState(() => {
        const saved = localStorage.getItem('datasci-theme');
        return saved || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    });

    const [searchQuery, setSearchQuery] = useState('');
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const [user, setUser] = useState(() => {
        try {
            const saved = localStorage.getItem('datasci-user');
            return saved ? JSON.parse(saved) : null;
        } catch {
            return null;
        }
    });

    const login = (userData) => {
        setUser(userData);
        localStorage.setItem('datasci-user', JSON.stringify(userData));
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('datasci-user');
    };

    const [progress, setProgress] = useState(() => {
        try {
            const saved = localStorage.getItem('datasci-progress');
            return saved ? JSON.parse(saved) : defaultProgress;
        } catch {
            return defaultProgress;
        }
    });

    useEffect(() => {
        document.documentElement.classList.toggle('dark', theme === 'dark');
        localStorage.setItem('datasci-theme', theme);
    }, [theme]);

    useEffect(() => {
        localStorage.setItem('datasci-progress', JSON.stringify(progress));
    }, [progress]);

    const toggleTheme = () => setTheme(t => t === 'dark' ? 'light' : 'dark');

    const updateQuizScore = (quizId, score, total) => {
        setProgress(p => ({
            ...p,
            quizScores: { ...p.quizScores, [quizId]: { score, total, date: Date.now() } },
        }));
    };

    const markFlashcardReviewed = (cardId) => {
        setProgress(p => ({
            ...p,
            flashcardsReviewed: [...new Set([...p.flashcardsReviewed, cardId])],
        }));
    };

    const earnBadge = (badge) => {
        setProgress(p => {
            if (p.badges.find(b => b.id === badge.id)) return p;
            return { ...p, badges: [...p.badges, { ...badge, earnedAt: Date.now() }] };
        });
    };

    const markCheatsheetComplete = (id) => {
        setProgress(p => ({
            ...p,
            completedCheatsheets: [...new Set([...p.completedCheatsheets, id])],
        }));
    };

    const resetProgress = () => {
        setProgress(defaultProgress);
    };

    return (
        <AppContext.Provider value={{
            theme, toggleTheme,
            searchQuery, setSearchQuery,
            sidebarOpen, setSidebarOpen,
            user, login, logout,
            progress, updateQuizScore, markFlashcardReviewed,
            earnBadge, markCheatsheetComplete, resetProgress,
        }}>
            {children}
        </AppContext.Provider>
    );
}

export const useApp = () => useContext(AppContext);
