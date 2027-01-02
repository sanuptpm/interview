// Short notes for Python. Shown by pages/ShortNotes.jsx; the format is explained in components/Note.jsx.
// The sub-topics are the same as on the interview page (checked by scripts/topics/notes_check.mjs).
export const sections = [
  {
    topic: 'Python basics',
    notes: [
      {
        title: 'What is Python?',
        trick: 'Python = easy words and spaces. venv = a separate lunch box for each project.',
        a: 'Python is easy to read, has dynamic types and uses spaces to make blocks.\nCode is changed to bytecode, and the Python virtual machine runs it.\nUse a virtual environment (venv) for each project. pip installs packages.\nPEP 8 is the style guide: snake_case for functions, PascalCase for classes.',
      },
      {
        title: 'Names, conversion and built-in functions',
        trick: 'Names = snake_case, classes = CapWords. input() always gives a string, so wrap it in int().',
        table: 'Topic | Short answer\nVariable names | Letters, digits and _; not a digit first; Age and age are different\nComment | # text, for developers\nDocstring | """text""" in a function; help() shows it\ninput() | Always gives a string: int(input())\nprint() | print(a, b, sep="-", end="")\ntype(x) | The exact type\nisinstance(x, int) | Also true for child classes; better for checks\nNone | "No value"; functions without return give None\nConversion | int("5"), float("1.5"), str(5), list("ab")\nchr(65), ord("A") | "A" and 65\nbin(5), hex(255) | "0b101" and "0xff"',
        lang: 'python',
        code: `a, b = b, a                              # swap
any([0, 1])                              # True: at least one
all([1, 1])                              # True: every one
max(words, key=len, default="")          # longest word, safe for an empty list
sum([1, 2], 10)                          # 13: starts at 10`,
        a: 'Pythonic means simple, readable code that uses Python\'s own tools, such as enumerate and not range(len()).',
      },
    ],
  },
  {
    topic: 'Operators & truthiness',
    notes: [
      {
        title: 'is, ==, and truthy values',
        trick: 'is = same person. == = looks the same. For None always "is".\nEmpty things are False: 0, "", [], {}.',
        a: '== compares the value. is compares the object itself. Use is for None: if x is None.\nFalsy: None, False, 0, 0.0, "", [], {}, set().\n/ gives a float: 7 / 2 is 3.5. // rounds down: 7 // 2 is 3. % gives the rest.\nand and or return one of the values, not always True or False.',
      },
      {
        title: 'Numbers and short-circuit',
        trick: 'One slash = exact. Two slashes = rounded down. % = what is left.\n"and" stops at the first no, "or" stops at the first yes.',
        lang: 'python',
        code: `7 // 2, 7 % 2, 2 ** 3      # 3, 1, 8
divmod(7, 2)               # (3, 1)
pow(2, 10, 1000)           # 24: power, then the rest
round(2.5)                 # 2: goes to the even number
0.1 + 0.2 == 0.3           # False
math.isclose(0.1 + 0.2, 0.3)   # True
"" or "default"            # 'default'`,
        a: 'Order: **, then *, /, //, %, then + -, then comparisons, not, and, or. Use ( ) when you are not sure.\nShort-circuit: with "and" Python stops at the first false value, with "or" at the first true value.\n"in" looks in the keys of a dict, in the items of a list, and for a part of a string.\nUse Decimal for money.',
      },
    ],
  },
  {
    topic: 'Data types & mutability',
    notes: [
      {
        title: 'Data types',
        trick: 'Brackets: [ ] list changes, ( ) tuple is closed, { } set or dict. Empty {} is a dict.',
        table: 'Type | Example | Can change?\nint, float, bool, str | 5, 1.5, True, "a" | No\ntuple | (1, 2) | No\nfrozenset | frozenset([1]) | No\nlist | [1, 2] | Yes\ndict | {"a": 1} | Yes\nset | {1, 2} | Yes',
        a: 'A variable is a name for an object. b = a does not copy: both names point to the same list.',
        tip: 'Only objects that do not change can be dict keys.',
      },
      {
        title: 'Shallow or deep copy?',
        trick: '= is a second name for one house. copy = new house, same furniture inside. deepcopy = everything new.',
        table: 'Way | Copy\nb = a | No copy\na.copy(), a[:], list(a) | Shallow: inner lists are shared\ncopy.deepcopy(a) | Everything is new',
      },
      {
        title: 'Mutable, immutable and hash',
        trick: 'Mutable = whiteboard. Immutable = printed paper. Only printed paper can be a dict key.',
        a: 'If you change a list, all names for it see the change. If you "change" a string, you get a new object.\nhash() gives a number for an object. Dict and set use it to find items fast.\nA key must be hashable: its value must never change. A tuple with a list inside is not hashable.',
      },
    ],
  },
  {
    topic: 'Strings',
    notes: [
      {
        title: 'Strings',
        trick: '[start:stop:step]: start is in, stop is out. [::-1] = walk backwards.',
        lang: 'python',
        code: `name = "Anu"
f"Hello {name}, {3.14159:.2f}"     # 'Hello Anu, 3.14'
"a,b".split(",")                   # ['a', 'b']
"-".join(["a", "b"])               # 'a-b'
"hello"[::-1]                      # 'olleh'`,
        a: 'Strings cannot change. Each method gives a new one.\nSlicing is [start:stop:step]. stop is not included.\njoin() is faster than + in a loop.',
      },
      {
        title: 'String methods',
        trick: 'find is friendly (-1), index is angry (error). "r" in front = from the right. "is..." = a question.',
        table: 'Need | Method\nFind a place | find gives -1, index gives an error; rfind from the end\nSplit | split, rsplit from the right, splitlines by lines\nSplit in three | "a=b".partition("=") gives ("a", "=", "b")\nRemove at the ends | strip, lstrip, rstrip; removeprefix, removesuffix\nCase | upper, lower, title, capitalize, swapcase\nStart or end | startswith(("a", "b")), endswith\nCheck | isdigit, isalpha, isalnum, isspace\nFill | "5".zfill(3) is "005"; center, ljust, rjust\nReplace | replace("a", "b", 1): only the first',
        lang: 'python',
        code: `f"{1234567.891:,.2f}"    # '1,234,567.89'
f"{0.256:.1%}"           # '25.6%'
f"{'hi':>5}"             # '   hi'  (< left, ^ middle)
"%s %d" % ("a", 1)       # old style
"{} {}".format("a", 1)   # older style`,
        a: 'f-strings are the best choice. strip("ab") removes these letters, not the word.',
      },
    ],
  },
  {
    topic: 'Lists & tuples',
    notes: [
      {
        title: 'list, tuple, set or dict?',
        trick: 'list = changes, tuple = tied, set = single (unique), dict = dictionary.',
        table: 'Type | Order | Duplicates | Use it for\nlist | Yes | Yes | Items that change\ntuple | Yes | Yes | Fixed values, several return values\nset | No | No | Unique values, fast "in"\ndict | Order of adding | Unique keys | Key and value',
        a: '"in" is O(n) for a list and O(1) for a set or dict.',
      },
      {
        title: 'List and dict methods',
        trick: 'append = one. extend = many. sort = changes the list, returns None. sorted = gives a new one.',
        table: 'Need | Use\nAdd one item | append\nAdd many items | extend\nRemove by value or index | remove, pop\nSort in place | list.sort()\nSorted copy | sorted(list)\nRead a key safely | d.get("x", 0)\nLoop over both | for k, v in d.items()\nJoin two dicts | {**a, **b}',
        a: 'sort() returns None. sorted() returns a new list.',
      },
      {
        title: 'Change, remove and sort lists',
        trick: 'remove = by value. pop = by place, and hands it to you. del = by place, and says nothing.',
        table: 'Code | Result\ninsert(0, x) | Adds at a place\nremove(x) | First item with this value\npop(i) | Removes and returns; the last one without i\ndel a[0] | Removes, returns nothing\na.clear() | Empties the same list; a = [] makes a new one\na[-1] | Last item\na[::2], a[::-1] | Every second, reversed copy\ncount, index | How many, and where\nreverse(), reversed(a) | In place, and an iterator',
        lang: 'python',
        code: `users.sort(key=lambda u: (-u["age"], u["name"]))   # age down, name up
grid = [[0] * 3 for _ in range(2)]                 # right way for a 2D list
t = (1,)                                           # tuple with one item
t2 = t[:0] + (9,)                                  # a "changed" tuple is a new tuple`,
        a: '[[0] * 3] * 2 is wrong: both rows are the same list.',
      },
    ],
  },
  {
    topic: 'Sets & dicts',
    notes: [
      {
        title: 'Set operations',
        trick: '& = both. | = all. - = only mine. ^ = one of us, but not both.\ndiscard is calm, remove shouts when it is missing.',
        table: 'Code | Meaning\na & b | In both\na - b | Only in a\na ^ b | In one, not in both\na.union(b) | All items\na <= b, issubset | a is inside b\nissuperset | a contains b\nisdisjoint | Nothing in common',
        a: 'add adds one item. remove gives an error when it is missing, discard does not.\n{} is an empty dict. An empty set is set(). A frozenset cannot change, so it can be a key.',
      },
      {
        title: 'Dict tools',
        trick: '[ ] shouts when the key is missing, get stays calm. setdefault = look, and put it there if missing.',
        lang: 'python',
        code: `d["a"] = 1                       # add or change
d.pop("x", None)                 # remove, no error
d.popitem()                      # removes the last one
d.update({"b": 2})
new = {**d, "c": 3}              # merge; or use the merge operator
d.setdefault("list", []).append(1)
groups = defaultdict(list)       # a new list for each new key
dict.fromkeys(["a", "b"], 0)     # {'a': 0, 'b': 0}`,
        a: 'keys(), values() and items() are live views: they show later changes.\nPitfall: dict.fromkeys(keys, []) gives the same list to every key.\nDo not add or remove keys while you loop. Loop over list(d).',
      },
    ],
  },
  {
    topic: 'Control flow',
    notes: [
      {
        title: 'if, loops and match',
        trick: 'break = leave. continue = next round. pass = nothing here. match = switch with patterns.',
        lang: 'python',
        code: `label = "adult" if age >= 18 else "child"     # ternary

for i in range(2, 10, 2): ...                 # 2 4 6 8, the end is not included

for n in nums:
    if n < 0: break                           # leave the loop
    if n == 0: continue                       # next round
else:
    print("no break")

match command.split():
    case ["go", place]: move(place)
    case ["stop"] | ["quit"]: stop()
    case _: print("unknown")

while (line := file.readline()):              # walrus: save and check
    print(line)`,
        a: 'pass does nothing. It is used for an empty block.',
      },
    ],
  },
  {
    topic: 'Functions & arguments',
    notes: [
      {
        title: 'Arguments',
        trick: 'One star = tuple. Two stars = dict. "One is a list of things, two is a pair (name and value)."\nA default list is shared by all calls: use None.',
        lang: 'python',
        code: `def f(a, b=2, *args, key=None, **kwargs): ...

def add(x, items=None):      # right
    items = [] if items is None else items
    items.append(x)
    return items`,
        a: '*args collects extra values in a tuple. **kwargs collects named values in a dict.\nArguments after * must have a name.',
        tip: 'Never use a list or dict as a default value. It is created once and shared by all calls.',
      },
      {
        title: 'Scope, lambda and closures',
        trick: '"LEGB" = Local, Enclosing, Global, Built-in. "Look Everywhere, Go Back."',
        a: 'Python looks for names in this order: local, enclosing, global, built-in (LEGB).\nglobal changes a global name. nonlocal changes a name in the outer function.\nlambda is a small function with one expression: sorted(users, key=lambda u: u["age"]).',
      },
      {
        title: 'Parameters, unpacking and recursion',
        trick: '/ before = by position, * after = by name. Recursion = stairs: you need a last step.',
        table: 'Function | Gives\ndir(x) | Names inside an object\nvars(x) | Its attributes as a dict\nglobals(), locals() | Names in the module, and in the function',
        lang: 'python',
        code: `def f(a, /, b, *, c): ...      # a only by place, c only by name
f(1, 2, c=3)
args = [1, 2]; opts = {"c": 3}
f(*args, **opts)               # unpack
first, *rest = [1, 2, 3]       # 1 and [2, 3]`,
        a: 'eval() calculates one expression. exec() runs statements. Both are dangerous with text from users.\nRecursion needs a stop condition. The limit is about 1000 calls, then RecursionError.\nA closure remembers the variables of the outer function.',
      },
    ],
  },
  {
    topic: 'Comprehensions & functional tools',
    notes: [
      {
        title: 'Comprehensions, zip and enumerate',
        trick: 'Read it backwards: "give me x, for each x, if it is good". [ ] makes all now, ( ) makes one at a time.',
        lang: 'python',
        code: `squares = [n * n for n in range(5) if n % 2 == 0]   # [0, 4, 16]
lengths = {w: len(w) for w in ["hi", "yes"]}
for i, item in enumerate(items, start=1): ...
for a, b in zip(list1, list2): ...`,
        a: 'With ( ) you get a generator: it makes one value at a time and uses little memory.\nfor ... else: else runs when the loop ends without break.',
      },
      {
        title: 'map, filter and reduce',
        trick: 'map = change all, filter = keep some, reduce = make one. zip = a zipper: stops at the shorter side.',
        lang: 'python',
        code: `list(map(str.upper, words))
list(filter(None, values))               # removes falsy values
reduce(lambda a, b: a * b, [1, 2, 3], 1) # 6, from functools
sum(n * n for n in range(1_000_000))     # generator: no big list in memory`,
        a: 'A comprehension is often easier to read than map and filter.\nzip stops at the shortest list. zip(strict=True) gives an error when the lengths are different.',
      },
    ],
  },
  {
    topic: 'Errors & files',
    notes: [
      {
        title: 'Exceptions and files',
        trick: 'try = try it. except = plan B. else = all went well. finally = always. with = closes the door by itself.',
        lang: 'python',
        code: `try:
    with open("a.txt", encoding="utf-8") as f:
        text = f.read()
except FileNotFoundError as e:
    print(e)
else:
    print("no error")
finally:
    print("always")`,
        a: 'with closes the file, even after an error. It uses __enter__ and __exit__.\nCatch exact errors. Do not write except: alone.\nraise starts an error. Own error: class MyError(Exception).',
      },
      {
        title: 'raise, assert, pathlib and logging',
        trick: 'raise = raise the alarm. assert = only for developers.\nFiles: r = read, w = wipe and write, a = add.',
        lang: 'python',
        code: `try:
    data = json.loads(text)
except ValueError as e:
    raise ConfigError("bad file") from e      # keeps the first error

path = Path("data") / "a.txt"
path.write_text("hi", encoding="utf-8")
path.exists(), path.suffix, list(Path(".").glob("*.py"))

logging.basicConfig(level=logging.INFO)
logging.getLogger(__name__).exception("failed")   # with the traceback`,
        a: 'assert is for checks during development. python -O removes it, so do not use it for user input.\nFile modes: r read, w write new, a add, b binary. Loop over the file to read line by line.\nlogging has levels and can write to a file. print does not.\n@contextmanager makes your own "with" from a function with yield.',
      },
    ],
  },
  {
    topic: 'Modules & standard library',
    notes: [
      {
        title: 'Useful standard library',
        trick: 'Counter counts. defaultdict gives a default. deque has two doors. lru_cache remembers. re = regular expressions.',
        table: 'Module | Use\ncollections | Counter, defaultdict, deque\nitertools | Combinations, chain, groupby\nfunctools | lru_cache, wraps, partial\ndatetime | Dates and times\npathlib | File paths\njson | Read and write JSON\nre | Regular expressions\nos | Environment variables',
        a: 'if __name__ == "__main__": the code runs only when you start the file, not when you import it.',
      },
      {
        title: 'collections, itertools and functools',
        trick: 'deque = a double-ended queue. chain = joins lists. groupby needs sorted data first.',
        lang: 'python',
        code: `Counter("hello").most_common(1)          # [('l', 2)]
Point = namedtuple("Point", "x y")
q = deque([1, 2], maxlen=3); q.appendleft(0); q.popleft()
ChainMap(user_settings, defaults)        # looks in the first, then the second
list(chain([1], [2]))                    # [1, 2]
list(combinations("abc", 2))             # ab, ac, bc
list(islice(count(1), 3))                # [1, 2, 3]
add5 = partial(add, 5)

@lru_cache(maxsize=None)                 # remembers results
def fib(n): return n if n < 2 else fib(n - 1) + fib(n - 2)`,
        a: 'OrderedDict has move_to_end, which is useful for an LRU cache. Normal dicts also keep the order.\nA module is one file. A package is a folder with modules.',
      },
      {
        title: 'heapq, datetime, re, random and Enum',
        trick: 'strFtime = Format to text. strPtime = Parse from text. heapq: the smallest is always on top.',
        lang: 'python',
        code: `heapq.heappush(h, (1, "task")); heapq.heappop(h)     # smallest first
heapq.nlargest(3, nums)
datetime.now(timezone.utc); d + timedelta(days=7)
d.strftime("%d/%m/%Y"); datetime.strptime("05/01/2027", "%d/%m/%Y")
re.search(r"\\d+", "a12").group()                     # '12'
re.findall(r"\\w+", text); re.sub(r"\\s+", " ", text)
random.seed(1); random.choice(items); random.randint(1, 6)
json.dumps({"a": 1}); json.loads('{"a": 1}')
math.ceil(1.2), math.floor(1.8), math.gcd(4, 6), math.prod([2, 3])

class Color(Enum):
    RED = 1`,
        a: 'strftime makes text from a date. strptime reads a date from text.\nseed gives the same random numbers again, good for tests. For passwords use the secrets module.\nos is for the system and environment. sys is for Python itself: sys.argv, sys.path, sys.exit().',
      },
    ],
  },
  {
    topic: 'OOP',
    notes: [
      {
        title: 'Classes',
        trick: 'self = me. super = my parent. One underscore = "please do not". Two = "I changed the name".',
        lang: 'python',
        code: `class Animal:
    kind = "animal"                # shared by all
    def __init__(self, name):
        self.name = name           # one for each object
    def speak(self):
        return "..."

class Dog(Animal):
    def speak(self):
        return f"{self.name}: woof"`,
        a: 'self is the object. super() calls the parent.\nMRO is the order in which Python looks in the parent classes.\n_name means "please do not use". __name is changed by Python to avoid conflicts. Nothing is really private.',
      },
      {
        title: 'Method types and special methods',
        trick: 'classmethod gets the class (cls), another way to create. staticmethod gets nothing. property = a method that looks like a field.\n__str__ = for strangers, __repr__ = for repair people.',
        table: 'Method | First argument | Use\nInstance | self | Works with the object\n@classmethod | cls | Another way to create objects\n@staticmethod | None | A helper function\n@property | self | A method that looks like a field',
        a: '__str__ is for people, __repr__ for developers. __eq__, __len__ and __add__ make operators work.\n@dataclass writes __init__, __repr__ and __eq__ for you.\nAn abstract class (ABC) says which methods a child must have.',
      },
      {
        title: 'Special methods in code',
        trick: 'A list on the class is one fridge for all flats. Put it in __init__, and each flat has its own.',
        lang: 'python',
        code: `class Money:
    def __init__(self, n): self.n = n
    def __repr__(self): return f"Money({self.n})"
    def __eq__(self, o): return isinstance(o, Money) and self.n == o.n
    def __hash__(self): return hash(self.n)
    def __add__(self, o): return Money(self.n + o.n)     # operator overloading
    def __len__(self): return self.n
    def __call__(self, x): return self.n * x             # m(2)

@dataclass(frozen=True)
class User:
    name: str
    tags: list[str] = field(default_factory=list)`,
        a: 'A list as class attribute is shared by all objects. Put it in __init__.\ngetattr(obj, "name", "default"), setattr and hasattr work with names in a string.\n@property with a setter checks values: obj.age = -1 can give an error.',
      },
      {
        title: 'Advanced OOP',
        trick: 'MRO = the order of asking parents. ABC = a contract: write all methods first. __slots__ = fixed seats.',
        table: 'Topic | Short answer\nMRO | Order of looking in parents: Class.__mro__; super() follows it\nABC | Cannot create an object until all @abstractmethod are written\n__slots__ | Fixed attributes, less memory, no new ones\n__getattr__ | Called only when the attribute is missing\n__getattribute__ | Called for every attribute; be careful\nDescriptor | An object with __get__ and __set__; property works this way\nMetaclass | The class of a class; type is the default',
        a: 'Prefer composition when "is a" does not sound right.',
      },
    ],
  },
  {
    topic: 'Decorators, generators & iterators',
    notes: [
      {
        title: 'Decorators',
        trick: 'A decorator is a phone case: same phone, something extra around it. wraps keeps the name visible.',
        lang: 'python',
        code: `import functools, time

def timed(fn):
    @functools.wraps(fn)
    def wrapper(*args, **kwargs):
        start = time.perf_counter()
        result = fn(*args, **kwargs)
        print(fn.__name__, time.perf_counter() - start)
        return result
    return wrapper

@timed
def work(): ...`,
        a: 'A decorator adds behaviour around a function. @timed means work = timed(work).\nUse wraps to keep the name. Uses: logging, caching, login checks.',
      },
      {
        title: 'Iterators and generators',
        trick: 'yield = a vending machine: one at a time, then it waits. return = the shop closes.',
        a: 'yield gives a value and stops until the next one is asked for.\nA generator is good for large files and endless data. You can use it only once.\nAn iterator has __iter__ and __next__. StopIteration ends it.',
      },
      {
        title: 'Decorator with arguments and generator pipeline',
        trick: 'Three floors: arguments, function, wrapper. A pipeline = one worker passes to the next, no big pile between.',
        lang: 'python',
        code: `def repeat(times):
    def decorator(fn):
        @functools.wraps(fn)
        def wrapper(*args, **kwargs):
            for _ in range(times):
                result = fn(*args, **kwargs)
            return result
        return wrapper
    return decorator

def read(path):
    with open(path) as f:
        yield from f
lines = (l.strip() for l in read("log.txt"))
errors = (l for l in lines if "ERROR" in l)     # nothing runs until you loop

it = iter([1, 2]); next(it); next(it); next(it, None)   # None at the end`,
        a: 'Iterable: you can loop over it (list). Iterator: it gives the next value and remembers the place.\nreturn ends a function. yield gives a value and goes on later.',
      },
    ],
  },
  {
    topic: 'Concurrency & async',
    notes: [
      {
        title: 'Threads, processes or asyncio?',
        trick: 'Threads = wait. Processes = work. asyncio = one waiter with many tables.\nGIL = one microphone, only one may speak.',
        table: 'Tool | Good for\nthreading | Waiting for network or files\nmultiprocessing | Heavy CPU work\nasyncio | Very many waiting tasks in one thread',
        a: 'The GIL lets only one thread run Python code at a time, so threads do not speed up CPU work.\nSince 3.14 there is also an official build without the GIL, but it is not the default.\nawait asyncio.gather(a(), b()) runs both together.',
        tip: 'CPU work means processes. Waiting means asyncio or threads.',
      },
      {
        title: 'Limits and timeouts in asyncio',
        trick: 'Semaphore = a car park with 10 places. await = "serve others while I wait". time.sleep = the waiter falls asleep.',
        lang: 'python',
        code: `sem = asyncio.Semaphore(5)                 # at most 5 together

async def load(i):
    async with sem:
        await asyncio.sleep(0.1)
        return i

async def main():
    async with asyncio.timeout(10):
        return await asyncio.gather(*(load(i) for i in range(20)))

asyncio.run(main())`,
        a: 'await gives other tasks time to run. A blocking call such as time.sleep() stops all of them; use asyncio.to_thread.',
      },
    ],
  },
  {
    topic: 'Typing & memory',
    notes: [
      {
        title: 'Type hints and memory',
        trick: 'Type hints = road signs: they help, but nobody stops you at run time. Count is 0? The object goes away.',
        a: 'def find(id: int) -> User | None: type hints help the editor and mypy. Python does not check them at run time.\nMemory: reference counting removes an object when nothing uses it. The garbage collector handles cycles.\n__slots__ saves memory when you have very many objects.',
      },
      {
        title: 'typing in code',
        trick: 'Protocol = "if it walks like a duck". Literal = only these words. TypedDict = a dict with known keys.',
        lang: 'python',
        code: `def find(id: int) -> "User | None": ...      # the same as Optional[User]
def size(x: int | str) -> int: ...           # the same as Union[int, str]

class Movie(TypedDict):                      # a dict with known keys
    title: str
    year: int

class Closable(Protocol):                    # any class with close() fits
    def close(self) -> None: ...`,
        a: 'Protocol checks the shape, not the parent class.',
      },
    ],
  },
  {
    topic: 'Unit testing',
    notes: [
      {
        title: 'pytest',
        trick: 'fixture = prepare the table. parametrize = same dish, many guests. Patch where it is used, not where it is born.',
        lang: 'python',
        code: `import pytest

@pytest.fixture
def user():
    return {"name": "Anu"}

@pytest.mark.parametrize("a, b, total", [(1, 2, 3), (0, 0, 0)])
def test_add(a, b, total):
    assert a + b == total

def test_error():
    with pytest.raises(ZeroDivisionError):
        1 / 0`,
        a: 'A fixture prepares data. parametrize runs one test with many values.\nPatch a name where it is used, not where it is defined.',
      },
      {
        title: 'unittest, mock and coverage',
        trick: 'MagicMock = says yes to everything. monkeypatch = a change for one test only. conftest = shared kitchen.',
        table: 'Topic | Short answer\nunittest or pytest | Built in with classes, or simpler with plain assert\nMagicMock | A fake object that accepts every call\nmonkeypatch | pytest tool to change a value or variable for one test\nconftest.py | Fixtures shared by all tests in the folder\nFixture scope | function (default), class, module, session\nCoverage | pytest --cov=app shows lines that did not run\nTDD | Red, green, refactor\nUnit or integration | One function alone, or several parts together',
        lang: 'python',
        code: `class TestAdd(unittest.TestCase):
    def setUp(self): self.a = 1
    def test_add(self): self.assertEqual(self.a + 1, 2)

@patch("app.service.requests.get")           # where it is used
def test_load(get):
    get.return_value.json.return_value = [{"id": 1}]
    assert load_posts() == [{"id": 1}]
    get.assert_called_once()`,
        a: 'Tell a real example when they ask about your own tests.',
      },
    ],
  },
  {
    topic: 'Coding: strings',
    notes: [
      {
        title: 'Ideas for string tasks',
        trick: 'Three tools solve most: [::-1] to reverse, Counter to count, join to build.',
        lang: 'python',
        code: `"hello"[::-1]                                    # reverse
s == s[::-1]                                     # palindrome
sorted(a) == sorted(b)                           # anagram
sum(c in "aeiou" for c in s.lower())             # vowels
" ".join(s.split()[::-1])                        # reverse the words
max(s.split(), key=len)                          # longest word
Counter(s.lower().split())                       # word frequency
os.path.commonprefix(["flower", "flow"])         # 'flow'

groups = defaultdict(list)                       # group anagrams
for w in words: groups["".join(sorted(w))].append(w)`,
        a: 'Know the version with a loop too. The interviewer often says "without built-in functions".',
      },
    ],
  },
  {
    topic: 'Coding: arrays & lists',
    notes: [
      {
        title: 'Ideas for list tasks',
        trick: 'Sorted lists: two pointers. Matrix: zip(*matrix) turns rows into columns.',
        lang: 'python',
        code: `[x for x, n in Counter(nums).items() if n > 1]   # duplicates
nums[-k:] + nums[:-k]                            # rotate right by k (k %= len first)
[list(r) for r in zip(*matrix)]                  # transpose
n * (n + 1) // 2 - sum(nums)                     # missing number

def flatten(x):
    return [z for y in x for z in (flatten(y) if isinstance(y, list) else [y])]

best = cur = nums[0]                             # maximum subarray
for n in nums[1:]:
    cur = max(n, cur + n)
    best = max(best, cur)

def merge(intervals):
    out = []
    for s, e in sorted(intervals):
        if out and s <= out[-1][1]: out[-1][1] = max(out[-1][1], e)
        else: out.append([s, e])
    return out`,
        a: 'Merge two sorted lists: two pointers, take the smaller one.\nSpiral: take the first row, then turn the rest: matrix = list(zip(*matrix))[::-1].',
      },
    ],
  },
  {
    topic: 'Coding: math & algorithms',
    notes: [
      {
        title: 'Ideas for Python coding questions',
        trick: 'Need it fast? Use a dict or set. Order without doubles: dict.fromkeys. Kadane = drop the past when it pulls you down.',
        table: 'Problem | Idea\nPalindrome | s == s[::-1]\nCount characters, anagram | Counter\nRemove duplicates, keep order | list(dict.fromkeys(items))\nTwo Sum | dict of seen numbers\nSecond largest | sorted(set(nums))[-2]\nMove zeros, sorted pairs | Two pointers\nMaximum subarray | Kadane: best sum ending here\nPrime | Check up to the square root\nFibonacci | a, b = b, a + b\nSorted search | Binary search, bisect',
        a: 'Say the time cost: a loop inside a loop is O(n²), a dict makes it O(n).',
      },
      {
        title: 'Ideas for math and algorithms',
        trick: 'Prime: test only up to the square root. GCD: divide until the rest is 0. Binary search: throw half away.',
        lang: 'python',
        code: `for i in range(1, 16):
    print("Fizz" * (i % 3 == 0) + "Buzz" * (i % 5 == 0) or i)

def is_prime(n):
    return n > 1 and all(n % i for i in range(2, int(n ** 0.5) + 1))

def factorial(n): return 1 if n < 2 else n * factorial(n - 1)

def valid(s):                                    # parentheses
    pairs, stack = {")": "(", "]": "[", "}": "{"}, []
    for c in s:
        if c in pairs:
            if not stack or stack.pop() != pairs[c]: return False
        else: stack.append(c)
    return not stack`,
        a: 'Bubble sort: compare neighbours and swap, O(n²).\nLRU cache: OrderedDict with move_to_end on use and popitem(last=False) when full.',
      },
    ],
  },
]
