# Data Science & Analytics Resource Hub

Build a modern, responsive resource website for Data Science & Analytics learners using the existing Vite + React + Tailwind CSS stack. The site serves as a one-stop hub for revision with cheatsheets, resources, an interactive playground, quizzes, and community features.

## User Review Required

> [!IMPORTANT]
> **No Python backend**: The user mentions "Antigravity (Python-based web framework)" but the existing project is a client-side React app deployed to GitHub Pages. This plan keeps the frontend-only architecture (React + Vite) since GitHub Pages only hosts static files. All data is embedded in JS files, progress is stored in localStorage. No PostgreSQL or JWT auth — those require a server. If a backend is needed, that would be a separate follow-up.

> [!WARNING]
> **Complete rewrite**: This replaces all existing periodic table code. The existing `PeriodicTable`, `VirtualLab`, `Quiz`, `Achievements` components will be deleted and replaced with the new Data Science resource components.

## Proposed Changes

### Foundation & Config

#### [MODIFY] [package.json](file:///c:/Users/ESHAN%20JAIN/.gemini/antigravity/playground/silent-sun/package.json)
- Rename to `datasci-hub`, remove `react-dnd` dependencies, add `react-syntax-highlighter` for code display, `html2canvas` + `jspdf` for PDF generation

#### [MODIFY] [vite.config.js](file:///c:/Users/ESHAN%20JAIN/.gemini/antigravity/playground/silent-sun/vite.config.js)
- Update `base` path to `/antigravity-elements-lab/` (keep same repo name for deployment continuity)

#### [MODIFY] [index.html](file:///c:/Users/ESHAN%20JAIN/.gemini/antigravity/playground/silent-sun/index.html)
- Update title, meta tags, add Fira Code font for code blocks

#### [MODIFY] [tailwind.config.js](file:///c:/Users/ESHAN%20JAIN/.gemini/antigravity/playground/silent-sun/tailwind.config.js)
- New color palette (deep blues, accent greens, warm oranges), dark/light theme tokens, new animations

#### [MODIFY] [index.css](file:///c:/Users/ESHAN%20JAIN/.gemini/antigravity/playground/silent-sun/src/index.css)
- CSS variables for dark/light themes, custom scrollbar, code block styles, glassmorphism utilities

---

### Core Layout

#### [MODIFY] [App.jsx](file:///c:/Users/ESHAN%20JAIN/.gemini/antigravity/playground/silent-sun/src/App.jsx)
- Sidebar + main content layout with React Router for 6 pages

#### [MODIFY] [main.jsx](file:///c:/Users/ESHAN%20JAIN/.gemini/antigravity/playground/silent-sun/src/main.jsx)
- Wrap with HashRouter (for GitHub Pages compatibility)

#### [NEW] [AppContext.jsx](file:///c:/Users/ESHAN%20JAIN/.gemini/antigravity/playground/silent-sun/src/context/AppContext.jsx)
- Theme (dark/light), search state, user progress, quiz scores, badges

#### [NEW] [Sidebar.jsx](file:///c:/Users/ESHAN%20JAIN/.gemini/antigravity/playground/silent-sun/src/components/layout/Sidebar.jsx)
- Collapsible sidebar with icons for Dashboard, Cheatsheets, Resources, Playground, Revision, Blog

#### [NEW] [Navbar.jsx](file:///c:/Users/ESHAN%20JAIN/.gemini/antigravity/playground/silent-sun/src/components/layout/Navbar.jsx)
- Search bar, dark/light toggle, mobile hamburger menu

#### [NEW] [Footer.jsx](file:///c:/Users/ESHAN%20JAIN/.gemini/antigravity/playground/silent-sun/src/components/layout/Footer.jsx)
- Newsletter signup, quick links, social links

---

### Pages & Features

#### [NEW] [Dashboard.jsx](file:///c:/Users/ESHAN%20JAIN/.gemini/antigravity/playground/silent-sun/src/pages/Dashboard.jsx)
- Hero section with animated gradient, 5 category cards (Python, SQL, ML, AI, Visualization), stats counters, quick-start links

#### [NEW] [CheatsheetPage.jsx](file:///c:/Users/ESHAN%20JAIN/.gemini/antigravity/playground/silent-sun/src/pages/CheatsheetPage.jsx)
- Grid of all cheatsheets with category filter, click to view full cheatsheet

#### [NEW] [CheatsheetViewer.jsx](file:///c:/Users/ESHAN%20JAIN/.gemini/antigravity/playground/silent-sun/src/components/CheatsheetViewer.jsx)
- Renders individual cheatsheet with code samples, tables, formulas, PDF download button

#### [NEW] [ResourceLibrary.jsx](file:///c:/Users/ESHAN%20JAIN/.gemini/antigravity/playground/silent-sun/src/pages/ResourceLibrary.jsx)
- Searchable, filterable list of curated resources with tags and difficulty levels

#### [NEW] [Playground.jsx](file:///c:/Users/ESHAN%20JAIN/.gemini/antigravity/playground/silent-sun/src/pages/Playground.jsx)
- Code editor with syntax highlighting, pre-loaded examples, dataset explorer, simulated output display

#### [NEW] [RevisionMode.jsx](file:///c:/Users/ESHAN%20JAIN/.gemini/antigravity/playground/silent-sun/src/pages/RevisionMode.jsx)
- Flashcards with flip animation, multi-choice quizzes, progress tracking with badges

#### [NEW] [Blog.jsx](file:///c:/Users/ESHAN%20JAIN/.gemini/antigravity/playground/silent-sun/src/pages/Blog.jsx)
- Blog listing + individual post view, contribution guidelines, newsletter signup

---

### Data Files

#### [NEW] 8 cheatsheet data files in `src/data/cheatsheets/`
- `python-basics.js`, `numpy-pandas.js`, `matplotlib-seaborn.js`, `sklearn-tf-pytorch.js`, `sql.js`, `statistics.js`, `ml-algorithms.js`, `deep-learning.js`

#### [NEW] [resources.js](file:///c:/Users/ESHAN%20JAIN/.gemini/antigravity/playground/silent-sun/src/data/resources.js)
- Curated links categorized by topic, level, and tags

#### [NEW] [datasets.js](file:///c:/Users/ESHAN%20JAIN/.gemini/antigravity/playground/silent-sun/src/data/datasets.js)
- Iris, Titanic, Stock Market sample data

#### [NEW] [quizData.js](file:///c:/Users/ESHAN%20JAIN/.gemini/antigravity/playground/silent-sun/src/data/quizData.js)
- Quiz questions for Python, SQL, ML, AI

#### [NEW] [flashcards.js](file:///c:/Users/ESHAN%20JAIN/.gemini/antigravity/playground/silent-sun/src/data/flashcards.js)
- Flashcard content for key concepts

#### [NEW] [blogPosts.js](file:///c:/Users/ESHAN%20JAIN/.gemini/antigravity/playground/silent-sun/src/data/blogPosts.js)
- Sample blog articles on ML/AI trends

---

### Deleted Files

#### [DELETE] [PeriodicTable.jsx](file:///c:/Users/ESHAN%20JAIN/.gemini/antigravity/playground/silent-sun/src/components/PeriodicTable.jsx)
#### [DELETE] [ElementModal.jsx](file:///c:/Users/ESHAN%20JAIN/.gemini/antigravity/playground/silent-sun/src/components/ElementModal.jsx)
#### [DELETE] [ElementTile.jsx](file:///c:/Users/ESHAN%20JAIN/.gemini/antigravity/playground/silent-sun/src/components/ElementTile.jsx)
#### [DELETE] [VirtualLab.jsx](file:///c:/Users/ESHAN%20JAIN/.gemini/antigravity/playground/silent-sun/src/components/VirtualLab.jsx)
#### [DELETE] [Quiz.jsx](file:///c:/Users/ESHAN%20JAIN/.gemini/antigravity/playground/silent-sun/src/components/Quiz.jsx)
#### [DELETE] [Achievements.jsx](file:///c:/Users/ESHAN%20JAIN/.gemini/antigravity/playground/silent-sun/src/components/Achievements.jsx)
#### [DELETE] [Navbar.jsx](file:///c:/Users/ESHAN%20JAIN/.gemini/antigravity/playground/silent-sun/src/components/Navbar.jsx)
#### [DELETE] [elements.js](file:///c:/Users/ESHAN%20JAIN/.gemini/antigravity/playground/silent-sun/src/data/elements.js)
#### [DELETE] [quizzes.js](file:///c:/Users/ESHAN%20JAIN/.gemini/antigravity/playground/silent-sun/src/data/quizzes.js)
#### [DELETE] [reactions.js](file:///c:/Users/ESHAN%20JAIN/.gemini/antigravity/playground/silent-sun/src/data/reactions.js)
#### [DELETE] [speech.js](file:///c:/Users/ESHAN%20JAIN/.gemini/antigravity/playground/silent-sun/src/utils/speech.js)

## Verification Plan

### Automated Tests
1. **Build verification**: Run `npm run build` to ensure the production bundle compiles without errors
2. **Dev server**: Run `npm run dev` and verify the app loads at `http://localhost:5173`

### Browser Verification
Using the browser tool, verify each page renders correctly:
1. Dashboard loads with hero, category cards, and stats
2. Cheatsheets page shows grid of cheatsheets, clicking opens viewer
3. Resource library search and tag filters work
4. Playground code editor renders with syntax highlighting
5. Revision mode flashcards flip and quizzes score correctly
6. Blog section shows posts
7. Dark/light mode toggle works across all pages
8. Sidebar navigation works for all routes
9. Mobile responsive layout (resize browser)

### Manual Verification
- User should open the site in a mobile browser to verify responsive design
- User should try PDF download for cheatsheets
- User should deploy to GitHub Pages using `npm run deploy`
