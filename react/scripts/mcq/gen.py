# Builds the multiple-choice quiz data from part*.txt.
# Questions with js, python, java or sql code are run, and the real output must match the
# correct option, so a wrong answer can't get onto the page.
# It also checks that every sub-topic of every page has at least MIN_PER_SUB questions.
# Usage: python3 scripts/mcq/gen.py   (needs node, python3 and JDK 21+)
#
# Format:
#   ## Topic
#   @ Sub-topic               same name as on the topic's page (src/pages/topics/*.js)
#   ? B | question          level: B(asics), I(ntermediate), A(dvanced)
#   |js code line           optional code; "|java! " = show it but don't run it
#   + correct option
#   - wrong option          (three of them; the page order is mixed below)
#   = explanation
import glob, hashlib, json, os, re, sqlite3, subprocess, sys, tempfile
from concurrent.futures import ThreadPoolExecutor

here = os.path.dirname(os.path.abspath(__file__))
pages = os.path.join(here, '..', '..', 'src', 'pages')
LEVELS = {'B': 'Basics', 'I': 'Intermediate', 'A': 'Advanced'}
MIN_PER_SUB = 3
# Quiz topic -> the topic files of its page
TOPIC_FILES = {
    'JavaScript': ['jsBasics', 'javascript'], 'TypeScript': ['typescript'], 'React': ['react'], 'Angular': ['angular'],
    'CSS': ['css'], 'Java': ['java'], 'Spring Boot': ['spring'], 'Python': ['python'], 'FastAPI': ['fastapi'],
    'Database': ['database'], 'Git': ['git'], 'Docker': ['docker'], 'AWS': ['aws'], 'AI/ML': ['aiMl'], 'GenAI & RAG': ['genai'],
}
RUN = {'js', 'python', 'java', 'sql'}
slug = lambda t: re.sub(r'[^a-z0-9]+', '-', t.lower().replace('&', 'and')).strip('-')  # same as src/lib/levels.js

load = f'''const o = {{}}
for (const [name, files] of Object.entries({json.dumps(TOPIC_FILES)})) o[name] = [...new Set((await Promise.all(files.map((f) => import('file://{os.path.abspath(pages)}/topics/' + f + 'Topics.js')))).flatMap((m) => m.default.map((t) => t.topic)))]
console.log(JSON.stringify(o))'''
subs = json.loads(subprocess.run(['node', '--input-type=module', '-e', load], capture_output=True, text=True, check=True).stdout)

items, topics = [], []
for part in sorted(glob.glob(os.path.join(here, 'part*.txt'))):
    for line in open(part, encoding='utf-8').read().split('\n'):
        mark, text = line[:1], line[2:]
        if line.startswith('## '):
            topic = line[3:].strip()  # a topic can continue in a later file
            if topic not in topics: topics.append(topic)
            sub = None
        elif mark == '@':
            sub = text.strip()
            if sub not in subs[topic]: sys.exit(f'{part}: {topic} has no sub-topic called {sub}')
        elif mark == '?':
            level, q = text.split(' | ', 1)
            items.append({'q': q, 'topic': topic, 'sub': sub, 'level': LEVELS[level], 'code': [], 'wrong': []})
        elif mark == '|':
            lang, _, code = line[1:].partition(' ')
            items[-1]['lang'] = lang
            items[-1]['code'].append(code)
        elif mark == '+': items[-1]['right'] = text
        elif mark == '-': items[-1]['wrong'].append(text)
        elif mark == '=': items[-1]['why'] = text
        elif line.strip(): sys.exit(f'bad line in {part}: {line}')

# In the order of the pages: topic, sub-topic, then easy questions first
items.sort(key=lambda i: (topics.index(i['topic']), subs[i['topic']].index(i['sub']), list(LEVELS.values()).index(i['level'])))

problems, seen = [], set()
for t in topics:
    for name in subs[t]:
        n = sum(i['topic'] == t and i['sub'] == name for i in items)
        if n < MIN_PER_SUB: problems.append(f'{t} / {name}: only {n} questions')
for i in items:
    options = [i.get('right'), *i['wrong']]
    if len(options) != 4 or len(set(options)) != 4 or None in options or 'why' not in i: problems.append('needs 4 different options and an explanation: ' + i['q'])
    if max(map(len, options)) > 75: problems.append('option is too long: ' + i['q'])
    if i['q'] in seen: problems.append('duplicate: ' + i['q'])
    seen.add(i['q'])

def real_output(i):
    code = '\n'.join(i['code'])
    if i['lang'] == 'sql':
        rows = sqlite3.connect(':memory:').execute(code).fetchall()
        return ', '.join(' '.join(map(str, r)) for r in rows)
    if i['lang'] == 'java':
        with tempfile.TemporaryDirectory() as d:
            f = os.path.join(d, 'Main.java')
            open(f, 'w').write('import java.util.*;\npublic class Main { public static void main(String[] args) {\n' + code + '\n} }')
            r = subprocess.run(['java', f], capture_output=True, text=True, timeout=30)
    else:
        r = subprocess.run(['node', '-e', code] if i['lang'] == 'js' else ['python3', '-I', '-c', code], capture_output=True, text=True, timeout=30)
    if r.returncode:
        return i['right'] if re.search(r'(?m)^' + re.escape(i['right']) + ':', r.stderr) else 'ERROR ' + r.stderr[-400:]
    return ' '.join(r.stdout.split())

runnable = [i for i in items if i.get('lang') in RUN]
with ThreadPoolExecutor(5) as pool:
    for i, out in zip(runnable, pool.map(real_output, runnable)):
        if out != i['right']: problems.append(f"{i['q']}\n    marked correct: {i['right']}\n    real output:    {out}")
if problems: sys.exit('\n'.join(problems))

# Mix the options. The order depends only on the question text, so it is the same on every run.
positions = [0] * 4
for i in items:
    options = sorted([i['right'], *i['wrong']], key=lambda o: hashlib.sha1((i['q'] + o).encode()).hexdigest())
    i['options'], i['answer'] = options, options.index(i['right'])
    positions[i['answer']] += 1

s = lambda v: json.dumps(v, ensure_ascii=False)
head = '// Generated by scripts/mcq/gen.py: edit the part files there and run it again.\n'
with open(os.path.join(pages, 'mcqData.js'), 'w', encoding='utf-8') as f:
    f.write('// Multiple-choice questions for every topic. answer = index of the correct option.\n' + head + 'export const questions = [\n')
    for i in items:
        d = {k: i[k] for k in ('q', 'topic', 'sub', 'level')}
        if i['code']: d |= {'lang': i['lang'].rstrip('!'), 'code': '\n'.join(i['code'])}
        d |= {k: i[k] for k in ('options', 'answer', 'why')}
        f.write('  { ' + ', '.join(f'{k}: {s(v)}' for k, v in d.items()) + ' },\n')
    f.write(']\n')
with open(os.path.join(pages, 'topics', 'mcqTopics.js'), 'w', encoding='utf-8') as f:
    f.write('// Quiz topics and their questions, for the Index page.\n' + head + 'export default [\n')
    for t in topics:
        f.write(f'  {{\n    topic: {s(t)},\n    questions: [\n' + ''.join(f"      {s(i['q'])},\n" for i in items if i['topic'] == t) + '    ],\n  },\n')
    f.write(']\n')
longest = sum(len(i['right']) > max(map(len, i['wrong'])) for i in items)
print(f'{len(items)} questions, {len(topics)} topics, {sum(map(len, subs.values()))} sub-topics, {len(runnable)} checked by running the code')
print('correct option position:', positions, '| correct option is the longest:', longest)
