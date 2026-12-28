# Builds the Spring Boot page data from part1.txt and part2.txt. Each example is started as
# a real Spring Boot app, the listed requests are sent to it, and what it prints is saved.
# Usage: MVN=/path/to/mvn python3 scripts/spring_questions/gen.py [work_dir]
#   needs JDK 21+, Maven and internet. Results are cached in work_dir, so only changed
#   examples run again; delete work_dir/cache to run everything.
#
# Format of the part files:
#   ## Sub-topic
#   === Level | Question
#   answer (one paragraph)
#   ---            app      (---sec: with Spring Security, ---test: JUnit, ---text:<lang>: not run)
#   code           a line "// application.properties: key=value" is also applied as a setting
#   >>>            requests to send, or the written output for ---text
import hashlib, json, os, re, subprocess, sys, tempfile
from concurrent.futures import ThreadPoolExecutor

here = os.path.dirname(os.path.abspath(__file__))
pages = os.path.join(here, '..', '..', 'src', 'pages')
work = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else os.path.join(tempfile.gettempdir(), 'spring_questions'))
os.makedirs(os.path.join(work, 'cache'), exist_ok=True)
read = lambda p: open(p, encoding='utf-8').read()

items, topics = [], []
for part in ('part1.txt', 'part2.txt'):
    for section in re.split(r'(?m)^## ', read(os.path.join(here, part)))[1:]:
        topic, rest = section.split('\n', 1)
        titles = []
        for block in re.split(r'(?m)^=== ', rest)[1:]:
            head, body = block.split('\n', 1)
            level, q = head.split(' | ', 1)
            answer, mode, code, extra = re.match(r'(.*?)\n---(\S*)\n(.*?)\n>>>\n?(.*)$', body, re.S).groups()
            items.append({'q': q.strip(), 'level': level, 'a': answer.strip(), 'mode': mode, 'code': code.strip(), 'extra': extra.strip()})
            titles.append(q.strip())
        topics.append((topic.strip(), titles))

pom = read(os.path.join(here, 'pom.xml'))
def classpath(profile):
    f = os.path.join(work, f'{profile or "base"}-{hashlib.sha1(pom.encode()).hexdigest()[:8]}.cp')
    if not os.path.exists(f):
        subprocess.run([os.environ.get('MVN', 'mvn'), '-q', '-B', '-f', os.path.join(here, 'pom.xml'),
                        f'-Dmaven.repo.local={os.path.join(work, "repo")}', *(['-P' + profile] if profile else []),
                        'dependency:build-classpath', f'-Dmdep.outputFile={f}'], check=True)
    return read(f)
cps = {'': classpath(''), 'sec': classpath('sec')}
cps['test'] = cps['']
base_imports, sec_imports, test_imports = re.split(r'(?m)^# (?:sec|test)\n', read(os.path.join(here, 'imports.txt')))
drivers = {'': read(os.path.join(here, 'Driver.java.txt')), 'test': read(os.path.join(here, 'TestDriver.java.txt'))}
drivers['sec'] = drivers['']

def run(item):
    mode, code = item['mode'], item['code']
    if mode.startswith('text:'):
        item['output'], item['lang'] = item['extra'], mode[5:]
        return
    props = re.findall(r'(?m)^// application\.properties: (.+)$', code)
    app = re.search(r'@SpringBootApplication[\s\S]*?class (\w+)', code)
    test = re.search(r'class (\w+Test)\b', code)
    src = 'package demo;\n' + base_imports + {'sec': sec_imports, 'test': test_imports}.get(mode, '')
    src += re.sub(r'(?m)^public (?=class|interface|record|enum)', '', code) + '\n'
    if not app: src += '@SpringBootApplication class HiddenApp {}\n'
    src += drivers[mode].replace('APP', app.group(1) if app else 'HiddenApp').replace('TEST', test.group(1) if test else '')
    settings = ['spring.main.banner-mode=off', 'server.port=0', 'logging.level.root=OFF', *props]
    if any(p.startswith('logging.level') for p in props): settings.append('spring.main.log-startup-info=false')
    key = hashlib.sha1('\0'.join([src, item['extra'], cps[mode], *settings]).encode()).hexdigest()
    cached = os.path.join(work, 'cache', key)
    if os.path.exists(cached):
        item['output'] = read(cached)
        return
    with tempfile.TemporaryDirectory() as d:
        put = lambda name, text: open(os.path.join(d, name), 'w', encoding='utf-8').write(text)
        put('Driver.java', src); put('requests.txt', item['extra']); put('application.properties', '\n'.join(settings))
        if mode == 'test': put('logback-test.xml', '<configuration><root level="OFF"/></configuration>')
        cp = d + os.pathsep + cps[mode]
        fast = ['-XX:TieredStopAtLevel=1', '-Xmx512m']
        c = subprocess.run(['javac', *['-J' + f for f in fast], '-parameters', '-proc:none', '-encoding', 'UTF-8', '-cp', cp, '-d', d, 'Driver.java'], cwd=d, capture_output=True, text=True)
        if c.returncode: return c.stderr[-1800:]
        def once(_):
            r = subprocess.run(['java', *fast, '-Xshare:auto', '-cp', cp, 'demo.Driver'], cwd=d, capture_output=True, text=True, timeout=60)
            if r.returncode: return None, (r.stdout + r.stderr)[-2500:] or 'exit %d' % r.returncode
            return '\n'.join(l.rstrip() for l in r.stdout.strip().split('\n')), None
        first, e = once(0)
        if e: return e
        second, e = once(1)
        if e: return e
        if first != second: return 'output changes between runs:\n' + first + '\n--\n' + second
        if not first: return 'no output'
    item['output'] = first
    open(cached, 'w', encoding='utf-8').write(first)

with ThreadPoolExecutor(5) as pool:
    failed = [(i['q'], e) for i, e in zip(items, pool.map(run, items)) if e]
for q, e in failed: print('FAILED:', q, '\n', e)
if failed: sys.exit(f'{len(failed)} of {len(items)} failed')

s = lambda v: json.dumps(v, ensure_ascii=False)
t = lambda v: '`' + v.replace('\\', '\\\\').replace('`', '\\`').replace('${', '\\${') + '`'
with open(os.path.join(pages, 'springQuestionsData.js'), 'w', encoding='utf-8') as f:
    f.write('// Spring Boot interview questions, basics to advanced.\n'
            '// Generated by scripts/spring_questions/gen.py: edit the part files there and run it again.\n'
            '// Output is real (Spring Boot 4.2.1, Java 21), except items with `lang` (config files and\n'
            '// terminal commands), where it is written by hand.\n\nexport const questions = [\n')
    for i in items:
        f.write(f"  {{\n    q: {s(i['q'])},\n    level: '{i['level']}',\n    a: {s(i['a'])},\n"
                + (f"    lang: '{i['lang']}',\n" if 'lang' in i else '')
                + f"    code: {t(i['code'])},\n    output: {t(i['output'])},\n  }},\n")
    f.write(']\n')
with open(os.path.join(pages, 'topics', 'springTopics.js'), 'w', encoding='utf-8') as f:
    f.write('// Sub-topics for the spring page, in learning order.\n'
            '// Generated by scripts/spring_questions/gen.py.\nexport default [\n')
    for topic, titles in topics:
        f.write(f"  {{\n    topic: {s(topic)},\n    questions: [\n" + ''.join(f'      {s(q)},\n' for q in titles) + '    ],\n  },\n')
    f.write(']\n')
print(len(items), 'questions,', len(topics), 'topics')
