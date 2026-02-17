export const cheatsheets = [
    {
        id: 'python-basics',
        title: 'Python Basics',
        category: 'Python',
        icon: '🐍',
        color: 'from-blue-500 to-cyan-500',
        description: 'Variables, data types, control flow, functions, and OOP fundamentals',
        sections: [
            {
                title: 'Variables & Data Types',
                items: [
                    { label: 'Integer', code: 'x = 42', note: 'Whole numbers' },
                    { label: 'Float', code: 'pi = 3.14159', note: 'Decimal numbers' },
                    { label: 'String', code: 'name = "DataSci"', note: 'Text data' },
                    { label: 'Boolean', code: 'is_valid = True', note: 'True/False' },
                    { label: 'List', code: 'nums = [1, 2, 3, 4]', note: 'Ordered, mutable' },
                    { label: 'Tuple', code: 'point = (3, 4)', note: 'Ordered, immutable' },
                    { label: 'Dictionary', code: 'data = {"key": "value"}', note: 'Key-value pairs' },
                    { label: 'Set', code: 'unique = {1, 2, 3}', note: 'Unique elements' },
                    { label: 'Type check', code: 'type(x)  # <class \'int\'>', note: 'Check type' },
                    { label: 'Type cast', code: 'str(42)  # "42"', note: 'Convert types' },
                ]
            },
            {
                title: 'Control Flow',
                items: [
                    { label: 'If/Elif/Else', code: 'if x > 0:\n    print("pos")\nelif x == 0:\n    print("zero")\nelse:\n    print("neg")' },
                    { label: 'For Loop', code: 'for i in range(10):\n    print(i)' },
                    { label: 'While Loop', code: 'while x > 0:\n    x -= 1' },
                    { label: 'List Comprehension', code: 'squares = [x**2 for x in range(10)]' },
                    { label: 'Dict Comprehension', code: '{k: v for k, v in pairs}' },
                    { label: 'Ternary', code: 'result = "yes" if condition else "no"' },
                    { label: 'Enumerate', code: 'for i, val in enumerate(lst):\n    print(i, val)' },
                    { label: 'Zip', code: 'for a, b in zip(list1, list2):\n    print(a, b)' },
                ]
            },
            {
                title: 'Functions',
                items: [
                    { label: 'Basic Function', code: 'def greet(name):\n    return f"Hello, {name}!"' },
                    { label: 'Default Args', code: 'def power(x, n=2):\n    return x ** n' },
                    { label: '*args', code: 'def add(*args):\n    return sum(args)' },
                    { label: '**kwargs', code: 'def info(**kwargs):\n    for k, v in kwargs.items():\n        print(f"{k}: {v}")' },
                    { label: 'Lambda', code: 'square = lambda x: x ** 2' },
                    { label: 'Map', code: 'list(map(lambda x: x*2, nums))' },
                    { label: 'Filter', code: 'list(filter(lambda x: x > 0, nums))' },
                    { label: 'Decorator', code: 'def timer(func):\n    def wrapper(*args):\n        start = time.time()\n        result = func(*args)\n        print(f"{time.time()-start:.2f}s")\n        return result\n    return wrapper' },
                ]
            },
            {
                title: 'OOP Basics',
                items: [
                    { label: 'Class', code: 'class Dog:\n    def __init__(self, name):\n        self.name = name\n    \n    def bark(self):\n        return f"{self.name} says Woof!"' },
                    { label: 'Inheritance', code: 'class Puppy(Dog):\n    def __init__(self, name, toy):\n        super().__init__(name)\n        self.toy = toy' },
                    { label: 'Property', code: '@property\ndef full_name(self):\n    return f"{self.first} {self.last}"' },
                    { label: 'Static Method', code: '@staticmethod\ndef is_valid(value):\n    return value > 0' },
                    { label: 'Class Method', code: '@classmethod\ndef from_string(cls, s):\n    return cls(*s.split(","))' },
                ]
            },
            {
                title: 'String Operations',
                items: [
                    { label: 'F-string', code: 'f"Name: {name}, Age: {age}"' },
                    { label: 'Split', code: '"a,b,c".split(",")  # ["a","b","c"]' },
                    { label: 'Join', code: '",".join(["a","b","c"])  # "a,b,c"' },
                    { label: 'Strip', code: '" hello ".strip()  # "hello"' },
                    { label: 'Replace', code: '"hello".replace("l","r")  # "herro"' },
                    { label: 'Slice', code: '"python"[2:5]  # "tho"' },
                    { label: 'Find', code: '"hello".find("ll")  # 2' },
                    { label: 'Upper/Lower', code: '"Hi".upper()  # "HI"' },
                ]
            },
            {
                title: 'File I/O',
                items: [
                    { label: 'Read', code: 'with open("file.txt", "r") as f:\n    content = f.read()' },
                    { label: 'Write', code: 'with open("file.txt", "w") as f:\n    f.write("Hello")' },
                    { label: 'Read Lines', code: 'with open("file.txt") as f:\n    lines = f.readlines()' },
                    { label: 'CSV Read', code: 'import csv\nwith open("data.csv") as f:\n    reader = csv.reader(f)\n    for row in reader:\n        print(row)' },
                    { label: 'JSON Read', code: 'import json\nwith open("data.json") as f:\n    data = json.load(f)' },
                    { label: 'JSON Write', code: 'with open("out.json", "w") as f:\n    json.dump(data, f, indent=2)' },
                ]
            },
        ]
    },
    {
        id: 'numpy-pandas',
        title: 'NumPy & Pandas',
        category: 'Python',
        icon: '🔢',
        color: 'from-indigo-500 to-blue-500',
        description: 'Array operations, DataFrame manipulation, groupby, merge, and pivoting',
        sections: [
            {
                title: 'NumPy Basics',
                items: [
                    { label: 'Import', code: 'import numpy as np' },
                    { label: 'Create Array', code: 'arr = np.array([1, 2, 3, 4])' },
                    { label: 'Zeros/Ones', code: 'np.zeros((3, 4))\nnp.ones((2, 3))' },
                    { label: 'Arange', code: 'np.arange(0, 10, 2)  # [0,2,4,6,8]' },
                    { label: 'Linspace', code: 'np.linspace(0, 1, 5)  # 5 evenly spaced' },
                    { label: 'Random', code: 'np.random.rand(3, 3)  # uniform\nnp.random.randn(3, 3)  # normal' },
                    { label: 'Shape', code: 'arr.shape  # (4,)\narr.reshape(2, 2)' },
                    { label: 'Indexing', code: 'arr[0]  # first element\narr[1:3]  # slice\narr[arr > 2]  # boolean' },
                ]
            },
            {
                title: 'NumPy Operations',
                items: [
                    { label: 'Element-wise', code: 'a + b, a * b, a ** 2' },
                    { label: 'Dot Product', code: 'np.dot(a, b)  # or a @ b' },
                    { label: 'Statistics', code: 'arr.mean(), arr.std(), arr.var()\narr.min(), arr.max(), arr.sum()' },
                    { label: 'Axis Ops', code: 'arr.sum(axis=0)  # col sum\narr.sum(axis=1)  # row sum' },
                    { label: 'Where', code: 'np.where(arr > 0, arr, 0)' },
                    { label: 'Unique', code: 'np.unique(arr, return_counts=True)' },
                    { label: 'Concatenate', code: 'np.concatenate([a, b], axis=0)' },
                    { label: 'Broadcasting', code: 'a = np.ones((3, 1))\nb = np.ones((1, 4))\nc = a + b  # shape (3, 4)' },
                ]
            },
            {
                title: 'Pandas Basics',
                items: [
                    { label: 'Import', code: 'import pandas as pd' },
                    { label: 'Read CSV', code: 'df = pd.read_csv("data.csv")' },
                    { label: 'Create DF', code: 'df = pd.DataFrame({\n    "name": ["A","B"],\n    "value": [1, 2]\n})' },
                    { label: 'Head/Tail', code: 'df.head(5)\ndf.tail(3)' },
                    { label: 'Info', code: 'df.info()\ndf.describe()\ndf.shape' },
                    { label: 'Columns', code: 'df.columns\ndf.dtypes' },
                    { label: 'Select', code: 'df["col"]        # Series\ndf[["a","b"]]    # DataFrame' },
                    { label: 'Iloc/Loc', code: 'df.iloc[0:5, 0:3]   # by position\ndf.loc[0:5, "col"]  # by label' },
                ]
            },
            {
                title: 'Pandas Operations',
                items: [
                    { label: 'Filter', code: 'df[df["age"] > 25]\ndf.query("age > 25 & city == \'NYC\'")' },
                    { label: 'Sort', code: 'df.sort_values("col", ascending=False)' },
                    { label: 'GroupBy', code: 'df.groupby("category")["value"].mean()\ndf.groupby("cat").agg({"val": ["sum","mean"]})' },
                    { label: 'Merge', code: 'pd.merge(df1, df2, on="key", how="inner")\npd.merge(df1, df2, left_on="a", right_on="b")' },
                    { label: 'Pivot', code: 'df.pivot_table(\n    values="sales",\n    index="region",\n    columns="product",\n    aggfunc="sum"\n)' },
                    { label: 'Missing Data', code: 'df.isnull().sum()\ndf.dropna()\ndf.fillna(0)\ndf.fillna(method="ffill")' },
                    { label: 'Apply', code: 'df["col"].apply(lambda x: x * 2)\ndf.applymap(str)' },
                    { label: 'Value Counts', code: 'df["category"].value_counts()' },
                ]
            },
            {
                title: 'Pandas Advanced',
                items: [
                    { label: 'String Ops', code: 'df["name"].str.lower()\ndf["name"].str.contains("pattern")' },
                    { label: 'DateTime', code: 'df["date"] = pd.to_datetime(df["date"])\ndf["date"].dt.year\ndf["date"].dt.month' },
                    { label: 'Resample', code: 'df.resample("M", on="date").mean()' },
                    { label: 'Rolling', code: 'df["col"].rolling(window=7).mean()' },
                    { label: 'Melt', code: 'pd.melt(df, id_vars=["id"],\n    value_vars=["a","b"])' },
                    { label: 'Explode', code: 'df.explode("list_col")' },
                    { label: 'To CSV', code: 'df.to_csv("out.csv", index=False)' },
                    { label: 'Memory', code: 'df.memory_usage(deep=True).sum()' },
                ]
            },
        ]
    },
    {
        id: 'matplotlib-seaborn',
        title: 'Matplotlib & Seaborn',
        category: 'Visualization',
        icon: '📊',
        color: 'from-rose-500 to-pink-500',
        description: 'Charts, plots, customization, and statistical visualizations',
        sections: [
            {
                title: 'Matplotlib Basics',
                items: [
                    { label: 'Import', code: 'import matplotlib.pyplot as plt' },
                    { label: 'Line Plot', code: 'plt.plot(x, y)\nplt.xlabel("X")\nplt.ylabel("Y")\nplt.title("Title")\nplt.show()' },
                    { label: 'Scatter', code: 'plt.scatter(x, y, c=colors, s=sizes, alpha=0.7)' },
                    { label: 'Bar Chart', code: 'plt.bar(categories, values)\nplt.barh(categories, values)  # horizontal' },
                    { label: 'Histogram', code: 'plt.hist(data, bins=30, edgecolor="black")' },
                    { label: 'Pie Chart', code: 'plt.pie(sizes, labels=labels, autopct="%1.1f%%")' },
                    { label: 'Subplots', code: 'fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(12,5))\nax1.plot(x, y)\nax2.bar(a, b)' },
                    { label: 'Save', code: 'plt.savefig("plot.png", dpi=300, bbox_inches="tight")' },
                ]
            },
            {
                title: 'Matplotlib Customization',
                items: [
                    { label: 'Figure Size', code: 'plt.figure(figsize=(10, 6))' },
                    { label: 'Legend', code: 'plt.legend(loc="upper right")' },
                    { label: 'Grid', code: 'plt.grid(True, alpha=0.3)' },
                    { label: 'Axis Limits', code: 'plt.xlim(0, 10)\nplt.ylim(0, 100)' },
                    { label: 'Annotation', code: 'plt.annotate("Peak", xy=(x,y),\n    xytext=(x+1,y+5),\n    arrowprops=dict(arrowstyle="->"))' },
                    { label: 'Style', code: 'plt.style.use("seaborn-v0_8-darkgrid")' },
                    { label: 'Colors', code: 'plt.plot(x, y, color="#ff6b6b",\n    linewidth=2, linestyle="--")' },
                    { label: 'Twin Axis', code: 'ax2 = ax1.twinx()\nax2.plot(x, y2, color="red")' },
                ]
            },
            {
                title: 'Seaborn',
                items: [
                    { label: 'Import', code: 'import seaborn as sns\nsns.set_theme(style="whitegrid")' },
                    { label: 'Distribution', code: 'sns.histplot(data, kde=True)\nsns.kdeplot(data)' },
                    { label: 'Box Plot', code: 'sns.boxplot(x="category", y="value", data=df)' },
                    { label: 'Violin', code: 'sns.violinplot(x="cat", y="val", data=df)' },
                    { label: 'Heatmap', code: 'sns.heatmap(df.corr(), annot=True, cmap="coolwarm")' },
                    { label: 'Pair Plot', code: 'sns.pairplot(df, hue="species")' },
                    { label: 'Cat Plot', code: 'sns.catplot(x="day", y="tip",\n    hue="sex", kind="bar", data=df)' },
                    { label: 'Reg Plot', code: 'sns.regplot(x="x", y="y", data=df)' },
                    { label: 'Count Plot', code: 'sns.countplot(x="category", data=df)' },
                    { label: 'Joint Plot', code: 'sns.jointplot(x="x", y="y", data=df, kind="hex")' },
                ]
            },
        ]
    },
    {
        id: 'sklearn-tf-pytorch',
        title: 'Scikit-learn, TF & PyTorch',
        category: 'AI & Deep Learning',
        icon: '⚙️',
        color: 'from-purple-500 to-violet-500',
        description: 'Model training, evaluation, TensorFlow/Keras, and PyTorch workflows',
        sections: [
            {
                title: 'Scikit-learn Workflow',
                items: [
                    { label: 'Import', code: 'from sklearn.model_selection import train_test_split\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.metrics import accuracy_score' },
                    { label: 'Split Data', code: 'X_train, X_test, y_train, y_test = \\\n    train_test_split(X, y, test_size=0.2, random_state=42)' },
                    { label: 'Scale', code: 'scaler = StandardScaler()\nX_train = scaler.fit_transform(X_train)\nX_test = scaler.transform(X_test)' },
                    { label: 'Train', code: 'model = RandomForestClassifier(n_estimators=100)\nmodel.fit(X_train, y_train)' },
                    { label: 'Predict', code: 'y_pred = model.predict(X_test)\nproba = model.predict_proba(X_test)' },
                    { label: 'Evaluate', code: 'from sklearn.metrics import classification_report\nprint(classification_report(y_test, y_pred))' },
                    { label: 'Cross-Val', code: 'from sklearn.model_selection import cross_val_score\nscores = cross_val_score(model, X, y, cv=5)' },
                    { label: 'Pipeline', code: 'from sklearn.pipeline import Pipeline\npipe = Pipeline([\n    ("scaler", StandardScaler()),\n    ("model", LogisticRegression())\n])\npipe.fit(X_train, y_train)' },
                ]
            },
            {
                title: 'TensorFlow / Keras',
                items: [
                    { label: 'Import', code: 'import tensorflow as tf\nfrom tensorflow import keras\nfrom tensorflow.keras import layers' },
                    { label: 'Sequential', code: 'model = keras.Sequential([\n    layers.Dense(128, activation="relu", input_shape=(n_features,)),\n    layers.Dropout(0.3),\n    layers.Dense(64, activation="relu"),\n    layers.Dense(num_classes, activation="softmax")\n])' },
                    { label: 'Compile', code: 'model.compile(\n    optimizer="adam",\n    loss="sparse_categorical_crossentropy",\n    metrics=["accuracy"]\n)' },
                    { label: 'Fit', code: 'history = model.fit(\n    X_train, y_train,\n    epochs=50,\n    batch_size=32,\n    validation_split=0.2\n)' },
                    { label: 'Evaluate', code: 'loss, acc = model.evaluate(X_test, y_test)' },
                    { label: 'CNN', code: 'model = keras.Sequential([\n    layers.Conv2D(32, (3,3), activation="relu",\n        input_shape=(28,28,1)),\n    layers.MaxPooling2D((2,2)),\n    layers.Conv2D(64, (3,3), activation="relu"),\n    layers.Flatten(),\n    layers.Dense(10, activation="softmax")\n])' },
                    { label: 'Callbacks', code: 'callbacks = [\n    keras.callbacks.EarlyStopping(patience=5),\n    keras.callbacks.ModelCheckpoint("best.h5",\n        save_best_only=True)\n]' },
                ]
            },
            {
                title: 'PyTorch',
                items: [
                    { label: 'Import', code: 'import torch\nimport torch.nn as nn\nimport torch.optim as optim' },
                    { label: 'Tensor', code: 'x = torch.tensor([1.0, 2.0, 3.0])\nx = torch.randn(3, 4)\nx = torch.zeros(2, 3)' },
                    { label: 'Model', code: 'class Net(nn.Module):\n    def __init__(self):\n        super().__init__()\n        self.fc1 = nn.Linear(784, 128)\n        self.fc2 = nn.Linear(128, 10)\n    \n    def forward(self, x):\n        x = torch.relu(self.fc1(x))\n        return self.fc2(x)' },
                    { label: 'Train Loop', code: 'optimizer = optim.Adam(model.parameters(), lr=0.001)\ncriterion = nn.CrossEntropyLoss()\n\nfor epoch in range(num_epochs):\n    for X_batch, y_batch in train_loader:\n        optimizer.zero_grad()\n        output = model(X_batch)\n        loss = criterion(output, y_batch)\n        loss.backward()\n        optimizer.step()' },
                    { label: 'DataLoader', code: 'from torch.utils.data import DataLoader, TensorDataset\ndataset = TensorDataset(X_tensor, y_tensor)\nloader = DataLoader(dataset, batch_size=32, shuffle=True)' },
                    { label: 'GPU', code: 'device = torch.device("cuda" if torch.cuda.is_available() else "cpu")\nmodel = model.to(device)\nx = x.to(device)' },
                    { label: 'Save/Load', code: 'torch.save(model.state_dict(), "model.pth")\nmodel.load_state_dict(torch.load("model.pth"))' },
                ]
            },
        ]
    },
    {
        id: 'sql',
        title: 'SQL Essentials',
        category: 'SQL',
        icon: '🗄️',
        color: 'from-amber-500 to-yellow-500',
        description: 'Queries, joins, subqueries, window functions, CTEs, and CASE logic',
        sections: [
            {
                title: 'Basic Queries',
                items: [
                    { label: 'SELECT', code: 'SELECT col1, col2 FROM table_name\nWHERE condition\nORDER BY col1 DESC\nLIMIT 10;' },
                    { label: 'DISTINCT', code: 'SELECT DISTINCT category FROM products;' },
                    { label: 'WHERE', code: "SELECT * FROM users\nWHERE age > 25\n  AND city = 'NYC'\n  AND name LIKE '%John%';" },
                    { label: 'Aggregates', code: 'SELECT category,\n    COUNT(*) AS cnt,\n    AVG(price) AS avg_price,\n    SUM(quantity) AS total_qty\nFROM orders\nGROUP BY category\nHAVING COUNT(*) > 10;' },
                    { label: 'INSERT', code: "INSERT INTO users (name, email)\nVALUES ('John', 'john@example.com');" },
                    { label: 'UPDATE', code: "UPDATE users SET email = 'new@email.com'\nWHERE id = 1;" },
                    { label: 'DELETE', code: 'DELETE FROM users WHERE id = 1;' },
                    { label: 'IN / BETWEEN', code: "SELECT * FROM orders\nWHERE status IN ('shipped', 'delivered')\n  AND created_at BETWEEN '2024-01-01' AND '2024-12-31';" },
                ]
            },
            {
                title: 'Joins',
                items: [
                    { label: 'INNER JOIN', code: 'SELECT a.name, b.order_id\nFROM customers a\nINNER JOIN orders b ON a.id = b.customer_id;' },
                    { label: 'LEFT JOIN', code: 'SELECT a.name, b.order_id\nFROM customers a\nLEFT JOIN orders b ON a.id = b.customer_id;\n-- includes customers with no orders' },
                    { label: 'RIGHT JOIN', code: 'SELECT a.name, b.order_id\nFROM customers a\nRIGHT JOIN orders b ON a.id = b.customer_id;' },
                    { label: 'FULL OUTER', code: 'SELECT a.name, b.order_id\nFROM customers a\nFULL OUTER JOIN orders b ON a.id = b.customer_id;' },
                    { label: 'CROSS JOIN', code: 'SELECT a.size, b.color\nFROM sizes a\nCROSS JOIN colors b;' },
                    { label: 'SELF JOIN', code: 'SELECT a.name AS employee, b.name AS manager\nFROM employees a\nJOIN employees b ON a.manager_id = b.id;' },
                ]
            },
            {
                title: 'Window Functions',
                items: [
                    { label: 'ROW_NUMBER', code: 'SELECT name, salary,\n    ROW_NUMBER() OVER (ORDER BY salary DESC) AS rank\nFROM employees;' },
                    { label: 'RANK / DENSE_RANK', code: 'SELECT name, score,\n    RANK() OVER (ORDER BY score DESC) AS rnk,\n    DENSE_RANK() OVER (ORDER BY score DESC) AS drnk\nFROM students;' },
                    { label: 'PARTITION BY', code: 'SELECT dept, name, salary,\n    AVG(salary) OVER (PARTITION BY dept) AS dept_avg\nFROM employees;' },
                    { label: 'LAG / LEAD', code: 'SELECT date, revenue,\n    LAG(revenue, 1) OVER (ORDER BY date) AS prev_rev,\n    LEAD(revenue, 1) OVER (ORDER BY date) AS next_rev\nFROM sales;' },
                    { label: 'Running Total', code: 'SELECT date, amount,\n    SUM(amount) OVER (\n        ORDER BY date\n        ROWS UNBOUNDED PRECEDING\n    ) AS running_total\nFROM transactions;' },
                    { label: 'NTILE', code: 'SELECT name, score,\n    NTILE(4) OVER (ORDER BY score DESC) AS quartile\nFROM students;' },
                ]
            },
            {
                title: 'Subqueries & CTEs',
                items: [
                    { label: 'Subquery', code: 'SELECT * FROM employees\nWHERE salary > (\n    SELECT AVG(salary) FROM employees\n);' },
                    { label: 'Correlated', code: 'SELECT * FROM employees e\nWHERE salary > (\n    SELECT AVG(salary)\n    FROM employees\n    WHERE dept = e.dept\n);' },
                    { label: 'CTE', code: 'WITH monthly_sales AS (\n    SELECT DATE_TRUNC(\'month\', date) AS month,\n        SUM(amount) AS total\n    FROM sales\n    GROUP BY 1\n)\nSELECT month, total,\n    LAG(total) OVER (ORDER BY month) AS prev\nFROM monthly_sales;' },
                    { label: 'Recursive CTE', code: 'WITH RECURSIVE hierarchy AS (\n    SELECT id, name, manager_id, 1 AS level\n    FROM employees WHERE manager_id IS NULL\n    UNION ALL\n    SELECT e.id, e.name, e.manager_id, h.level + 1\n    FROM employees e\n    JOIN hierarchy h ON e.manager_id = h.id\n)\nSELECT * FROM hierarchy;' },
                    { label: 'EXISTS', code: 'SELECT * FROM customers c\nWHERE EXISTS (\n    SELECT 1 FROM orders o\n    WHERE o.customer_id = c.id\n);' },
                ]
            },
            {
                title: 'CASE & Advanced',
                items: [
                    { label: 'CASE', code: "SELECT name, salary,\n    CASE\n        WHEN salary > 100000 THEN 'High'\n        WHEN salary > 50000 THEN 'Medium'\n        ELSE 'Low'\n    END AS salary_band\nFROM employees;" },
                    { label: 'COALESCE', code: 'SELECT COALESCE(phone, email, \'N/A\') AS contact\nFROM users;' },
                    { label: 'UNION', code: 'SELECT name FROM customers\nUNION ALL\nSELECT name FROM suppliers;' },
                    { label: 'String Funcs', code: "SELECT UPPER(name), LENGTH(name),\n    SUBSTRING(name, 1, 3),\n    CONCAT(first, ' ', last)\nFROM users;" },
                    { label: 'Date Funcs', code: "SELECT CURRENT_DATE,\n    DATE_TRUNC('month', created_at),\n    EXTRACT(YEAR FROM created_at),\n    AGE(NOW(), created_at)\nFROM orders;" },
                ]
            },
        ]
    },
    {
        id: 'statistics',
        title: 'Statistics & Probability',
        category: 'Machine Learning',
        icon: '📐',
        color: 'from-teal-500 to-emerald-500',
        description: 'Distributions, hypothesis testing, confidence intervals, and key formulas',
        sections: [
            {
                title: 'Descriptive Statistics',
                items: [
                    { label: 'Mean', code: 'μ = (Σxᵢ) / n', note: 'Average of all values' },
                    { label: 'Median', code: 'Middle value when sorted', note: 'Robust to outliers' },
                    { label: 'Mode', code: 'Most frequent value', note: 'Can have multiple modes' },
                    { label: 'Variance', code: 'σ² = Σ(xᵢ - μ)² / n', note: 'Average squared deviation' },
                    { label: 'Std Dev', code: 'σ = √(σ²)', note: 'Square root of variance' },
                    { label: 'Skewness', code: 'γ = E[(X-μ)³] / σ³', note: '0=symmetric, +right, -left' },
                    { label: 'Kurtosis', code: 'κ = E[(X-μ)⁴] / σ⁴', note: '>3 heavy tails' },
                    { label: 'IQR', code: 'IQR = Q3 - Q1', note: 'Interquartile range' },
                ]
            },
            {
                title: 'Probability',
                items: [
                    { label: 'Bayes Theorem', code: 'P(A|B) = P(B|A) × P(A) / P(B)', note: 'Posterior from prior + likelihood' },
                    { label: 'Chain Rule', code: 'P(A∩B) = P(A|B) × P(B)', note: 'Joint probability' },
                    { label: 'Total Prob', code: 'P(A) = ΣP(A|Bᵢ)P(Bᵢ)', note: 'Marginalization' },
                    { label: 'Independence', code: 'P(A∩B) = P(A) × P(B)', note: 'If A, B independent' },
                    { label: 'Complement', code: 'P(A\') = 1 - P(A)', note: 'Probability of not A' },
                ]
            },
            {
                title: 'Distributions',
                items: [
                    { label: 'Normal', code: 'f(x) = (1/σ√2π) × e^(-(x-μ)²/2σ²)', note: '68-95-99.7 rule' },
                    { label: 'Binomial', code: 'P(X=k) = C(n,k) × p^k × (1-p)^(n-k)', note: 'n trials, p success prob' },
                    { label: 'Poisson', code: 'P(X=k) = (λ^k × e^-λ) / k!', note: 'Events in fixed interval' },
                    { label: 'Uniform', code: 'f(x) = 1/(b-a) for a ≤ x ≤ b', note: 'Equal probability' },
                    { label: 'Exponential', code: 'f(x) = λe^(-λx) for x ≥ 0', note: 'Time between events' },
                    { label: 't-Distribution', code: 'Similar to normal, heavier tails', note: 'Small samples, df = n-1' },
                    { label: 'Chi-squared', code: 'χ² = Σ(Oᵢ - Eᵢ)² / Eᵢ', note: 'Goodness of fit' },
                ]
            },
            {
                title: 'Hypothesis Testing',
                items: [
                    { label: 'Null/Alt', code: 'H₀: μ = μ₀ (no effect)\nH₁: μ ≠ μ₀ (there is effect)', note: 'Two-tailed test' },
                    { label: 'p-value', code: 'P(data | H₀ is true)', note: 'Reject if p < α' },
                    { label: 'z-test', code: 'z = (x̄ - μ₀) / (σ/√n)', note: 'Known σ, large n' },
                    { label: 't-test', code: 't = (x̄ - μ₀) / (s/√n)', note: 'Unknown σ, small n' },
                    { label: 'Confidence Int', code: 'CI = x̄ ± z*(σ/√n)', note: '95% CI: z* = 1.96' },
                    { label: 'Type I Error', code: 'α = P(reject H₀ | H₀ true)', note: 'False positive' },
                    { label: 'Type II Error', code: 'β = P(fail to reject H₀ | H₁ true)', note: 'False negative' },
                    { label: 'Power', code: '1 - β', note: 'P(correctly reject H₀)' },
                ]
            },
            {
                title: 'Correlation & Regression',
                items: [
                    { label: 'Pearson r', code: 'r = Σ(xᵢ-x̄)(yᵢ-ȳ) / √[Σ(xᵢ-x̄)²Σ(yᵢ-ȳ)²]', note: 'Linear correlation, -1 to 1' },
                    { label: 'Spearman ρ', code: 'ρ = 1 - 6Σdᵢ² / n(n²-1)', note: 'Rank-based correlation' },
                    { label: 'R-squared', code: 'R² = 1 - SS_res/SS_tot', note: 'Explained variance (0 to 1)' },
                    { label: 'Linear Reg', code: 'ŷ = β₀ + β₁x', note: 'β₁ = Σ(xᵢ-x̄)(yᵢ-ȳ)/Σ(xᵢ-x̄)²' },
                    { label: 'MSE', code: 'MSE = Σ(yᵢ - ŷᵢ)² / n', note: 'Mean squared error' },
                    { label: 'RMSE', code: 'RMSE = √MSE', note: 'Same units as target' },
                ]
            },
        ]
    },
    {
        id: 'ml-algorithms',
        title: 'ML Algorithms',
        category: 'Machine Learning',
        icon: '🎯',
        color: 'from-green-500 to-emerald-500',
        description: 'Linear regression, decision trees, ensemble methods, SVM, and clustering',
        sections: [
            {
                title: 'Linear Models',
                items: [
                    { label: 'Linear Regression', code: 'from sklearn.linear_model import LinearRegression\nmodel = LinearRegression()\nmodel.fit(X_train, y_train)\nprint(f"R²: {model.score(X_test, y_test):.3f}")', note: 'Continuous target, assumes linearity' },
                    { label: 'Logistic Regression', code: 'from sklearn.linear_model import LogisticRegression\nmodel = LogisticRegression(C=1.0, max_iter=1000)\nmodel.fit(X_train, y_train)', note: 'Classification via sigmoid' },
                    { label: 'Ridge (L2)', code: 'from sklearn.linear_model import Ridge\nmodel = Ridge(alpha=1.0)', note: 'Shrinks coefficients, reduces overfitting' },
                    { label: 'Lasso (L1)', code: 'from sklearn.linear_model import Lasso\nmodel = Lasso(alpha=0.1)', note: 'Feature selection via sparsity' },
                    { label: 'ElasticNet', code: 'from sklearn.linear_model import ElasticNet\nmodel = ElasticNet(alpha=0.1, l1_ratio=0.5)', note: 'Combines L1 + L2' },
                ]
            },
            {
                title: 'Tree-Based Models',
                items: [
                    { label: 'Decision Tree', code: 'from sklearn.tree import DecisionTreeClassifier\nmodel = DecisionTreeClassifier(\n    max_depth=5,\n    min_samples_leaf=10\n)', note: 'Interpretable, prone to overfit' },
                    { label: 'Random Forest', code: 'from sklearn.ensemble import RandomForestClassifier\nmodel = RandomForestClassifier(\n    n_estimators=100,\n    max_depth=10,\n    n_jobs=-1\n)', note: 'Bagging of trees, robust' },
                    { label: 'Gradient Boosting', code: 'from sklearn.ensemble import GradientBoostingClassifier\nmodel = GradientBoostingClassifier(\n    n_estimators=200,\n    learning_rate=0.1,\n    max_depth=3\n)', note: 'Sequential error correction' },
                    { label: 'XGBoost', code: 'import xgboost as xgb\nmodel = xgb.XGBClassifier(\n    n_estimators=300,\n    learning_rate=0.05,\n    max_depth=6,\n    subsample=0.8\n)', note: 'Fast, regularized boosting' },
                    { label: 'Feature Importance', code: 'importances = model.feature_importances_\nfor f, imp in sorted(\n    zip(features, importances),\n    key=lambda x: x[1], reverse=True\n):\n    print(f"{f}: {imp:.4f}")' },
                ]
            },
            {
                title: 'SVM & Neighbors',
                items: [
                    { label: 'SVM', code: 'from sklearn.svm import SVC\nmodel = SVC(kernel="rbf", C=1.0, gamma="scale")', note: 'Max margin classifier' },
                    { label: 'KNN', code: 'from sklearn.neighbors import KNeighborsClassifier\nmodel = KNeighborsClassifier(n_neighbors=5)', note: 'Instance-based, no training' },
                    { label: 'Naive Bayes', code: 'from sklearn.naive_bayes import GaussianNB\nmodel = GaussianNB()', note: 'Fast, good for text' },
                ]
            },
            {
                title: 'Clustering',
                items: [
                    { label: 'K-Means', code: 'from sklearn.cluster import KMeans\nkmeans = KMeans(n_clusters=3, random_state=42)\nlabels = kmeans.fit_predict(X)', note: 'Centroid-based' },
                    { label: 'DBSCAN', code: 'from sklearn.cluster import DBSCAN\ndb = DBSCAN(eps=0.5, min_samples=5)\nlabels = db.fit_predict(X)', note: 'Density-based, finds outliers' },
                    { label: 'Silhouette', code: 'from sklearn.metrics import silhouette_score\nscore = silhouette_score(X, labels)', note: 'Cluster quality: -1 to 1' },
                    { label: 'Hierarchical', code: 'from sklearn.cluster import AgglomerativeClustering\nmodel = AgglomerativeClustering(n_clusters=3)', note: 'Builds dendrogram' },
                ]
            },
            {
                title: 'Model Evaluation',
                items: [
                    { label: 'Confusion Matrix', code: 'from sklearn.metrics import confusion_matrix\ncm = confusion_matrix(y_test, y_pred)\n# [[TN, FP], [FN, TP]]' },
                    { label: 'Accuracy', code: 'accuracy = (TP + TN) / (TP + TN + FP + FN)', note: 'Not good for imbalanced data' },
                    { label: 'Precision', code: 'precision = TP / (TP + FP)', note: 'Of predicted positives, how many correct' },
                    { label: 'Recall', code: 'recall = TP / (TP + FN)', note: 'Of actual positives, how many found' },
                    { label: 'F1 Score', code: 'F1 = 2 × (precision × recall) / (precision + recall)', note: 'Harmonic mean of P & R' },
                    { label: 'AUC-ROC', code: 'from sklearn.metrics import roc_auc_score\nauc = roc_auc_score(y_test, y_proba)', note: 'Area under ROC curve' },
                    { label: 'Grid Search', code: 'from sklearn.model_selection import GridSearchCV\ngrid = GridSearchCV(\n    model, param_grid,\n    cv=5, scoring="f1"\n)\ngrid.fit(X_train, y_train)\nprint(grid.best_params_)' },
                ]
            },
        ]
    },
    {
        id: 'deep-learning',
        title: 'Deep Learning Architectures',
        category: 'AI & Deep Learning',
        icon: '🧬',
        color: 'from-fuchsia-500 to-purple-500',
        description: 'CNNs, RNNs, LSTMs, Transformers, GANs, and training techniques',
        sections: [
            {
                title: 'Convolutional Neural Networks (CNNs)',
                items: [
                    { label: 'Purpose', code: 'Image classification, object detection, segmentation', note: 'Spatial feature extraction' },
                    { label: 'Conv Layer', code: 'nn.Conv2d(in_channels=3, out_channels=64,\n    kernel_size=3, stride=1, padding=1)', note: 'Learns spatial filters' },
                    { label: 'Pooling', code: 'nn.MaxPool2d(kernel_size=2, stride=2)\nnn.AvgPool2d(kernel_size=2)', note: 'Reduces spatial dimensions' },
                    { label: 'BatchNorm', code: 'nn.BatchNorm2d(num_features=64)', note: 'Normalizes activations' },
                    { label: 'Architectures', code: 'LeNet → AlexNet → VGG → ResNet → EfficientNet', note: 'Evolution of CNN architectures' },
                    { label: 'ResNet Skip', code: 'output = F.relu(self.bn(self.conv(x))) + x', note: 'Residual connection' },
                    { label: 'Transfer Learning', code: 'model = models.resnet50(pretrained=True)\nmodel.fc = nn.Linear(2048, num_classes)\n# Freeze early layers\nfor param in model.parameters():\n    param.requires_grad = False\nfor param in model.fc.parameters():\n    param.requires_grad = True' },
                ]
            },
            {
                title: 'Recurrent Neural Networks (RNNs)',
                items: [
                    { label: 'Purpose', code: 'Sequence modeling, NLP, time series', note: 'Processes sequential data' },
                    { label: 'RNN', code: 'nn.RNN(input_size=128, hidden_size=256,\n    num_layers=2, batch_first=True)', note: 'Vanishing gradient problem' },
                    { label: 'LSTM', code: 'nn.LSTM(input_size=128, hidden_size=256,\n    num_layers=2, batch_first=True,\n    dropout=0.3)', note: 'Forget/input/output gates' },
                    { label: 'GRU', code: 'nn.GRU(input_size=128, hidden_size=256,\n    num_layers=2, batch_first=True)', note: 'Simpler than LSTM, similar perf' },
                    { label: 'Bidirectional', code: 'nn.LSTM(..., bidirectional=True)', note: 'Reads sequence both ways' },
                    { label: 'Seq2Seq', code: 'Encoder → Context Vector → Decoder', note: 'Translation, summarization' },
                ]
            },
            {
                title: 'Transformers',
                items: [
                    { label: 'Attention', code: 'Attention(Q, K, V) = softmax(QK^T / √dₖ) × V', note: 'Scaled dot-product attention' },
                    { label: 'Multi-Head', code: 'nn.MultiheadAttention(\n    embed_dim=512,\n    num_heads=8,\n    dropout=0.1\n)', note: 'Parallel attention heads' },
                    { label: 'Architecture', code: 'Input → Embedding + Positional Encoding\n→ Multi-Head Attention\n→ Add & Norm\n→ Feed Forward\n→ Add & Norm\n→ Output', note: 'Encoder-decoder structure' },
                    { label: 'BERT', code: 'from transformers import BertModel\nmodel = BertModel.from_pretrained("bert-base-uncased")', note: 'Bidirectional encoder' },
                    { label: 'GPT', code: 'Autoregressive decoder-only\nPredicts next token', note: 'Unidirectional, generative' },
                    { label: 'ViT', code: 'Image → Patches → Linear Projection\n→ Transformer Encoder', note: 'Vision Transformer' },
                ]
            },
            {
                title: 'Training Techniques',
                items: [
                    { label: 'Optimizers', code: 'SGD: w = w - lr × ∇L\nAdam: Adaptive moment estimation\nAdamW: Adam + weight decay', note: 'Adam most popular' },
                    { label: 'Learning Rate', code: 'scheduler = torch.optim.lr_scheduler\n.StepLR(optimizer, step_size=10, gamma=0.1)\n.CosineAnnealingLR(optimizer, T_max=100)', note: 'Decay over training' },
                    { label: 'Dropout', code: 'nn.Dropout(p=0.5)', note: 'Regularization, drop neurons' },
                    { label: 'Augmentation', code: 'transforms.Compose([\n    transforms.RandomHorizontalFlip(),\n    transforms.RandomRotation(10),\n    transforms.ColorJitter(0.2, 0.2)\n])', note: 'More training diversity' },
                    { label: 'Gradient Clip', code: 'torch.nn.utils.clip_grad_norm_(\n    model.parameters(), max_norm=1.0\n)', note: 'Prevents exploding gradients' },
                    { label: 'Mixed Precision', code: 'scaler = torch.cuda.amp.GradScaler()\nwith torch.cuda.amp.autocast():\n    output = model(input)\n    loss = criterion(output, target)', note: 'Faster training, less memory' },
                ]
            },
        ]
    },
];
