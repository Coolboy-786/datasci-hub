import { Routes, Route, useLocation } from 'react-router-dom';
import Sidebar from './components/layout/Sidebar';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Dashboard from './pages/Dashboard';
import CheatsheetPage from './pages/CheatsheetPage';
import ResourceLibrary from './pages/ResourceLibrary';
import Playground from './pages/Playground';
import RevisionMode from './pages/RevisionMode';
import Blog from './pages/Blog';
import Login from './pages/Login';
import Signup from './pages/Signup';

export default function App() {
    const location = useLocation();
    const isAuthPage = ['/login', '/signup'].includes(location.pathname);

    // Auth pages render full-screen without layout
    if (isAuthPage) {
        return (
            <div className="min-h-screen" style={{ background: 'var(--bg-primary)' }}>
                <Routes>
                    <Route path="/login" element={<Login />} />
                    <Route path="/signup" element={<Signup />} />
                </Routes>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-grid" style={{ background: 'var(--bg-primary)' }}>
            <Navbar />
            <Sidebar />

            <main className="lg:ml-64 pt-16 min-h-screen flex flex-col">
                <div className="flex-1 px-4 md:px-8 py-8 max-w-7xl mx-auto w-full">
                    <Routes>
                        <Route path="/" element={<Dashboard />} />
                        <Route path="/cheatsheets" element={<CheatsheetPage />} />
                        <Route path="/resources" element={<ResourceLibrary />} />
                        <Route path="/playground" element={<Playground />} />
                        <Route path="/revision" element={<RevisionMode />} />
                        <Route path="/blog" element={<Blog />} />
                    </Routes>
                </div>
                <div className="lg:ml-0">
                    <Footer />
                </div>
            </main>
        </div>
    );
}
