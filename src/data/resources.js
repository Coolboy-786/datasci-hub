export const resources = [
    // Python - Beginner
    { id: 1, title: 'Python Official Tutorial', url: 'https://docs.python.org/3/tutorial/', category: 'Python', level: 'beginner', tags: ['Python', 'Basics'], type: 'Documentation', desc: 'The official Python tutorial covering all fundamentals.' },
    { id: 2, title: 'Automate the Boring Stuff', url: 'https://automatetheboringstuff.com/', category: 'Python', level: 'beginner', tags: ['Python', 'Automation'], type: 'Tutorial', desc: 'Practical programming for total beginners by Al Sweigart.' },
    { id: 3, title: 'Real Python Tutorials', url: 'https://realpython.com/', category: 'Python', level: 'beginner', tags: ['Python', 'Tutorials'], type: 'Tutorial', desc: 'High-quality Python tutorials and articles for all levels.' },
    { id: 4, title: 'W3Schools Python', url: 'https://www.w3schools.com/python/', category: 'Python', level: 'beginner', tags: ['Python', 'Basics'], type: 'Tutorial', desc: 'Interactive Python tutorial with try-it-yourself examples.' },

    // Python - Intermediate
    { id: 5, title: 'Pandas Documentation', url: 'https://pandas.pydata.org/docs/', category: 'Python', level: 'intermediate', tags: ['Pandas', 'DataFrames'], type: 'Documentation', desc: 'Official Pandas user guide and API reference.' },
    { id: 6, title: 'NumPy User Guide', url: 'https://numpy.org/doc/stable/user/', category: 'Python', level: 'intermediate', tags: ['NumPy', 'Arrays'], type: 'Documentation', desc: 'Comprehensive guide to NumPy array operations.' },
    { id: 7, title: 'Matplotlib Tutorials', url: 'https://matplotlib.org/stable/tutorials/', category: 'Visualization', level: 'intermediate', tags: ['Matplotlib', 'Charts', 'Visualization'], type: 'Tutorial', desc: 'Official Matplotlib tutorial gallery with examples.' },
    { id: 8, title: 'Seaborn Tutorial', url: 'https://seaborn.pydata.org/tutorial.html', category: 'Visualization', level: 'intermediate', tags: ['Seaborn', 'Visualization', 'Statistics'], type: 'Tutorial', desc: 'Statistical data visualization with Seaborn.' },

    // SQL
    { id: 9, title: 'SQLBolt', url: 'https://sqlbolt.com/', category: 'SQL', level: 'beginner', tags: ['SQL', 'Basics', 'Interactive'], type: 'Tutorial', desc: 'Learn SQL with simple interactive exercises.' },
    { id: 10, title: 'Mode SQL Tutorial', url: 'https://mode.com/sql-tutorial/', category: 'SQL', level: 'intermediate', tags: ['SQL', 'Analytics'], type: 'Tutorial', desc: 'SQL tutorial for data analysis with real datasets.' },
    { id: 11, title: 'PostgreSQL Documentation', url: 'https://www.postgresql.org/docs/', category: 'SQL', level: 'advanced', tags: ['SQL', 'PostgreSQL'], type: 'Documentation', desc: 'Official PostgreSQL documentation and reference.' },
    { id: 12, title: 'LeetCode SQL Problems', url: 'https://leetcode.com/problemset/database/', category: 'SQL', level: 'intermediate', tags: ['SQL', 'Practice'], type: 'Practice', desc: 'Practice SQL problems ranging from easy to hard.' },

    // Machine Learning
    { id: 13, title: 'Scikit-learn User Guide', url: 'https://scikit-learn.org/stable/user_guide.html', category: 'Machine Learning', level: 'intermediate', tags: ['ML', 'Scikit-learn'], type: 'Documentation', desc: 'Complete guide to scikit-learn with algorithms and examples.' },
    { id: 14, title: 'Andrew Ng ML Course', url: 'https://www.coursera.org/learn/machine-learning', category: 'Machine Learning', level: 'beginner', tags: ['ML', 'Course', 'Stanford'], type: 'Course', desc: 'The classic machine learning course by Andrew Ng.' },
    { id: 15, title: 'Hands-On ML (GitHub)', url: 'https://github.com/ageron/handson-ml3', category: 'Machine Learning', level: 'intermediate', tags: ['ML', 'Deep Learning', 'Notebooks'], type: 'Tutorial', desc: 'Jupyter notebooks from Hands-On ML with Scikit-Learn, Keras & TF.' },
    { id: 16, title: 'StatQuest (YouTube)', url: 'https://www.youtube.com/@statquest', category: 'Machine Learning', level: 'beginner', tags: ['ML', 'Statistics', 'Video'], type: 'Video', desc: 'Statistics and ML concepts explained clearly with fun.' },
    { id: 17, title: 'Kaggle Learn', url: 'https://www.kaggle.com/learn', category: 'Machine Learning', level: 'beginner', tags: ['ML', 'Python', 'Pandas', 'Interactive'], type: 'Course', desc: 'Free micro-courses on ML, Python, SQL, and more.' },

    // Deep Learning / AI
    { id: 18, title: 'Deep Learning Book', url: 'https://www.deeplearningbook.org/', category: 'AI & Deep Learning', level: 'advanced', tags: ['Deep Learning', 'Theory'], type: 'Book', desc: 'The definitive deep learning textbook by Goodfellow, Bengio, Courville.' },
    { id: 19, title: 'fast.ai Courses', url: 'https://www.fast.ai/', category: 'AI & Deep Learning', level: 'intermediate', tags: ['Deep Learning', 'PyTorch', 'Course'], type: 'Course', desc: 'Practical deep learning courses with top-down teaching approach.' },
    { id: 20, title: 'TensorFlow Tutorials', url: 'https://www.tensorflow.org/tutorials', category: 'AI & Deep Learning', level: 'intermediate', tags: ['TensorFlow', 'Keras', 'Tutorials'], type: 'Tutorial', desc: 'Official TensorFlow tutorials for beginners and advanced users.' },
    { id: 21, title: 'PyTorch Tutorials', url: 'https://pytorch.org/tutorials/', category: 'AI & Deep Learning', level: 'intermediate', tags: ['PyTorch', 'Deep Learning'], type: 'Tutorial', desc: 'Official PyTorch tutorials with runnable notebooks.' },
    { id: 22, title: 'Hugging Face Course', url: 'https://huggingface.co/learn/nlp-course', category: 'AI & Deep Learning', level: 'intermediate', tags: ['NLP', 'Transformers', 'Course'], type: 'Course', desc: 'Free NLP course using Transformers library.' },
    { id: 23, title: 'Attention Is All You Need', url: 'https://arxiv.org/abs/1706.03762', category: 'AI & Deep Learning', level: 'advanced', tags: ['Transformers', 'NLP', 'Paper'], type: 'Paper', desc: 'The groundbreaking Transformer architecture paper.' },

    // Statistics & Math
    { id: 24, title: 'Khan Academy Statistics', url: 'https://www.khanacademy.org/math/statistics-probability', category: 'Statistics', level: 'beginner', tags: ['Statistics', 'Probability', 'Math'], type: 'Course', desc: 'Free comprehensive statistics and probability course.' },
    { id: 25, title: 'Seeing Theory', url: 'https://seeing-theory.brown.edu/', category: 'Statistics', level: 'beginner', tags: ['Statistics', 'Probability', 'Visualization'], type: 'Interactive', desc: 'Beautiful visual introduction to probability and statistics.' },
    { id: 26, title: '3Blue1Brown (YouTube)', url: 'https://www.youtube.com/@3blue1brown', category: 'Statistics', level: 'intermediate', tags: ['Math', 'Linear Algebra', 'Calculus', 'Video'], type: 'Video', desc: 'Stunning visual explanations of mathematical concepts.' },

    // Data Engineering / Tools
    { id: 27, title: 'Git & GitHub Guide', url: 'https://guides.github.com/introduction/git-handbook/', category: 'Tools', level: 'beginner', tags: ['Git', 'Version Control'], type: 'Tutorial', desc: 'Introduction to Git and GitHub for version control.' },
    { id: 28, title: 'Docker for Data Science', url: 'https://docs.docker.com/get-started/', category: 'Tools', level: 'intermediate', tags: ['Docker', 'DevOps'], type: 'Documentation', desc: 'Getting started with Docker for reproducible environments.' },

    // NLP
    { id: 29, title: 'Speech and Language Processing', url: 'https://web.stanford.edu/~jurafsky/slp3/', category: 'AI & Deep Learning', level: 'advanced', tags: ['NLP', 'Textbook', 'Linguistics'], type: 'Book', desc: 'Comprehensive NLP textbook by Jurafsky & Martin (free online).' },
    { id: 30, title: 'spaCy 101', url: 'https://spacy.io/usage/spacy-101', category: 'AI & Deep Learning', level: 'intermediate', tags: ['NLP', 'spaCy', 'Python'], type: 'Tutorial', desc: 'Getting started with spaCy for NLP in Python.' },

    // Time Series
    { id: 31, title: 'Forecasting: Principles & Practice', url: 'https://otexts.com/fpp3/', category: 'Machine Learning', level: 'intermediate', tags: ['Time Series', 'Forecasting', 'R'], type: 'Book', desc: 'Free online textbook on time series forecasting.' },

    // Computer Vision
    { id: 32, title: 'CS231n: CNNs for Visual Recognition', url: 'http://cs231n.stanford.edu/', category: 'AI & Deep Learning', level: 'advanced', tags: ['Computer Vision', 'CNN', 'Stanford'], type: 'Course', desc: 'Stanford course on deep learning for computer vision.' },
];

export const allTags = [...new Set(resources.flatMap(r => r.tags))].sort();
export const allCategories = [...new Set(resources.map(r => r.category))].sort();
export const allLevels = ['beginner', 'intermediate', 'advanced'];
export const allTypes = [...new Set(resources.map(r => r.type))].sort();
