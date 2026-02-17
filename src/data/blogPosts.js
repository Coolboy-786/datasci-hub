export const blogPosts = [
    {
        id: 1,
        title: 'The Rise of Small Language Models (SLMs) in 2026',
        author: 'DataSci Hub',
        date: '2026-02-15',
        category: 'AI Trends',
        tags: ['LLMs', 'SLMs', 'Edge Computing'],
        readTime: '5 min',
        excerpt: 'While large language models grab headlines, small language models are quietly revolutionizing edge computing and mobile AI applications.',
        content: `Small Language Models (SLMs) are emerging as a practical alternative to their larger counterparts. With parameter counts under 7 billion, these models can run on consumer hardware, making AI accessible to everyone.

**Key Advantages of SLMs:**
- Lower computational costs
- Faster inference times
- Privacy-friendly (local execution)
- Customizable for domain-specific tasks

**Popular SLMs in 2026:**
- Phi-3 Mini (3.8B parameters)
- Gemma 2B
- Llama 3.2 (1B and 3B)
- Mistral 7B

**When to use SLMs vs LLMs:**
- SLMs: summarization, classification, code completion, chatbots
- LLMs: complex reasoning, multi-step planning, creative writing

The trend is clear: not every AI task needs a 70B+ parameter model. Start small, optimize, and scale only when needed.`,
    },
    {
        id: 2,
        title: 'Feature Engineering Best Practices for ML',
        author: 'DataSci Hub',
        date: '2026-02-10',
        category: 'Machine Learning',
        tags: ['Feature Engineering', 'ML Pipeline', 'Data Prep'],
        readTime: '7 min',
        excerpt: 'Good features are the backbone of any successful ML model. Here are battle-tested strategies for creating powerful features.',
        content: `Feature engineering remains one of the most impactful steps in the ML pipeline. Here's a comprehensive guide:

**Numerical Features:**
- Log transform for skewed distributions
- Binning continuous variables
- Polynomial features for non-linear relationships
- Rolling statistics for time series

**Categorical Features:**
- One-hot encoding for low cardinality
- Target encoding for high cardinality
- Frequency encoding
- Binary encoding

**Text Features:**
- TF-IDF vectorization
- Word embeddings (Word2Vec, FastText)
- Sentence embeddings (Sentence-BERT)
- Character n-grams for typos/names

**Date/Time Features:**
- Day of week, month, quarter
- Is weekend/holiday
- Time since last event
- Cyclical encoding (sin/cos)

**Pro Tips:**
1. Always do EDA before feature engineering
2. Use cross-validation to evaluate features
3. Remove features with near-zero variance
4. Check for data leakage
5. Document your feature engineering pipeline`,
    },
    {
        id: 3,
        title: 'SQL Window Functions: A Complete Guide',
        author: 'DataSci Hub',
        date: '2026-02-05',
        category: 'SQL',
        tags: ['SQL', 'Window Functions', 'Analytics'],
        readTime: '8 min',
        excerpt: 'Master window functions to write more powerful and elegant SQL queries. From ROW_NUMBER to NTILE, we cover them all.',
        content: `Window functions perform calculations across a set of table rows related to the current row, without collapsing the result.

**Basic Syntax:**
function() OVER (PARTITION BY col ORDER BY col ROWS/RANGE frame)

**Ranking Functions:**
- ROW_NUMBER(): unique sequential integer
- RANK(): same rank for ties, gaps after
- DENSE_RANK(): same rank for ties, no gaps
- NTILE(n): distributes rows into n buckets

**Aggregate Window Functions:**
- SUM() OVER(): running total
- AVG() OVER(): moving average
- COUNT() OVER(): running count
- MIN/MAX() OVER(): running min/max

**Offset Functions:**
- LAG(col, n): value from n rows before
- LEAD(col, n): value from n rows after
- FIRST_VALUE(): first value in window
- LAST_VALUE(): last value in window

**Frame Specification:**
- ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW
- ROWS BETWEEN 3 PRECEDING AND 3 FOLLOWING
- RANGE BETWEEN INTERVAL '7' DAY PRECEDING AND CURRENT ROW

Window functions are essential for analytics, reporting, and data transformation tasks.`,
    },
    {
        id: 4,
        title: 'Getting Started with MLOps in 2026',
        author: 'DataSci Hub',
        date: '2026-01-28',
        category: 'MLOps',
        tags: ['MLOps', 'Deployment', 'CI/CD', 'ML Pipeline'],
        readTime: '6 min',
        excerpt: 'MLOps bridges the gap between ML experimentation and production. Learn the essential tools and practices.',
        content: `MLOps combines ML, DevOps, and Data Engineering to deploy and maintain ML systems in production reliably.

**Core MLOps Principles:**
1. Version everything (code, data, models, configs)
2. Automate testing and validation
3. Monitor model performance in production
4. Enable reproducibility
5. Continuous training and deployment

**Essential Tools:**
- Experiment Tracking: MLflow, Weights & Biases, Neptune
- Feature Store: Feast, Tecton
- Model Registry: MLflow, Vertex AI
- Orchestration: Airflow, Prefect, Dagster
- Serving: TorchServe, TF Serving, BentoML
- Monitoring: Evidently AI, WhyLabs, Arize

**Typical MLOps Pipeline:**
1. Data ingestion & validation
2. Feature engineering & storage
3. Model training & evaluation
4. Model registration & approval
5. Deployment (canary/blue-green)
6. Monitoring & retraining triggers

Start simple: version your code with Git, track experiments with MLflow, and deploy with Docker. Scale complexity as needed.`,
    },
    {
        id: 5,
        title: 'Top 10 Python Libraries Every Data Scientist Should Know',
        author: 'DataSci Hub',
        date: '2026-01-20',
        category: 'Python',
        tags: ['Python', 'Libraries', 'Data Science'],
        readTime: '4 min',
        excerpt: 'From data manipulation to deep learning, these Python libraries form the essential toolkit for any data scientist.',
        content: `Here are the must-know Python libraries for data science in 2026:

1. **NumPy** - Foundation for numerical computing
2. **Pandas** - Data manipulation and analysis
3. **Matplotlib** - Comprehensive plotting
4. **Seaborn** - Statistical data visualization
5. **Scikit-learn** - Machine learning algorithms
6. **TensorFlow/PyTorch** - Deep learning frameworks
7. **XGBoost/LightGBM** - Gradient boosting
8. **NLTK/spaCy** - Natural language processing
9. **Plotly** - Interactive visualizations
10. **Polars** - Fast DataFrame library (rising star)

**Honorable Mentions:**
- Statsmodels for statistical modeling
- PySpark for big data processing
- Streamlit for quick ML dashboards
- Hugging Face Transformers for NLP/LLMs

Master these libraries and you'll be well-equipped for any data science challenge.`,
    },
];
