export const quizzes = [
    {
        id: 'python-fundamentals',
        title: 'Python Fundamentals',
        category: 'Python',
        icon: '🐍',
        questions: [
            { q: 'What is the output of `type([])` in Python?', options: ["<class 'list'>", "<class 'array'>", "<class 'tuple'>", "<class 'set'>"], answer: 0 },
            { q: 'Which method adds an element to the end of a list?', options: ['insert()', 'add()', 'append()', 'extend()'], answer: 2 },
            { q: 'What does `"hello"[1:3]` return?', options: ['"hel"', '"el"', '"ell"', '"he"'], answer: 1 },
            { q: 'Which is NOT a valid Python data type?', options: ['dict', 'tuple', 'array', 'set'], answer: 2 },
            { q: 'What does `len({1, 2, 2, 3})` return?', options: ['4', '3', '2', 'Error'], answer: 1 },
            { q: 'How do you create a virtual environment?', options: ['python -m venv myenv', 'pip install venv', 'python create venv', 'virtualenv --new'], answer: 0 },
            { q: 'What is the output of `bool("")`?', options: ['True', 'False', '"False"', 'Error'], answer: 1 },
            { q: 'Which keyword is used for exception handling?', options: ['catch', 'except', 'handle', 'error'], answer: 1 },
            { q: 'What does `*args` allow in a function?', options: ['Keyword arguments', 'Variable positional arguments', 'Default arguments', 'Type hints'], answer: 1 },
            { q: 'What is a list comprehension?', options: ['A way to sort lists', 'A compact way to create lists', 'A list method', 'A type of loop'], answer: 1 },
        ]
    },
    {
        id: 'sql-mastery',
        title: 'SQL Mastery',
        category: 'SQL',
        icon: '🗃️',
        questions: [
            { q: 'Which JOIN returns all rows from the left table?', options: ['INNER JOIN', 'RIGHT JOIN', 'LEFT JOIN', 'CROSS JOIN'], answer: 2 },
            { q: 'What does GROUP BY do?', options: ['Sorts results', 'Groups rows with same values', 'Filters rows', 'Joins tables'], answer: 1 },
            { q: 'Which clause filters grouped results?', options: ['WHERE', 'HAVING', 'FILTER', 'GROUP BY'], answer: 1 },
            { q: 'What does COALESCE do?', options: ['Joins strings', 'Returns first non-null value', 'Counts nulls', 'Removes duplicates'], answer: 1 },
            { q: 'ROW_NUMBER() is a...?', options: ['Aggregate function', 'String function', 'Window function', 'Date function'], answer: 2 },
            { q: 'What does UNION ALL do vs UNION?', options: ['Removes duplicates', 'Keeps duplicates', 'Sorts results', 'Joins tables'], answer: 1 },
            { q: 'Which is correct for a subquery?', options: ['SELECT * FROM (SELECT ...)', 'SELECT * IN (SELECT ...)', 'SELECT * WITH (SELECT ...)', 'SELECT * AS (SELECT ...)'], answer: 0 },
            { q: 'What does LAG() do?', options: ['Gets next row value', 'Gets previous row value', 'Creates delay', 'Slows query'], answer: 1 },
            { q: 'A CTE starts with which keyword?', options: ['CREATE', 'DEFINE', 'WITH', 'AS'], answer: 2 },
            { q: 'DENSE_RANK() differs from RANK() how?', options: ['No gaps in ranking', 'Faster execution', 'Handles nulls', 'Works on strings'], answer: 0 },
        ]
    },
    {
        id: 'ml-concepts',
        title: 'Machine Learning Concepts',
        category: 'Machine Learning',
        icon: '🤖',
        questions: [
            { q: 'What is overfitting?', options: ['Model too simple', 'Model memorizes training data', 'Model underfits', 'Model is too slow'], answer: 1 },
            { q: 'Which metric is best for imbalanced classification?', options: ['Accuracy', 'F1-Score', 'R-squared', 'MAE'], answer: 1 },
            { q: 'Random Forest is an example of...?', options: ['Boosting', 'Bagging', 'Stacking', 'Blending'], answer: 1 },
            { q: 'What does the learning rate control?', options: ['Number of features', 'Step size in optimization', 'Number of trees', 'Batch size'], answer: 1 },
            { q: 'K-Means is what type of learning?', options: ['Supervised', 'Unsupervised', 'Reinforcement', 'Semi-supervised'], answer: 1 },
            { q: 'What is regularization?', options: ['Data cleaning', 'Preventing overfitting', 'Feature engineering', 'Data augmentation'], answer: 1 },
            { q: 'Precision is defined as...?', options: ['TP/(TP+FN)', 'TP/(TP+FP)', 'TN/(TN+FP)', '(TP+TN)/Total'], answer: 1 },
            { q: 'Which algorithm uses hyperplanes?', options: ['Decision Tree', 'SVM', 'KNN', 'Naive Bayes'], answer: 1 },
            { q: 'Cross-validation helps with...?', options: ['Feature selection', 'Reliable evaluation', 'Data cleaning', 'Faster training'], answer: 1 },
            { q: 'Gradient Descent minimizes the...?', options: ['Dataset', 'Loss function', 'Number of features', 'Training time'], answer: 1 },
        ]
    },
    {
        id: 'deep-learning-ai',
        title: 'Deep Learning & AI',
        category: 'AI',
        icon: '🧠',
        questions: [
            { q: 'What activation function is commonly used in hidden layers?', options: ['Sigmoid', 'ReLU', 'Softmax', 'Tanh'], answer: 1 },
            { q: 'CNNs are primarily used for...?', options: ['Text data', 'Tabular data', 'Image data', 'Audio only'], answer: 2 },
            { q: 'What problem do LSTMs solve?', options: ['Image classification', 'Vanishing gradient', 'Data cleaning', 'Feature scaling'], answer: 1 },
            { q: 'Transformers use which mechanism?', options: ['Convolution', 'Recurrence', 'Attention', 'Pooling'], answer: 2 },
            { q: 'Dropout is used for...?', options: ['Speed', 'Regularization', 'Data augmentation', 'Optimization'], answer: 1 },
            { q: 'Batch Normalization normalizes...?', options: ['Input data', 'Activations in layers', 'Weights', 'Loss values'], answer: 1 },
            { q: 'BERT is what type of model?', options: ['Generative', 'Bidirectional encoder', 'Decoder only', 'CNN-based'], answer: 1 },
            { q: 'Transfer learning means...?', options: ['Training from scratch', 'Using pre-trained weights', 'Transferring data', 'Moving to GPU'], answer: 1 },
            { q: 'GANs consist of which two networks?', options: ['Encoder & Decoder', 'Generator & Discriminator', 'CNN & RNN', 'Teacher & Student'], answer: 1 },
            { q: 'Adam optimizer combines...?', options: ['SGD & RMSprop', 'Momentum & AdaGrad', 'SGD & AdaGrad', 'RMSprop & Momentum'], answer: 1 },
        ]
    },
];
