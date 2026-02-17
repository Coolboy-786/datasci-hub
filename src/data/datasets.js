export const datasets = {
    iris: {
        name: 'Iris Dataset',
        description: 'Classic flower classification dataset with 4 features and 3 species.',
        columns: ['sepal_length', 'sepal_width', 'petal_length', 'petal_width', 'species'],
        rows: [
            [5.1, 3.5, 1.4, 0.2, 'setosa'],
            [4.9, 3.0, 1.4, 0.2, 'setosa'],
            [4.7, 3.2, 1.3, 0.2, 'setosa'],
            [7.0, 3.2, 4.7, 1.4, 'versicolor'],
            [6.4, 3.2, 4.5, 1.5, 'versicolor'],
            [6.9, 3.1, 4.9, 1.5, 'versicolor'],
            [6.3, 3.3, 6.0, 2.5, 'virginica'],
            [5.8, 2.7, 5.1, 1.9, 'virginica'],
            [7.1, 3.0, 5.9, 2.1, 'virginica'],
            [6.5, 3.0, 5.8, 2.2, 'virginica'],
        ],
    },
    titanic: {
        name: 'Titanic Dataset',
        description: 'Passenger survival data from the Titanic disaster.',
        columns: ['PassengerId', 'Survived', 'Pclass', 'Name', 'Sex', 'Age', 'Fare'],
        rows: [
            [1, 0, 3, 'Braund, Mr. Owen', 'male', 22, 7.25],
            [2, 1, 1, 'Cumings, Mrs. John', 'female', 38, 71.28],
            [3, 1, 3, 'Heikkinen, Miss. Laina', 'female', 26, 7.92],
            [4, 1, 1, 'Futrelle, Mrs. Jacques', 'female', 35, 53.10],
            [5, 0, 3, 'Allen, Mr. William', 'male', 35, 8.05],
            [6, 0, 3, 'Moran, Mr. James', 'male', null, 8.46],
            [7, 0, 1, 'McCarthy, Mr. Timothy', 'male', 54, 51.86],
            [8, 0, 3, 'Palsson, Master. Gosta', 'male', 2, 21.08],
            [9, 1, 3, 'Johnson, Mrs. Oscar', 'female', 27, 11.13],
            [10, 1, 2, 'Nasser, Mrs. Nicholas', 'female', 14, 30.07],
        ],
    },
    stocks: {
        name: 'Stock Market Time Series',
        description: 'Sample daily stock price data for time series analysis.',
        columns: ['Date', 'Open', 'High', 'Low', 'Close', 'Volume'],
        rows: [
            ['2024-01-02', 185.2, 187.1, 184.8, 186.5, 1250000],
            ['2024-01-03', 186.5, 188.3, 185.9, 187.8, 1180000],
            ['2024-01-04', 187.8, 189.0, 186.2, 186.9, 1320000],
            ['2024-01-05', 186.9, 188.5, 185.1, 187.2, 1410000],
            ['2024-01-08', 187.2, 190.1, 187.0, 189.5, 1560000],
            ['2024-01-09', 189.5, 191.2, 188.8, 190.3, 1480000],
            ['2024-01-10', 190.3, 192.0, 189.5, 191.8, 1620000],
            ['2024-01-11', 191.8, 193.5, 190.2, 192.1, 1380000],
            ['2024-01-12', 192.1, 194.0, 191.5, 193.5, 1720000],
            ['2024-01-15', 193.5, 195.2, 192.8, 194.8, 1590000],
        ],
    },
};

export const codeExamples = [
    {
        id: 'pandas-basics',
        title: 'Pandas DataFrame Basics',
        language: 'python',
        dataset: 'iris',
        code: `import pandas as pd

# Load the Iris dataset
df = pd.read_csv("iris.csv")

# Display first 5 rows
print(df.head())

# Basic statistics
print("\\nShape:", df.shape)
print("\\nDescribe:")
print(df.describe())

# Group by species
print("\\nMean by species:")
print(df.groupby("species").mean())`,
        output: `   sepal_length  sepal_width  petal_length  petal_width    species
0           5.1          3.5           1.4          0.2     setosa
1           4.9          3.0           1.4          0.2     setosa
2           4.7          3.2           1.3          0.2     setosa
3           7.0          3.2           4.7          1.4  versicolor
4           6.4          3.2           4.5          1.5  versicolor

Shape: (10, 5)

Describe:
       sepal_length  sepal_width  petal_length  petal_width
count     10.000000    10.000000     10.000000    10.000000
mean       6.170000     3.120000      3.660000     1.370000
std        0.807465     0.209762      1.886236     0.878268

Mean by species:
            sepal_length  sepal_width  petal_length  petal_width
species
setosa              4.90         3.23          1.37         0.20
versicolor          6.77         3.17          4.70         1.47
virginica           6.43         3.00          5.73         2.18`,
    },
    {
        id: 'sql-joins',
        title: 'SQL JOIN Examples',
        language: 'sql',
        code: `-- Inner Join: Get customer orders
SELECT c.name, o.order_id, o.total
FROM customers c
INNER JOIN orders o ON c.id = o.customer_id
WHERE o.total > 100
ORDER BY o.total DESC;

-- Window Function: Running total
SELECT 
    date,
    amount,
    SUM(amount) OVER (
        ORDER BY date
        ROWS UNBOUNDED PRECEDING
    ) AS running_total
FROM transactions;

-- CTE with Ranking
WITH ranked_sales AS (
    SELECT 
        salesperson,
        region,
        total_sales,
        RANK() OVER (
            PARTITION BY region 
            ORDER BY total_sales DESC
        ) AS rank
    FROM sales
)
SELECT * FROM ranked_sales WHERE rank <= 3;`,
        output: `-- Result of Inner Join:
name           | order_id | total
---------------|----------|------
Alice Johnson  | 1042     | 299.99
Bob Smith      | 1038     | 189.50
Carol Davis    | 1045     | 155.00

-- Running Total:
date       | amount  | running_total
-----------|---------|-------------
2024-01-01 | 100.00  | 100.00
2024-01-02 | 250.00  | 350.00
2024-01-03 | 75.00   | 425.00

-- Top 3 by Region:
salesperson | region | total_sales | rank
------------|--------|-------------|-----
John        | East   | 50000       | 1
Sarah       | East   | 45000       | 2
Mike        | East   | 42000       | 3`,
    },
    {
        id: 'matplotlib-viz',
        title: 'Data Visualization',
        language: 'python',
        code: `import matplotlib.pyplot as plt
import numpy as np

# Create sample data
x = np.linspace(0, 10, 100)
y1 = np.sin(x)
y2 = np.cos(x)

# Create figure with subplots
fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(12, 5))

# Plot 1: Line chart
ax1.plot(x, y1, label='sin(x)', color='#338bff', linewidth=2)
ax1.plot(x, y2, label='cos(x)', color='#f97316', linewidth=2)
ax1.set_title('Trigonometric Functions')
ax1.legend()
ax1.grid(True, alpha=0.3)

# Plot 2: Histogram
data = np.random.normal(0, 1, 1000)
ax2.hist(data, bins=30, color='#22c55e', edgecolor='white')
ax2.set_title('Normal Distribution')
ax2.set_xlabel('Value')
ax2.set_ylabel('Frequency')

plt.tight_layout()
plt.savefig('visualization.png', dpi=150)
plt.show()`,
        output: `[Figure displayed with two subplots]

Left plot: Smooth sine and cosine curves
- Blue line: sin(x) oscillating between -1 and 1
- Orange line: cos(x) phase-shifted by π/2
- Grid lines visible, legend in upper right

Right plot: Bell-shaped histogram
- 30 bins showing normal distribution
- Mean ≈ 0, Std ≈ 1
- Green bars with white edges
- 1000 data points

Figure saved as 'visualization.png' at 150 DPI`,
    },
    {
        id: 'sklearn-model',
        title: 'ML Model Training',
        language: 'python',
        dataset: 'iris',
        code: `from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import classification_report
import pandas as pd

# Load data
df = pd.read_csv("iris.csv")
X = df.drop("species", axis=1)
y = df["species"]

# Split
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)

# Train Random Forest
model = RandomForestClassifier(n_estimators=100, random_state=42)
model.fit(X_train, y_train)

# Evaluate
y_pred = model.predict(X_test)
print(classification_report(y_test, y_pred))

# Feature importance
for feat, imp in zip(X.columns, model.feature_importances_):
    print(f"{feat}: {imp:.4f}")`,
        output: `              precision  recall  f1-score  support

      setosa      1.00    1.00      1.00        3
  versicolor      1.00    0.67      0.80        3
   virginica      0.75    1.00      0.86        4

    accuracy                        0.90       10
   macro avg      0.92    0.89      0.89       10
weighted avg      0.91    0.90      0.89       10

Feature Importance:
sepal_length: 0.0892
sepal_width: 0.0234
petal_length: 0.4156
petal_width: 0.4718`,
    },
    {
        id: 'time-series',
        title: 'Time Series Analysis',
        language: 'python',
        dataset: 'stocks',
        code: `import pandas as pd
import numpy as np

# Load stock data
df = pd.read_csv("stocks.csv")
df["Date"] = pd.to_datetime(df["Date"])
df = df.set_index("Date")

# Calculate returns
df["Daily_Return"] = df["Close"].pct_change()

# Moving averages
df["MA_3"] = df["Close"].rolling(window=3).mean()
df["MA_5"] = df["Close"].rolling(window=5).mean()

# Volatility (3-day rolling std of returns)
df["Volatility"] = df["Daily_Return"].rolling(window=3).std()

print(df[["Close", "Daily_Return", "MA_3", "Volatility"]].tail(7))
print(f"\\nTotal Return: {((df['Close'].iloc[-1] / df['Close'].iloc[0]) - 1) * 100:.2f}%")
print(f"Avg Daily Return: {df['Daily_Return'].mean() * 100:.3f}%")
print(f"Max Daily Return: {df['Daily_Return'].max() * 100:.3f}%")`,
        output: `             Close  Daily_Return     MA_3  Volatility
Date
2024-01-08  189.5      0.01230   187.87     0.00854
2024-01-09  190.3      0.00422   189.23     0.00731
2024-01-10  191.8      0.00788   190.53     0.00404
2024-01-11  192.1      0.00156   191.40     0.00324
2024-01-12  193.5      0.00729   192.47     0.00342
2024-01-15  194.8      0.00672   193.47     0.00309

Total Return: 4.45%
Avg Daily Return: 0.491%
Max Daily Return: 1.230%`,
    },
];
