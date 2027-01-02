// Short notes for AI/ML. Shown by pages/ShortNotes.jsx; the format is explained in components/Note.jsx.
// The sub-topics are the same as on the interview page (checked by scripts/topics/notes_check.mjs).
export const sections = [
  {
    topic: 'ML fundamentals',
    notes: [
      {
        title: 'AI, ML and deep learning',
        trick: 'Dolls inside dolls: AI holds ML, ML holds deep learning, and deep learning holds generative AI.',
        table: 'Word | Meaning\nAI | Machines that do smart tasks\nMachine learning | AI that learns from data\nDeep learning | ML with neural networks of many layers\nGenerative AI | Deep learning that makes new content',
      },
      {
        title: 'Types of learning',
        trick: 'Supervised = a teacher with answers. Unsupervised = sort the toys alone. Reinforcement = train a dog with treats.',
        table: 'Type | Data | Example\nSupervised | With answers (labels) | House price, spam\nUnsupervised | Without answers | Customer groups\nReinforcement | Reward for actions | Games, robots',
        a: 'Classification gives a class. Regression gives a number.\nFeatures are the inputs. The label is the answer.\nParameters are learned. Hyperparameters are set by you, such as the learning rate.',
      },
      {
        title: 'Overfitting and underfitting',
        trick: 'Overfitting = learned the old exam by heart. Underfitting = did not study. Good = understood the topic.',
        table: 'Problem | Training | Test | Fix\nOverfitting | Good | Bad | More data, simpler model, regularization, dropout\nUnderfitting | Bad | Bad | Better features, stronger model, train longer',
        a: 'High bias means too simple. High variance means too sensitive to the training data.',
        tip: 'Good on training but bad on test: overfitting.',
      },
      {
        title: 'Steps of an ML project',
        trick: 'Cooking: choose the dish, buy and wash, set a part aside, cook simply, taste and improve, serve, and keep watching.',
        a: '1. Define the problem and the metric.\n2. Collect and clean data.\n3. Split into training, validation and test.\n4. Make features and train a simple model first.\n5. Compare and tune.\n6. Test once at the end, deploy, and watch it.',
      },
    ],
  },
  {
    topic: 'NumPy & pandas',
    notes: [
      {
        title: 'NumPy and pandas',
        trick: 'loc = label. iloc = integer place. head = the first rows. isna = is it empty?',
        table: 'Need | Code\nShape of an array | a.shape\nFirst rows | df.head()\nFilter | df[df["age"] > 18]\nBy label or position | df.loc[...], df.iloc[...]\nGroup | df.groupby("city")["pay"].mean()\nJoin tables | df.merge(other, on="id", how="left")\nEmpty values | df.isna().sum(), df.fillna(0)',
        a: 'NumPy works on whole arrays at once (vectorization), so it is much faster than a loop.\nBroadcasting lets arrays of different shapes work together.',
      },
      {
        title: 'axis, reshape and looking at data',
        trick: 'axis=0 goes down the rows, axis=1 goes across the columns. merge = by column, join = by index, concat = glue.',
        table: 'Tool | Joins by\nmerge | Columns, like SQL\njoin | The index\nconcat | Only puts tables together',
        lang: 'python',
        code: `a = np.arange(6).reshape(2, 3)    # 2 rows, 3 columns; -1 lets NumPy calculate
a.sum(axis=0)                     # down: one result for each column
a.sum(axis=1)                     # across: one result for each row

df = pd.read_csv("users.csv", parse_dates=["date"])
df.head(); df.info(); df.describe()
df["city"].value_counts()         # how often each value appears
df["city"].unique(); df["city"].nunique()
pd.concat([df1, df2])             # one table under the other
df["total"] = df["price"] * df["n"]   # fast: whole columns`,
        a: 'NumPy is fast because the data has one type, lies together in memory, and the loops are in C.\napply() runs Python for each row, so it is slow. Use it only when there is no column operation.',
      },
    ],
  },
  {
    topic: 'Data preparation',
    notes: [
      {
        title: 'Missing values, outliers and scaling',
        trick: 'Median = the middle person, one billionaire does not move it. That is why it is good with outliers.',
        table: 'Problem | What to do\nMissing numbers | Median or mean\nMissing categories | Most common value, or "unknown"\nOutliers | Check them first; cap, remove or use the log\nDifferent ranges | Standardize (mean 0, deviation 1) or normalize (0 to 1)\nCategories without order | One-hot encoding\nCategories with order | Ordinal encoding',
        a: 'Scaling is important for KNN, SVM, k-means and neural networks. Trees do not need it.',
      },
      {
        title: 'Data leakage',
        trick: 'Leakage = seeing the exam before the test. Split first, then fit.',
        lang: 'python',
        code: `pipe = make_pipeline(StandardScaler(), LogisticRegression())
pipe.fit(X_train, y_train)
pipe.score(X_test, y_test)`,
        a: 'Leakage: the model sees information in training that it will not have in real life.\nSplit first. Then fit the scaler only on the training data. A Pipeline does this for you.\nFor time data, train on the past and test on the future.',
        tip: 'A result that is too good to be true is often leakage.',
      },
      {
        title: 'Split, EDA and cleaning',
        trick: 'Train = lessons. Validation = practice exam. Test = the real exam, only once.',
        table: 'Part | Use\nTraining | The model learns\nValidation | You choose the settings\nTest | One last, honest check',
        lang: 'python',
        code: `X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, stratify=y, random_state=42)

df = df.drop_duplicates()
q1, q3 = df["pay"].quantile([0.25, 0.75])
df = df[df["pay"].between(q1 - 1.5 * (q3 - q1), q3 + 1.5 * (q3 - q1))]   # outliers (IQR)
df.dropna(subset=["age"]); df["age"].fillna(df["age"].median())
df.corr(numeric_only=True)`,
        a: 'stratify keeps the same share of each class. random_state gives the same split again.\nEDA: size, types, missing values, distribution, outliers, correlation, and a few charts.',
      },
      {
        title: 'Scalers, encoders and ColumnTransformer',
        trick: 'Standard = mean 0. MinMax = between Min and Max (0 to 1). One-hot = only one light is on.',
        table: 'Tool | Result\nStandardScaler | Mean 0, deviation 1\nMinMaxScaler | 0 to 1; sensitive to outliers\nLabel encoding | Numbers 0, 1, 2; for the target or ordered values\nOne-hot encoding | One column for each category',
        table2: 'Method | Does\nfit | Learns, for example the mean\ntransform | Uses it\nfit_transform | Both; only for the training data',
        lang: 'python',
        code: `prep = ColumnTransformer([
    ("num", StandardScaler(), ["age", "pay"]),
    ("cat", OneHotEncoder(handle_unknown="ignore"), ["city"]),
])`,
        a: 'Very many categories: group the rare ones, use frequency or target encoding, or embeddings.\nTime data: no random split. Use TimeSeriesSplit: train on the past, test on the next part.',
      },
    ],
  },
  {
    topic: 'Feature engineering',
    notes: [
      {
        title: 'Make and choose features',
        trick: 'Filter = look at the numbers. Wrapper = try teams. Embedded = the model chooses by itself.',
        table: 'Choose features | How\nFilter | Correlation, mutual information\nWrapper | Try groups of features (RFE)\nEmbedded | L1, tree importance',
        lang: 'python',
        code: `df["lag_1"] = df["sales"].shift(1)                       # yesterday
df["avg_7"] = df["sales"].shift(1).rolling(7).mean()     # the last 7 days, without today`,
        a: 'Feature engineering makes better inputs from raw data: age from a birth date, weekday from a date, price for each square meter.\nExplain a model: coefficients, feature importance, permutation importance, SHAP values for one prediction.',
      },
    ],
  },
  {
    topic: 'Supervised algorithms',
    notes: [
      {
        title: 'Supervised algorithms',
        trick: 'Logistic = classes, even if it is called regression. KNN = ask your neighbours. Tree = 20 questions. SVM = the widest street.',
        table: 'Algorithm | Idea | Good to know\nLinear regression | A straight line | For numbers; easy to explain\nLogistic regression | Probability with a sigmoid | For classes, in spite of the name\nKNN | Look at the nearest neighbours | Slow for large data, needs scaling\nDecision tree | Questions with yes and no | Easy to explain, overfits\nSVM | The widest border between classes | Kernels for curved borders\nNaive Bayes | Probability, features are independent | Fast for text',
      },
      {
        title: 'Regularization',
        trick: 'L1 = lasso, catches and throws out features (0). L2 = ridge, makes all small. Elastic = both.',
        table: 'Kind | Effect\nL1 (Lasso) | Some weights become 0: selects features\nL2 (Ridge) | All weights become small\nElastic Net | Both',
        a: 'It adds a penalty for large weights, so the model stays simple.',
      },
      {
        title: 'Loss and gradient descent',
        trick: 'Gradient descent = walk down a hill in fog with small steps. Learning rate = the step size. MSE = numbers, cross-entropy = classes.',
        table: 'Loss | Use\nMSE | Regression\nCross-entropy | Classification; punishes a sure but wrong answer',
        table2: 'Kind | Data for each step\nBatch | All; stable but slow\nStochastic | One row; fast but jumps\nMini-batch | 32 to 512 rows; the normal choice',
        a: 'Gradient descent: go a small step down the slope of the loss, again and again. The learning rate is the size of the step.\npredict() gives the class. predict_proba() gives the probability, so you can choose your own limit.\nA decision tree chooses the question that makes the groups most pure (Gini or entropy). Limit the depth against overfitting.',
      },
    ],
  },
  {
    topic: 'Ensembles',
    notes: [
      {
        title: 'Bagging and boosting',
        trick: 'Bagging = many students write alone and vote. Boosting = each student repairs the mistakes of the one before.',
        table: 'Point | Bagging | Boosting\nTrees | Side by side | One after another\nEach tree | Gets random data | Corrects earlier mistakes\nLowers | Variance | Bias\nExample | Random Forest | XGBoost, LightGBM',
        a: 'For tables of data, boosting is often the best choice.',
      },
      {
        title: 'Random forest and gradient boosting',
        trick: 'Random forest = many random trees vote. Gradient boosting = trees in a line, each corrects the rest.',
        a: 'An ensemble joins many models. The result is better than one model.\nRandom forest: each tree gets random rows and random features. The trees vote.\nGradient boosting: each new small tree learns the errors that are left. The learning rate and the number of trees are important.\nXGBoost is fast, has regularization and can handle missing values.\nRandom forest is easier to tune. Boosting is often more exact.',
      },
    ],
  },
  {
    topic: 'Unsupervised learning',
    notes: [
      {
        title: 'Unsupervised algorithms',
        trick: 'k-means = k meeting points. DBSCAN = finds crowds, and people alone are outliers. PCA = a good photo of a 3D thing.',
        table: 'Algorithm | Use\nk-means | Groups; you choose k\nDBSCAN | Groups of any shape; finds outliers\nHierarchical | A tree of groups\nPCA | Fewer features, keeps most information',
        a: 'Choose k with the elbow method or the silhouette score.',
      },
      {
        title: 'k-means, PCA, anomalies and recommendations',
        trick: 'Elbow = where the arm bends. Silhouette near 1 = clear groups. Many dimensions = everybody is far away.',
        table: 'Topic | Short answer\nElbow | Choose k where the line stops falling fast\nSilhouette | -1 to 1; near 1 means clear groups\nCurse of dimensionality | With many features all points are far apart; use fewer\nExplained variance | How much information each PCA part keeps; often 95% is enough\nIsolation Forest | Strange points are separated with few cuts\nCollaborative filtering | Users like you also liked this\nCold start | A new user has no data; show popular items',
        a: 'k-means: put k centers, give each point to the nearest center, move the centers, repeat. Scale the data first.\nDBSCAN needs no k, but it needs a distance (eps) and a minimum number of points.',
      },
    ],
  },
  {
    topic: 'Evaluation metrics',
    notes: [
      {
        title: 'Metrics for classification',
        trick: 'Precision = do not accuse the innocent. Recall = do not miss the sick. F1 = the balance of both.',
        table: 'Metric | Question | Important when\nAccuracy | How many are right? | Classes are balanced\nPrecision | Are the found ones right? | False alarms are bad: spam\nRecall | Did we find them all? | Missing one is bad: cancer\nF1 | Balance of both | Imbalanced data\nROC AUC | How well are the classes separated? | Comparing models',
        a: 'Precision = TP / (TP + FP). Recall = TP / (TP + FN).',
        tip: 'Spam filter: precision. Disease test: recall.',
      },
      {
        title: 'Metrics for regression',
        trick: 'MAE = simple average. MSE = Squares, so big errors shout. RMSE = back to the real unit. R² = 1 is perfect.',
        table: 'Metric | Meaning\nMAE | Average error; easy to understand\nMSE | Large errors count more\nRMSE | Like MSE, in the original unit\nR² | How much of the change is explained; 1 is perfect',
      },
      {
        title: 'Imbalanced data',
        trick: '99% of people are not pilots. "You are not a pilot" is 99% right, but useless. So do not trust accuracy.',
        a: 'Example: 99% normal and 1% fraud. A model that always says "normal" has 99% accuracy but is useless.\nUse precision, recall and F1, class weights, or resampling (SMOTE) on the training data only.\nUse a stratified split, so each part has the same share.',
      },
      {
        title: 'Confusion matrix and threshold',
        trick: 'Second word = what the model said. First word = was it right?\nType I = false alarm. Type II = missed it.',
        table: 'Real answer | Predicted yes | Predicted no\nReally yes | True positive | False negative\nReally no | False positive | True negative',
        a: 'False positive = Type I error, a false alarm. False negative = Type II error, a missed case.\nThe normal limit is 0.5. A lower limit gives more recall and less precision.\nUse the precision-recall curve to choose it, above all with imbalanced data.\nROC AUC: 0.5 is guessing, 1 is perfect.\nSMOTE makes new examples between real ones of the small class. Use it only on the training data.',
      },
    ],
  },
  {
    topic: 'Validation & tuning',
    notes: [
      {
        title: 'Cross-validation and tuning',
        trick: 'k-fold = each student is the examiner once. Grid = try every key. Random = try some keys. Bayesian = learn from each key.',
        table: 'Search | How\nGrid (GridSearchCV) | Tries all combinations; slow\nRandom (RandomizedSearchCV) | Tries some; often good enough\nBayesian | Learns from earlier tries',
        a: 'k-fold: cut the data into k parts, train k times, and test each time on another part. Take the average.\nUse the test set only once, at the end.',
      },
      {
        title: 'Grid search, learning curves and A/B tests',
        trick: 'Both low = underfit. Big gap = overfit. A/B = two doors, change only one thing.',
        table: 'Learning curve | Means\nBoth scores low and close | Underfitting: more data does not help\nLarge space between them | Overfitting: more data can help',
        lang: 'python',
        code: `search = GridSearchCV(pipe, {"svc__C": [0.1, 1, 10]}, cv=5, scoring="f1")
search.fit(X_train, y_train)
search.best_params_, search.best_score_`,
        a: 'A/B test: split users by chance, change one thing, choose the metric and size before, and then check if the difference is significant (p below 0.05).',
      },
    ],
  },
  {
    topic: 'Deep learning',
    notes: [
      {
        title: 'Neural networks',
        trick: 'Hidden = ReLU. Yes or no = Sigmoid. Many classes = Softmax. Backpropagation = send the mistake back to all who made it.',
        table: 'Activation | Where\nReLU | Hidden layers\nSigmoid | Output for yes or no\nSoftmax | Output for many classes',
        a: 'Each neuron: inputs times weights, plus bias, then an activation function.\nForward pass gives the prediction. The loss shows the error. Backpropagation finds how to change each weight. The optimizer changes it.\nEpoch: all data once. Batch: a small part of the data.',
      },
      {
        title: 'Training problems',
        trick: 'Too high = jumps over the valley. Too low = a snail. Vanishing = a whisper lost in a long line of people.',
        table: 'Problem | Fix\nLearning rate too high | The loss jumps: make it smaller\nLearning rate too low | Very slow: make it larger\nVanishing gradients | ReLU, residual connections, normalization\nOverfitting | Dropout, early stopping, more data',
        a: 'Adam is a good optimizer to start with.',
      },
      {
        title: 'CNN, RNN and transformer',
        trick: 'CNN = eyes. RNN = reads word by word. Transformer = sees the whole page at once. Transfer = a cook learns one new dish.',
        table: 'Network | Good for\nCNN | Images\nRNN, LSTM | Sequences; older, slow\nTransformer | Text, and now images too',
        a: 'Transformers read all words together, so they train faster and remember more.\nTransfer learning: take a trained model and train only the last part on your data.',
      },
      {
        title: 'Words in deep learning',
        trick: 'Epoch = read the whole book once. Batch = a few pages. Iteration = one sitting. Dropout = some players sit out in training.',
        table: 'Word | Meaning\nBatch size | Rows for one step\nIteration | One step with one batch\nEpoch | All data once: 1000 rows with batch 100 are 10 iterations\nEarly stopping | Stop when the validation loss goes up\nDropout | Turns off random neurons while training\nBatch normalization | Keeps the values in a good range; faster training\nSGD | Simple steps with small batches\nMomentum | Keeps going in the same direction\nAdam | Own step size for each weight\nExploding gradients | Too large values; cut them (gradient clipping)',
        a: 'Backpropagation uses the chain rule, from the last layer to the first.',
      },
    ],
  },
  {
    topic: 'NLP & embeddings',
    notes: [
      {
        title: 'Text and embeddings',
        trick: 'Bag = count words in a bag, order lost. TF-IDF = rare words are gold. BERT = meaning depends on the sentence.',
        table: 'Way | Idea\nBag of words | Counts words\nTF-IDF | Rare words count more\nWord2Vec | One vector for each word\nBERT and newer | The vector depends on the sentence',
        a: 'Cosine similarity compares two vectors: 1 means the same direction.',
      },
      {
        title: 'Text classification and attention',
        trick: 'One-hot = a seat number, no meaning. Embedding = a place on a map. Attention = "it" looks for its cat.',
        lang: 'python',
        code: `model = make_pipeline(TfidfVectorizer(ngram_range=(1, 2)), LogisticRegression())
model.fit(texts, labels)`,
        a: 'One-hot: each word is a long vector with a single 1, and no meaning. Embedding: short vector, similar words are near.\nAttention: each word looks at all other words and decides which are important. In "the cat drank because it was thirsty", "it" looks at "cat".\nTransformers need position information, because they read all words at once.',
      },
    ],
  },
  {
    topic: 'LLMs & prompting',
    notes: [
      {
        title: 'LLMs and prompting',
        trick: 'Zero-shot = no example. Few-shot = a few examples. Chain of thought = show your steps. LoRA = a small add-on, not a new brain.',
        table: 'Word | Meaning\nZero-shot | Only the task\nFew-shot | The task and some examples\nChain of thought | Solve it step by step\nTemperature | Low is exact, high has more variety\nRAG | Gives the model your documents\nLoRA | Cheap fine-tuning of a small part\nRLHF | Training with human feedback',
        a: 'Hallucination: a wrong answer that sounds right. RAG and sources help.\nA vector database finds similar embeddings fast: pgvector, FAISS, Pinecone.',
      },
      {
        title: 'Good prompts, cost and evaluation',
        trick: '"Real Teachers Can Explain Facts" = Role, Task, Context, Example, Format.',
        table: 'Part of a prompt | Example\nRole | You are a support agent\nTask | Answer in three sentences\nContext | Use only this text\nExample | Question and good answer\nFormat | Return JSON',
        table2: 'Sampling | Meaning\nTemperature | How free the choice is\ntop_p | Only words that make up p of the probability\ntop_k | Only the k best words',
        a: 'Lower cost: a smaller model for easy tasks, short prompts, prompt caching, batches. Faster: streaming, smaller model, fewer output tokens.\nEvaluate with a test set, clear rules, an LLM as judge and people.\nAgent: a model that uses tools in a loop until the task is finished.',
      },
    ],
  },
  {
    topic: 'RAG & vector search',
    notes: [
      {
        title: 'RAG in short',
        trick: 'RAG = an exam with an open book. Cut, search, rerank, answer with the page number.',
        table: 'Step | Good default\nChunk | 300 to 800 tokens with some overlap, cut at headings\nSearch | Vectors and keywords together\nRerank | Take 20 to 50, keep the best 5',
        table2: 'Metric | Question\nRecall@k | Is the right chunk in the first k?\nMRR | How high is the first right chunk?\nPrecision@k | How many of the k are useful?\nFaithfulness | Does the answer use only the context?',
        a: 'RAG means Retrieval-Augmented Generation: find the right parts of your documents and give them to the LLM with the question.\nUse it for new, private or changing facts, and when you need sources.\nA vector database uses an approximate search (HNSW): very fast, almost always right.',
      },
    ],
  },
  {
    topic: 'MLOps & responsible AI',
    notes: [
      {
        title: 'MLOps and responsible AI',
        trick: 'Data drift = the guests changed. Concept drift = the meaning of "good" changed. Registry = a library of model versions.',
        table: 'Word | Meaning\nData drift | The input data changed\nConcept drift | The meaning changed, such as new kinds of fraud\nModel registry | Versions of models\nA/B test | Compare two models with real users',
        a: 'Watch the model after deployment and train it again when it gets worse.\nCheck for bias in different groups, protect personal data, and explain decisions.',
      },
      {
        title: 'Save and deploy a model',
        trick: 'Save three things together: data, code, model. Online = cook on order, batch = cook at night.',
        lang: 'python',
        code: `joblib.dump(pipe, "model.joblib")       # save the whole pipeline
pipe = joblib.load("model.joblib")      # only open files you trust`,
        a: 'Put it behind an API (FastAPI) in Docker, or run it at night for all rows (batch).\nSave the version of data, code and model together (MLflow).\nWatch: input data, results, speed and errors. Set an alarm for drift.\nResponsible AI: compare the error for each group, explain decisions, ask for permission for personal data, and let people correct the result.',
      },
    ],
  },
]
