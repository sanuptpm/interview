// Short notes for Database. Shown by pages/ShortNotes.jsx; the format is explained in components/Note.jsx.
// The sub-topics are the same as on the interview page (checked by scripts/topics/notes_check.mjs).
export const sections = [
  {
    topic: 'Database basics',
    notes: [
      {
        title: 'SQL or NoSQL?',
        trick: 'SQL = a printed form with fixed fields. NoSQL = a blank page. SQL joins, NoSQL puts things together.',
        table: 'Point | SQL | NoSQL\nData | Tables with a fixed schema | Documents, key-value, graph, columns\nLinks | Joins and foreign keys | Often data inside data\nTransactions | Strong | Depends on the database\nScaling | Mostly a bigger server, replicas | More servers\nExamples | PostgreSQL, MySQL | MongoDB, Redis',
        a: 'A DBMS is the software. An RDBMS keeps data in tables that are linked.',
        tip: 'Payments and orders: SQL. Changing structure or a cache: NoSQL.',
      },
      {
        title: 'Command groups',
        trick: 'Read the letter before "L": DDL = Define, DML = Manipulate, DQL = Query, DCL = Control. TCL starts with T = Transaction.',
        table: 'Group | Job | Commands\nDDL | Structure | CREATE, ALTER, DROP, TRUNCATE\nDML | Data | INSERT, UPDATE, DELETE\nDQL | Read | SELECT\nDCL | Rights | GRANT, REVOKE\nTCL | Transactions | COMMIT, ROLLBACK',
        a: 'Some books put SELECT under DML.',
      },
      {
        title: 'Tables and data types',
        trick: 'Money = DECIMAL, because every cent counts. FLOAT floats around the real value.',
        table: 'Type | Use\nINTEGER, BIGINT | Whole numbers\nDECIMAL | Money; exact\nFLOAT | Measurements; not exact\nVARCHAR, TEXT | Text\nDATE, TIMESTAMP | Date, and date with time\nBOOLEAN | True or false\nJSON | Flexible data',
        lang: 'sql',
        code: `CREATE TABLE users (
  id INTEGER PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  price DECIMAL(10, 2) DEFAULT 0
);
ALTER TABLE users ADD COLUMN city VARCHAR(50);`,
        a: 'A row is one record. A column is one property of it.',
      },
    ],
  },
  {
    topic: 'Keys & constraints',
    notes: [
      {
        title: 'Keys and constraints',
        trick: 'Primary = your passport, one and never empty. Unique = your email. Foreign = the address of a friend in another table.',
        table: 'Key | Meaning\nPrimary key | Identifies a row; unique and never NULL; one for each table\nUnique key | No duplicates; NULL is usually allowed; many are possible\nForeign key | Points to a row in another table\nComposite key | Two or more columns together\nSurrogate key | A made-up id\nNatural key | Real data, such as an email',
        a: 'Constraints: NOT NULL, UNIQUE, CHECK, DEFAULT.\nON DELETE CASCADE also deletes the child rows. Be careful with it.',
      },
      {
        title: 'Candidate keys and foreign key actions',
        trick: 'CASCADE = a waterfall, all go down. SET NULL = forget the parent. RESTRICT = stop.\nCandidates apply, one gets the job (primary).',
        table: 'ON DELETE | The child rows\nCASCADE | Are deleted too\nSET NULL | Get NULL\nRESTRICT, NO ACTION | Stop the delete',
        lang: 'sql',
        code: `FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
CHECK (age >= 18)`,
        a: 'A candidate key is every column that could be the primary key. One is chosen, the others can be UNIQUE.',
      },
    ],
  },
  {
    topic: 'CRUD & querying',
    notes: [
      {
        title: 'Order of a SELECT',
        trick: 'Run order: "From Where Groups Have Selected Ordered Limits" = FROM, WHERE, GROUP BY, HAVING, SELECT, ORDER BY, LIMIT.',
        a: 'You write: SELECT, FROM, WHERE, GROUP BY, HAVING, ORDER BY, LIMIT.\nIt runs: FROM and JOIN, WHERE, GROUP BY, HAVING, SELECT, DISTINCT, ORDER BY, LIMIT.\nSo WHERE cannot use an alias from SELECT, but ORDER BY can.',
      },
      {
        title: 'DELETE, TRUNCATE or DROP?',
        trick: 'DELETE = take books out one by one. TRUNCATE = empty the shelf. DROP = burn the shelf.',
        table: 'Command | Removes | WHERE? | Speed\nDELETE | Some or all rows | Yes | Slow for many rows\nTRUNCATE | All rows | No | Fast\nDROP | The table itself | No | Fast',
        a: 'Rollback of TRUNCATE works in PostgreSQL but not in MySQL.',
      },
      {
        title: 'Upsert and paging',
        trick: 'Upsert = UPdate or inSERT. OFFSET counts every page again, keyset uses a bookmark.',
        lang: 'sql',
        code: `INSERT INTO users (id, name) VALUES (1, 'Anu')
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name;   -- PostgreSQL, SQLite

SELECT * FROM posts WHERE id > 100 ORDER BY id LIMIT 10;   -- fast paging`,
        a: 'MySQL uses ON DUPLICATE KEY UPDATE.\nA large OFFSET is slow, because the database reads and drops all earlier rows.',
      },
      {
        title: 'INSERT, UPDATE and DELETE',
        trick: 'No WHERE = everyone is hit. Write WHERE first, then UPDATE or DELETE.',
        lang: 'sql',
        code: `INSERT INTO users (id, name) VALUES (1, 'Anu'), (2, 'Ben');
SELECT DISTINCT city AS town FROM users WHERE id > 1 ORDER BY city DESC LIMIT 10;
UPDATE users SET name = 'Anu M' WHERE id = 1;
DELETE FROM users WHERE id = 2;
INSERT INTO old_users (id, name) SELECT id, name FROM users WHERE id < 100;
UPDATE orders SET status = 'vip'
WHERE customer_id IN (SELECT id FROM customers WHERE vip = 1);`,
        a: 'UPDATE or DELETE without WHERE changes all rows.\nDISTINCT looks at all selected columns together. AS gives another name (alias).\nWithout ORDER BY, the order of the rows is not fixed.',
      },
    ],
  },
  {
    topic: 'Filtering & functions',
    notes: [
      {
        title: 'NULL',
        trick: 'NULL = "I do not know". Two unknowns are not equal, so ask IS NULL. COALESCE = the first one who has an answer.',
        a: 'NULL means unknown. NULL = NULL is not true, so use IS NULL.\nCOALESCE(a, b) gives the first value that is not NULL. NULLIF(a, b) gives NULL when they are equal.\nCOUNT(*) counts rows. COUNT(col) skips NULL. COUNT(DISTINCT col) counts different values.',
        tip: 'NOT IN with a NULL in the list gives no rows. Use NOT EXISTS.',
      },
      {
        title: 'LIKE, CASE and other helpers',
        trick: '% = many letters, _ = one letter. BETWEEN takes both ends. CASE = if and else in SQL.',
        table: 'Tool | Example\nLIKE | name LIKE \'A%\' (% many, _ one character)\nIN | city IN (\'Kochi\', \'Delhi\')\nBETWEEN | Both ends are included\nCASE | CASE WHEN age < 18 THEN \'child\' ELSE \'adult\' END\nCAST | CAST(\'5\' AS INTEGER)',
        a: 'For dates with a time, use >= start and < next day, not BETWEEN.',
      },
      {
        title: 'String, number and date functions',
        trick: 'CEIL = ceiling, up. FLOOR = down. TRUNC = cut the date at the month. NOT IN with a NULL = finds nothing.',
        table: 'Kind | Functions\nText | UPPER, LOWER, LENGTH, TRIM, SUBSTRING, REPLACE, CONCAT\nNumber | ROUND, ABS, CEIL, FLOOR, MOD\nDate | CURRENT_DATE, EXTRACT(YEAR FROM d), DATE_TRUNC(\'month\', d)\nNULL | COALESCE; MySQL also has IFNULL',
        lang: 'sql',
        code: `ORDER BY CASE status WHEN 'urgent' THEN 1 WHEN 'open' THEN 2 ELSE 3 END;  -- own order
SELECT data->>'name' FROM items WHERE data->>'color' = 'red';             -- JSON in PostgreSQL
SELECT total / NULLIF(people, 0);                                         -- no division by zero`,
        a: 'Three-valued logic: true, false and unknown. WHERE keeps only true. NULL AND false is false, NULL OR true is true.\nDate functions have different names in each database.',
      },
    ],
  },
  {
    topic: 'Aggregation & grouping',
    notes: [
      {
        title: 'GROUP BY, WHERE and HAVING',
        trick: 'WHERE checks people at the door. HAVING checks the groups inside.',
        lang: 'sql',
        code: `SELECT dept, COUNT(*) AS people, AVG(salary) AS pay
FROM employees
WHERE active = true          -- rows, before grouping
GROUP BY dept
HAVING COUNT(*) > 5;         -- groups, after grouping`,
        a: 'Every column in SELECT must be in GROUP BY or inside COUNT, SUM, AVG, MIN or MAX.\nPivot: SUM(CASE WHEN month = 1 THEN total END) for each column.',
      },
      {
        title: 'Join text and pivot',
        trick: 'STRING_AGG = put names on one string, like pearls. Pivot = one CASE for each column.',
        lang: 'sql',
        code: `SELECT dept, STRING_AGG(name, ', ') FROM employees GROUP BY dept;  -- MySQL: GROUP_CONCAT

SELECT name,
  SUM(CASE WHEN month = 1 THEN total ELSE 0 END) AS jan,
  SUM(CASE WHEN month = 2 THEN total ELSE 0 END) AS feb
FROM sales GROUP BY name;                                          -- rows to columns`,
        a: 'SUM, AVG, MIN and MAX skip NULL.',
      },
    ],
  },
  {
    topic: 'Joins',
    notes: [
      {
        title: 'Joins',
        trick: 'INNER = the middle of two circles. LEFT = all my friends, with or without a partner. CROSS = everyone dances with everyone.',
        table: 'Join | Result\nINNER | Only rows that match\nLEFT | All left rows, NULL when there is no match\nRIGHT | All right rows\nFULL OUTER | All rows of both\nCROSS | Every row with every row\nSELF | A table with itself, such as employee and manager',
        lang: 'sql',
        code: `-- customers without orders
SELECT c.* FROM customers c
LEFT JOIN orders o ON o.customer_id = c.id
WHERE o.id IS NULL;`,
        tip: 'With LEFT JOIN, a filter on the right table in WHERE makes it an INNER JOIN. Put it in ON.',
      },
      {
        title: 'Self join and cross join',
        trick: 'Self join = one table with two masks: e for employee, m for manager. CROSS = a menu of all combinations.',
        lang: 'sql',
        code: `-- earns more than the manager
SELECT e.name FROM employees e
JOIN employees m ON m.id = e.manager_id
WHERE e.salary > m.salary;

-- every size with every color
SELECT * FROM sizes CROSS JOIN colors;`,
        a: 'A RIGHT JOIN is a LEFT JOIN with the tables changed. Most people write only LEFT JOIN.\nMySQL has no FULL OUTER JOIN. Use LEFT JOIN, UNION and RIGHT JOIN.\nOne left row with three matches gives three rows.',
      },
    ],
  },
  {
    topic: 'Subqueries & set operations',
    notes: [
      {
        title: 'UNION, EXISTS and subqueries',
        trick: 'UNION = a clean party, no doubles. UNION ALL = all come in, faster. EXCEPT = first minus second.',
        table: 'Tool | Result\nUNION | Both lists, no duplicates\nUNION ALL | Both lists, with duplicates; faster\nINTERSECT | Rows in both\nEXCEPT | Rows only in the first',
        a: 'A correlated subquery uses a value of the outer row, so it can run once for each row.\nEXISTS stops at the first match.',
      },
      {
        title: 'IN, EXISTS, ANY and ALL',
        trick: 'IN = is it on the list? EXISTS = is there anyone? It stops at the first yes. ANY = one, ALL = every one.',
        table: 'Tool | Good for\nIN | A short list\nEXISTS | Only "is there a match?"\nJOIN | You need columns of both tables; can give duplicates',
        lang: 'sql',
        code: `SELECT * FROM customers c
WHERE EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.id);

SELECT * FROM employees e                          -- correlated
WHERE salary > (SELECT AVG(salary) FROM employees WHERE dept = e.dept);

SELECT * FROM products WHERE price > ALL (SELECT price FROM old_products);`,
        a: '> ANY: larger than at least one. > ALL: larger than every one.',
      },
    ],
  },
  {
    topic: 'Views, procedures & triggers',
    notes: [
      {
        title: 'Views, procedures and triggers',
        trick: 'View = a window, always live. Materialized view = a photo, take it again. Trigger = a mousetrap, works alone. CALL a procedure.',
        table: 'Object | What it is\nView | A saved query; always fresh\nMaterialized view | A saved result; fast, must be refreshed\nFunction | Returns a value, used in a query\nProcedure | Does work, started with CALL\nTrigger | Runs automatically on insert, update or delete',
      },
      {
        title: 'Create a view and a trigger',
        trick: 'View = a short name for a long question. Trigger = hidden helper: use few, or nobody knows who did it.',
        lang: 'sql',
        code: `CREATE VIEW active_users AS SELECT id, name FROM users WHERE active = true;

CREATE TRIGGER log_change AFTER UPDATE ON users
FOR EACH ROW EXECUTE FUNCTION write_log();        -- PostgreSQL`,
        a: 'Views hide difficult queries and secret columns.\nTriggers are easy to forget, so use them little: for logs or checks.',
      },
    ],
  },
  {
    topic: 'Window functions & CTEs',
    notes: [
      {
        title: 'Window functions',
        trick: 'After a tie: ROW_NUMBER does not care (1, 2, 3), RANK skips (1, 1, 3), DENSE_RANK has no gap (1, 1, 2).\nLAG = looks back, LEAD = looks ahead.',
        table: 'Function | For salaries 90, 90, 80\nROW_NUMBER | 1, 2, 3\nRANK | 1, 1, 3\nDENSE_RANK | 1, 1, 2',
        lang: 'sql',
        code: `SELECT name, dept, salary,
  DENSE_RANK() OVER (PARTITION BY dept ORDER BY salary DESC) AS place,
  SUM(salary) OVER (ORDER BY id) AS running_total,
  LAG(salary) OVER (ORDER BY id) AS previous
FROM employees;`,
        a: 'GROUP BY makes one row for each group. A window function keeps all rows.\nLAG looks at the row before, LEAD at the row after.',
      },
      {
        title: 'CTE',
        trick: 'CTE = "WITH this helper table, do that". Recursive = climb the family tree step by step.',
        lang: 'sql',
        code: `WITH ranked AS (
  SELECT *, ROW_NUMBER() OVER (PARTITION BY dept ORDER BY salary DESC) AS n
  FROM employees
)
SELECT * FROM ranked WHERE n <= 3;   -- top 3 in each department`,
        a: 'A CTE is a named query for one statement. It makes long queries easy to read.\nA recursive CTE is for trees, such as managers and employees.',
      },
      {
        title: 'Frames, FIRST_VALUE and NTILE',
        trick: 'NTILE(4) = cut the class into 4 teams. A frame = a window that slides along the rows.',
        table: 'Function | Gives\nPERCENT_RANK | Place from 0 to 1\nCUME_DIST | Share of rows up to this one',
        lang: 'sql',
        code: `AVG(total) OVER (ORDER BY day ROWS BETWEEN 6 PRECEDING AND CURRENT ROW)   -- 7-day average
FIRST_VALUE(name) OVER (PARTITION BY dept ORDER BY salary DESC)           -- best paid
LAST_VALUE(name) OVER (ORDER BY id
  ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING)               -- needs the full frame
NTILE(4) OVER (ORDER BY salary)                                           -- four equal groups

WITH RECURSIVE tree AS (
  SELECT id, name FROM employees WHERE manager_id IS NULL
  UNION ALL
  SELECT e.id, e.name FROM employees e JOIN tree t ON e.manager_id = t.id
)
SELECT * FROM tree;`,
        a: 'Gaps and islands: find groups of values in a row. The value minus ROW_NUMBER() is the same inside one group.',
      },
    ],
  },
  {
    topic: 'Indexes & performance',
    notes: [
      {
        title: 'Indexes',
        trick: 'Index = the last pages of a book: fast to find, but you must update them when you write.\nIndex (a, b) = a phone book: by last name works, by first name only does not.',
        table: 'Kind | Meaning\nClustered | The table itself is in this order; one for each table\nNon-clustered | A separate list with pointers; many are possible',
        a: 'An index finds rows fast, like the index of a book. It makes writes slower and needs space.\nAn index on (a, b) helps for a, and for a with b, but not for b alone.\nWHERE LOWER(email) = ... and LIKE \'%abc\' do not use a normal index.',
        tip: 'Check with EXPLAIN. "Seq Scan" on a large table often means a missing index.',
      },
      {
        title: 'How to fix a slow query',
        trick: '"Explain, Index, Less, Join, Page" = EXPLAIN first, add an index, select less, no N+1, use paging.',
        a: '1. Run EXPLAIN ANALYZE.\n2. Add an index for WHERE, JOIN and ORDER BY.\n3. Select only the columns you need.\n4. Remove N+1 queries: use a join or one query with IN.\n5. Use paging, and cache results that do not change often.\nA connection pool keeps connections open and uses them again.',
      },
      {
        title: 'SQL injection',
        trick: 'Never glue user text into SQL. Parameters = a closed envelope: the database reads it as data, not as an order.',
        lang: 'python',
        code: `# wrong
cur.execute("SELECT * FROM users WHERE name = '" + name + "'")
# right
cur.execute("SELECT * FROM users WHERE name = %s", (name,))`,
        a: 'Always use parameters. An ORM does this for you, but raw SQL in an ORM can still be unsafe.',
      },
      {
        title: 'N+1, pooling and ORM',
        trick: 'N+1 = one trip to the shop for each egg. Pool = taxis that wait with the engine on. ORM = a translator.',
        table: 'Topic | Short answer\nN+1 | One query for the list and one for each item; use a join or eager loading\nConnection pool | Opening a connection is slow, so keep some open\nORM | Fast to write, safe parameters, changes are tracked\nRaw SQL | Better for difficult reports and speed',
        lang: 'sql',
        code: `CREATE INDEX idx_orders ON orders (customer_id, created_at);
EXPLAIN SELECT * FROM orders WHERE customer_id = 5;`,
        a: 'Many projects use an ORM for normal work and raw SQL for reports.',
      },
    ],
  },
  {
    topic: 'Design & normalization',
    notes: [
      {
        title: 'Normalization',
        trick: '"The key, the whole key, and nothing but the key" = 1NF, 2NF, 3NF.',
        table: 'Form | Rule\n1NF | One value in each cell\n2NF | Each column depends on the whole key\n3NF | No column depends on another non-key column',
        table2: 'OLTP | OLAP\nMany small reads and writes | Large reports\nShop, bank | Data warehouse',
        a: 'Normalization removes repeated data. Denormalization repeats data on purpose for faster reads.\nMany-to-many needs a third table, such as order_items.',
      },
      {
        title: 'ER diagram and shop design',
        trick: 'One-to-many: the key lives with the many. Many-to-many: they need a third table, like a wedding book.',
        table: 'Relation | Example | How\nOne-to-one | User and profile | Foreign key with UNIQUE\nOne-to-many | User and orders | Foreign key in orders\nMany-to-many | Orders and products | Extra table order_items',
        a: 'An ER diagram shows tables and how they are linked.\nShop: users, products, orders (user_id, status, date), order_items (order_id, product_id, quantity, price).\nSave the price in order_items, because the product price can change later.\nA star schema is for OLAP: one fact table (sales) with dimension tables around it (date, product, shop).',
      },
    ],
  },
  {
    topic: 'Transactions & concurrency',
    notes: [
      {
        title: 'ACID',
        trick: 'ACID: All or nothing, Consistent rules, I am alone, Done is done.',
        table: 'Letter | Meaning\nAtomicity | All or nothing\nConsistency | The rules are always kept\nIsolation | Transactions do not disturb each other\nDurability | Saved data survives a crash',
        a: 'Example: money leaves one account and arrives in the other, or nothing happens.',
      },
      {
        title: 'Isolation levels',
        trick: 'From weak to strong: "Ugly Cats Rarely Smile" = Uncommitted, Committed, Repeatable, Serializable. Each step stops one more problem.',
        table: 'Level | Dirty read | Non-repeatable read | Phantom read\nRead uncommitted | Possible | Possible | Possible\nRead committed | No | Possible | Possible\nRepeatable read | No | No | Possible\nSerializable | No | No | No',
        a: 'This is the SQL standard. PostgreSQL also stops phantoms in repeatable read.\nMVCC keeps several versions of a row, so readers do not block writers.',
      },
      {
        title: 'Locks and deadlocks',
        trick: 'Optimistic = hopes for the best, checks at the end. Pessimistic = locks the door first.\nDeadlock = two people in a door: "you first".',
        table: 'Lock | Idea | Good when\nOptimistic | Check a version number when saving | Conflicts are rare\nPessimistic | SELECT ... FOR UPDATE | Conflicts are common',
        a: 'Deadlock: two transactions wait for each other. Lock in the same order, keep transactions short, and try again.',
      },
      {
        title: 'Transactions in code',
        trick: 'Dirty = not washed (not committed). Non-repeatable = same row, new value. Phantom = a ghost row appears.',
        table: 'Problem | Meaning\nDirty read | You read data that is not committed\nNon-repeatable read | The same row has a new value\nPhantom read | New rows appear in the same query',
        lang: 'sql',
        code: `BEGIN;
UPDATE accounts SET money = money - 100 WHERE id = 1;
UPDATE accounts SET money = money + 100 WHERE id = 2;
COMMIT;      -- or ROLLBACK

-- optimistic lock
UPDATE products SET stock = 4, version = 8 WHERE id = 1 AND version = 7;  -- 0 rows: try again`,
      },
    ],
  },
  {
    topic: 'Scaling, NoSQL & operations',
    notes: [
      {
        title: 'Replication, sharding and CAP',
        trick: 'Replication = photocopies. Partitioning = drawers in one desk. Sharding = desks in different offices.\nCAP: when the line is cut, be right or be reachable.',
        table: 'Word | Meaning\nReplication | Copies of the same data: more reads, backup server\nPartitioning | One table in parts on one server\nSharding | Parts of the data on different servers',
        table2: 'NoSQL type | Example\nDocument | MongoDB\nKey-value | Redis, DynamoDB\nWide column | Cassandra\nGraph | Neo4j',
        a: 'CAP: when the network breaks, you must choose consistency or availability.\nBackups: a full copy plus the log gives point-in-time recovery. Test the restore.\nRedis as a cache: look in Redis, if missing read the database and save it with an expiry time.',
      },
      {
        title: 'MongoDB, Redis and replicas',
        trick: 'Write to the boss (primary), read from the helpers (replicas). Helpers hear the news a little late. TTL = best-before date.',
        lang: 'javascript',
        code: `db.users.insertOne({ name: 'Anu', tags: ['a', 'b'] })
db.users.find({ tags: 'a' }).sort({ name: 1 }).limit(5)`,
        a: 'Primary and replica: writes go to the primary, reads can go to replicas. A replica can be a little late (lag).\nAsynchronous replication is fast but can lose the last writes. Synchronous is safe but slower.\nRedis cache: set an expiry time (TTL), and delete the key when the data changes.',
      },
    ],
  },
  {
    topic: 'Coding: top-N & ranking',
    notes: [
      {
        title: 'Second highest and top N',
        trick: '"Nth with ties" = DENSE_RANK = n. "For each" in the question = PARTITION BY.',
        lang: 'sql',
        code: `SELECT MAX(salary) FROM employees
WHERE salary < (SELECT MAX(salary) FROM employees);

-- Nth highest: change 3
SELECT DISTINCT salary FROM (
  SELECT salary, DENSE_RANK() OVER (ORDER BY salary DESC) AS n FROM employees
) t WHERE n = 3;`,
        a: 'Use DENSE_RANK when equal salaries share a place. For each department add PARTITION BY dept.',
      },
      {
        title: 'Ranking queries',
        trick: 'Exactly N people = ROW_NUMBER. Share the medal = RANK or DENSE_RANK. OFFSET is n - 1, because you skip the ones before.',
        lang: 'sql',
        code: `-- highest paid in each department
SELECT * FROM (
  SELECT e.*, RANK() OVER (PARTITION BY dept ORDER BY salary DESC) AS n FROM employees e
) t WHERE n = 1;

-- rank by total sales in each category
SELECT category, product, SUM(total) AS sales,
  RANK() OVER (PARTITION BY category ORDER BY SUM(total) DESC) AS place
FROM sales GROUP BY category, product;

-- rows in each group
SELECT dept, COUNT(*) FROM employees GROUP BY dept;

-- median in PostgreSQL
SELECT PERCENTILE_CONT(0.5) WITHIN GROUP (ORDER BY salary) FROM employees;`,
        a: 'Exactly N rows: ROW_NUMBER. With equal places: RANK or DENSE_RANK.\nNth highest in a short way: ORDER BY salary DESC LIMIT 1 OFFSET n - 1, with DISTINCT.',
      },
    ],
  },
  {
    topic: 'Coding: duplicates, gaps & joins',
    notes: [
      {
        title: 'Duplicates, gaps and trends',
        trick: 'Doubles: GROUP BY and HAVING COUNT > 1. Days in a row: date minus row number. Before and after: LAG and LEAD.',
        table: 'Question | Tool\nEarns more than the manager | SELF JOIN\nRunning total | SUM() OVER (ORDER BY ...)\nGrowth by month | LAG()\nDays in a row | Date minus ROW_NUMBER()\nMissing ids | LEAD() or a list of numbers',
        lang: 'sql',
        code: `-- find duplicates
SELECT email, COUNT(*) FROM users GROUP BY email HAVING COUNT(*) > 1;

-- delete duplicates, keep the first
DELETE FROM users WHERE id NOT IN (SELECT MIN(id) FROM users GROUP BY email);`,
        a: 'In MySQL, put the inner SELECT of this DELETE in another subquery.',
      },
      {
        title: 'Gaps and pairs',
        trick: 'a.id < b.id = shake hands only once, and never with yourself. "Without orders" = LEFT JOIN and IS NULL.',
        lang: 'sql',
        code: `-- missing ids
SELECT id + 1 AS gap_start, next_id - 1 AS gap_end
FROM (SELECT id, LEAD(id) OVER (ORDER BY id) AS next_id FROM users) t
WHERE next_id - id > 1;

-- pairs in the same department
SELECT a.name, b.name FROM employees a
JOIN employees b ON a.dept = b.dept AND a.id < b.id;`,
        a: 'a.id < b.id gives each pair only once and never a person with themselves.\nCustomers without orders: LEFT JOIN and IS NULL, or NOT EXISTS.',
      },
    ],
  },
  {
    topic: 'Coding: running totals & trends',
    notes: [
      {
        title: 'Running total, growth and days in a row',
        trick: 'Running total = SUM with OVER and ORDER BY. Growth = now minus LAG. Streak = date minus number stays the same.',
        lang: 'sql',
        code: `SELECT day, SUM(total) OVER (ORDER BY day) AS running FROM sales;

-- growth by month in percent
SELECT month, total,
  ROUND(100.0 * (total - LAG(total) OVER (ORDER BY month))
    / NULLIF(LAG(total) OVER (ORDER BY month), 0), 1) AS growth
FROM monthly;

-- 3 or more days in a row (PostgreSQL)
SELECT user_id FROM (
  SELECT user_id, day, day - (ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY day))::int AS grp
  FROM (SELECT DISTINCT user_id, day FROM logins) d
) t GROUP BY user_id, grp HAVING COUNT(*) >= 3;`,
        a: 'Days in a row: the date minus the row number is the same for the whole group.\nUse DISTINCT first, because a user can log in twice on one day.',
      },
    ],
  },
]
