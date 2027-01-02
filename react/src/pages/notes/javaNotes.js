// Short notes for Java. Shown by pages/ShortNotes.jsx; the format is explained in components/Note.jsx.
// The sub-topics are the same as on the interview page (checked by scripts/topics/notes_check.mjs).
export const sections = [
  {
    topic: 'Getting started with Java',
    notes: [
      {
        title: 'JDK, JRE and JVM',
        trick: 'Dolls inside dolls: JDK holds JRE, and JRE holds JVM.\nD = Develop, R = Run, V = the Virtual machine that does the work.',
        table: 'Name | What it is\nJVM | Runs the bytecode\nJRE | JVM and the libraries: to run programs\nJDK | JRE and tools such as javac: to write programs',
        a: 'javac changes .java to .class (bytecode). Any JVM can run it: "write once, run anywhere".\nJava is object-oriented, has fixed types, cleans memory itself and supports threads.',
      },
      {
        title: 'public static void main',
        trick: 'public = the JVM can come in. static = no object needed. void = gives nothing back. main = the front door.',
        table: 'Word | Why\npublic | The JVM can call it from outside\nstatic | No object is needed\nvoid | It returns nothing\nString[] args | Values from the command line',
        a: 'A package is a folder for classes. import lets you use a class from another package.',
      },
      {
        title: 'Java for JavaScript and Python developers',
        trick: 'Java asks for your passport (type) at the start. JavaScript and Python let you in and check later.',
        table: 'Point | Java | JavaScript or Python\nTypes | Fixed, checked before running | Can change\nCode | Always inside a class | Can be anywhere\nRun | Compile, then run | Run directly\nBlocks | { } and ; | { } or spaces\nThreads | Real threads | One event loop, or the GIL',
        a: 'A file has one public class with the same name as the file.',
      },
    ],
  },
  {
    topic: 'Variables, types & operators',
    notes: [
      {
        title: 'Primitive types and wrappers',
        trick: 'Sizes double: byte 1, short 2, int 4, long 8. Small letter = simple value, capital letter = object in a box.',
        table: 'Primitive | Size | Wrapper\nbyte | 1 byte | Byte\nshort | 2 bytes | Short\nint | 4 bytes | Integer\nlong | 8 bytes | Long\nfloat | 4 bytes | Float\ndouble | 8 bytes | Double\nchar | 2 bytes | Character\nboolean | true or false | Boolean',
        a: 'Autoboxing changes int to Integer. Unboxing goes back, and null gives a NullPointerException.\nCollections need wrappers: List<Integer>, not List<int>.\nSmall to big type is automatic. Big to small needs a cast: (int) 9.7 gives 9.',
      },
      {
        title: '== or equals()?',
        trick: '== asks "same house?". equals asks "same furniture?". For text always use equals.',
        lang: 'java',
        code: `String a = new String("hi");
String b = new String("hi");
a == b       // false
a.equals(b)  // true`,
        a: '== compares values for primitives and references for objects. equals() compares the content.',
        tip: 'Always use equals() for String and Integer.',
      },
      {
        title: 'Variables and arrays',
        trick: 'Local = you must fill it. Fields = Java fills them (0, false, null). Array: length without ( ). String: length() with ( ).',
        table: 'Variable | Where | Default value?\nLocal | In a method | No, you must set it\nInstance | One for each object | Yes\nStatic | One for the whole class | Yes',
        a: 'var lets Java find the type of a local variable. The type is still fixed.\nAn array has a fixed length: new int[3]. Use arr.length, str.length() and list.size().\nJava is always pass by value. For objects, the value is a copy of the reference.',
      },
    ],
  },
  {
    topic: 'Control flow, methods & arrays',
    notes: [
      {
        title: 'if, switch, loops and methods',
        trick: 'Old switch falls down the stairs without break. The arrow -> lands on the right floor.\nJava always passes a copy; for an object it is a copy of its address.',
        lang: 'java',
        code: `String size = switch (n) { case 1, 2 -> "small"; default -> "big"; };
for (int i = 0; i < 3; i++) { }
for (String name : names) { }         // for-each
while (n > 0) { n--; }
String kind = age >= 18 ? "adult" : "child";

static int add(int a, int b) { return a + b; }   // return type, name, parameters

int[] nums = {3, 1, 2};
Arrays.sort(nums);                    // helper methods are in Arrays
System.out.println(Arrays.toString(nums));`,
        a: 'An old switch with : needs break. The new -> form does not.\ndo-while runs at least once. A wrong index gives ArrayIndexOutOfBoundsException.\nA method can change an object that it gets, but it cannot replace the variable of the caller.',
      },
    ],
  },
  {
    topic: 'Strings',
    notes: [
      {
        title: 'String, StringBuilder and StringBuffer',
        trick: 'String = stone, cannot change. Builder = a fast worker alone. Buffer = Both threads safe, but slower.',
        table: 'Class | Can change? | Thread-safe?\nString | No | Yes\nStringBuilder | Yes | No, but fast\nStringBuffer | Yes | Yes, slower',
        a: 'String is immutable: safe to share, good as a map key, and it can be kept in the String pool.\nThe pool keeps one copy of the same text. new String() makes a new object.',
        tip: 'Joining text in a loop? Use StringBuilder.',
      },
      {
        title: 'String methods',
        trick: 'substring(0, 2): start is in, end is out. Empty = no letters. Blank = only spaces counts too.',
        table: 'Method | Example\nlength, charAt | "Java".charAt(0) is \'J\'\nsubstring | "Java".substring(0, 2) is "Ja"\ncontains, indexOf | Find text\nreplace | Change text\nsplit, String.join | To an array and back\ntrim, strip | Remove spaces at the ends\nisEmpty, isBlank | Is there any text?\nequalsIgnoreCase | Compare without upper and lower case\nString.format | String.format("%s is %d", name, age)',
      },
    ],
  },
  {
    topic: 'OOP: classes & objects',
    notes: [
      {
        title: 'Four pillars of OOP',
        trick: '"A PIE" = Abstraction, Polymorphism, Inheritance, Encapsulation.',
        table: 'Pillar | Meaning | In Java\nEncapsulation | Hide the data | private fields, getters\nInheritance | Reuse a parent class | extends\nPolymorphism | Same call, different behaviour | overriding, overloading\nAbstraction | Show only what is needed | interface, abstract class',
        a: 'A class is the plan. An object is the real thing made from it.',
      },
      {
        title: 'Access modifiers',
        trick: 'From open to closed: public = the world, protected = family, none = neighbours (package), private = only me.',
        table: 'Modifier | Class | Package | Child class | Everywhere\npublic | Yes | Yes | Yes | Yes\nprotected | Yes | Yes | Yes | No\n(none) | Yes | Yes | No | No\nprivate | Yes | No | No | No',
        a: 'A child class in the same package can also use members without a modifier.',
      },
      {
        title: 'static, final, this and super',
        trick: 'static = one for the whole class, like the school bell. final = the last word, no change.\nthis = me, super = my parent.',
        table: 'Word | Meaning\nstatic | Belongs to the class\nfinal variable | Cannot be assigned again\nfinal method | Cannot be overridden\nfinal class | Cannot be extended\nthis | The current object\nsuper | The parent class',
        a: 'final is a keyword, finally is a block that always runs, finalize() is an old method you should not use.',
      },
      {
        title: 'equals() and hashCode()',
        trick: 'Twins must live at the same address: equal objects need the same hashCode.',
        lang: 'java',
        code: `record User(String name, int age) {}   // equals, hashCode and toString are ready`,
        a: 'If two objects are equal, they must have the same hashCode.\nIf you change only equals(), HashMap and HashSet cannot find your object.\nImmutable class: final class, private final fields, no setters, copy lists that come in or go out.',
      },
      {
        title: 'Constructors and encapsulation',
        trick: 'A constructor is the birth of an object: same name as the class, no return type. Encapsulation = a cash machine, not an open safe.',
        lang: 'java',
        code: `class Account {
  private double balance;                      // hidden
  Account() { this(0); }                       // no-argument constructor
  Account(double start) { balance = start; }   // constructor with a value
  double getBalance() { return balance; }
  void deposit(double x) {
    if (x <= 0) throw new IllegalArgumentException();
    balance += x;
  }
}`,
        a: 'A constructor has the name of the class and no return type. Java adds an empty one only if you write none.\nGetters and setters let you check the values.',
      },
    ],
  },
  {
    topic: 'OOP: inheritance, polymorphism & interfaces',
    notes: [
      {
        title: 'Overloading or overriding?',
        trick: 'overLoading = a Long list of versions with different parameters. overRiding = the child Rewrites the parent.',
        table: 'Point | Overloading | Overriding\nWhere | Same class | Child class\nParameters | Different | Same\nDecided | At compile time | At run time',
        a: 'Static, private and final methods cannot be overridden.\nUse @Override, so the compiler finds mistakes.',
      },
      {
        title: 'Abstract class or interface?',
        trick: 'Abstract class = "is a" family, one parent. Interface = "can do" certificates, as many as you like.',
        table: 'Point | Abstract class | Interface\nHow many | Extend one | Implement many\nFields | Any | Only constants\nConstructor | Yes | No\nUse it for | Shared code of similar classes | A contract: what it can do',
        a: 'Interfaces can have default and static methods.\nJava allows only one parent class, to avoid the diamond problem.\nComposition (has-a) is often better than inheritance (is-a), because it is more flexible.',
      },
      {
        title: 'Inheritance and polymorphism in code',
        trick: 'The reference type says what you may call, the real object says what happens. Static methods do not follow this.',
        lang: 'java',
        code: `interface Flyer { default String fly() { return "flying"; } static Flyer none() { return null; } }
class Animal { String speak() { return "..."; } }
class Dog extends Animal { @Override String speak() { return "Woof"; } }

Animal a = new Dog();
a.speak();   // "Woof": the real object decides, at run time`,
        a: 'A static method with the same name only hides the parent method. A private method is not seen by the child.\nIf two interfaces have the same default method, your class must override it.\nComposition: class Car { private Engine engine; }.',
      },
    ],
  },
  {
    topic: 'Exception handling',
    notes: [
      {
        title: 'Exceptions',
        trick: 'Checked = the compiler checks that you wear a seat belt. Unchecked = your own mistake. Error = the car burns, do not repair it.',
        table: 'Kind | Example | Must you handle it?\nChecked | IOException, SQLException | Yes\nUnchecked | NullPointerException, IllegalArgumentException | No\nError | OutOfMemoryError | No, do not catch it',
        lang: 'java',
        code: `try (var reader = new BufferedReader(new FileReader("a.txt"))) {
  return reader.readLine();          // closed automatically
} catch (IOException e) {
  throw new RuntimeException("Cannot read", e);
}`,
        a: 'throw creates the problem. throws in the method line warns about it.\nOwn exception: extend RuntimeException or Exception.',
      },
      {
        title: 'finally, multi-catch and null',
        trick: 'finally = finally always clean up. Small net first, big net last: exact catch before general catch.',
        lang: 'java',
        code: `try {
  risky();
} catch (IOException | SQLException e) {   // two kinds in one catch
  log(e);
} finally {
  cleanUp();                               // always runs
}
class NotFoundException extends RuntimeException {
  NotFoundException(String text) { super(text); }
}`,
        a: 'NullPointerException: you call a method on null. Avoid it with checks, Optional, Objects.requireNonNull, or "text".equals(x).\nCatch the exact exception first and the general one later. Never leave a catch empty.',
      },
    ],
  },
  {
    topic: 'Collections',
    notes: [
      {
        title: 'List, Set, Map and Queue',
        trick: 'List = a queue list with doubles. Set = no doubles. Map = key and value. Queue = first come, first served.',
        table: 'Type | Duplicates | Order | Common class\nList | Yes | By index | ArrayList\nSet | No | Depends | HashSet\nMap | Unique keys | Depends | HashMap\nQueue | Yes | First in, first out | ArrayDeque',
        a: 'Use ArrayDeque for a stack too, not the old Stack class.\nMap is not a child of Collection.',
      },
      {
        title: 'ArrayList or LinkedList?',
        trick: 'ArrayList = numbered seats, jump to any. LinkedList = people holding hands, walk from one to the next.',
        table: 'Work | ArrayList | LinkedList\nGet by index | O(1), fast | O(n), slow\nAdd at the end | Fast | Fast\nAdd at the start | O(n) | O(1)\nMemory | Less | More',
        tip: 'In real projects ArrayList is almost always the better choice.',
      },
      {
        title: 'HashMap and the other maps',
        trick: 'Hash = no order. Linked = order of adding. Tree = sorted. Concurrent = safe for threads.',
        table: 'Map | Order | Threads\nHashMap | None | Not safe\nLinkedHashMap | Order of adding | Not safe\nTreeMap | Sorted keys | Not safe\nConcurrentHashMap | None | Safe, fast\nHashtable | None | Safe, old; avoid it',
        a: 'HashMap: hashCode() finds the bucket, equals() finds the key inside it.\nWhen a bucket gets many items (8 or more), it can become a tree. The map grows when it is 75% full.',
      },
      {
        title: 'Comparable or Comparator?',
        trick: 'ComparaBLE = I am able to compare myself. ComparaTOR = a judge from outside.\ncompareTo has one friend, compare(a, b) has two.',
        table: 'Point | Comparable | Comparator\nMethod | compareTo | compare\nWhere | In the class | Outside\nHow many orders | One | Many',
        lang: 'java',
        code: `list.sort(Comparator.comparing(User::name).thenComparing(User::age));`,
        a: 'Changing a list inside for-each gives ConcurrentModificationException. Use removeIf().',
      },
      {
        title: 'ArrayList, stack and queue in code',
        trick: 'Array = an egg box, fixed size. ArrayList = a bag, grows. push and pop = stack, offer and poll = queue.',
        table: 'Array | ArrayList\nFixed size | Grows\nPrimitives and objects | Only objects\narr[0] | list.get(0)',
        lang: 'java',
        code: `List<String> list = new ArrayList<>(List.of("a", "b"));
list.add("c"); list.get(0); list.set(0, "x"); list.remove("b");
list.removeIf(s -> s.isEmpty());      // safe way to remove

Deque<Integer> stack = new ArrayDeque<>();
stack.push(1); stack.pop();
Queue<Integer> queue = new ArrayDeque<>();
queue.offer(1); queue.poll();`,
        a: 'List.of() makes a list that cannot change.',
      },
    ],
  },
  {
    topic: 'Generics & enums',
    notes: [
      {
        title: 'Generics',
        trick: '"PECS" = Producer Extends, Consumer Super. Read from extends, write to super.',
        a: 'Generics give type safety without casts: List<String>.\n? extends T: you can read T (producer). ? super T: you can add T (consumer).\nAn enum is a fixed list of values. It can have fields and methods, and you can use == with it.',
        tip: 'Remember PECS: producer extends, consumer super.',
      },
      {
        title: 'Generic method and enum in code',
        trick: 'Generics are for the compiler only. At run time the label is rubbed off (erasure).',
        lang: 'java',
        code: `static <T extends Comparable<T>> T max(List<T> list) { return Collections.max(list); }

enum Level {
  LOW(1), HIGH(3);
  final int points;
  Level(int points) { this.points = points; }
}
Level.valueOf("LOW").points;   // 1`,
        a: 'Type erasure: the generic type is removed after compiling, so List<String> is only List at run time.',
      },
    ],
  },
  {
    topic: 'Java 8+: lambdas, streams & modern features',
    notes: [
      {
        title: 'Lambdas and functional interfaces',
        trick: 'Predicate = Proves yes or no. Function = From one to another. Consumer = eats, gives nothing. Supplier = supplies, takes nothing.',
        table: 'Interface | Takes | Returns\nPredicate<T> | T | boolean\nFunction<T, R> | T | R\nConsumer<T> | T | nothing\nSupplier<T> | nothing | T',
        a: 'A functional interface has one abstract method. A lambda is a short way to write it.\nString::length is a method reference.',
      },
      {
        title: 'Streams',
        trick: 'A stream is a factory line: nothing moves until someone at the end asks (toList, count). One use only.',
        lang: 'java',
        code: `Map<String, List<String>> names = users.stream()
    .filter(u -> u.age() > 18)
    .collect(Collectors.groupingBy(User::city,
             Collectors.mapping(User::name, Collectors.toList())));`,
        a: 'Steps like filter and map are lazy. They run only when a final step such as toList() or count() comes.\nmap changes one item into one. flatMap turns many lists into one stream.\nA stream can be used only once and does not change the source.',
      },
      {
        title: 'Optional, records and sealed classes',
        trick: 'Optional = a gift box that may be empty. record = a printed form, cannot change. sealed = a guest list.',
        table: 'Feature | Use\nOptional | A result that can be empty: orElse, map, ifPresent\nrecord | A short immutable data class\nsealed | Only listed classes can extend it\nPattern matching | if (o instanceof String s)\nswitch expression | switch that returns a value',
        a: 'Use Optional for return values, not for fields or parameters.',
      },
      {
        title: 'Java 8 features and grouping',
        trick: 'Java 8 = "LSOD": Lambdas, Streams, Optional, Default methods. groupingBy = sort the laundry into baskets.',
        lang: 'java',
        code: `Map<String, Long> perCity = users.stream()
    .collect(Collectors.groupingBy(User::city, Collectors.counting()));

List<String> words = lines.stream()
    .flatMap(l -> Arrays.stream(l.split(" "))).toList();

String text = switch (shape) {              // sealed types and patterns
  case Circle c -> "circle " + c.r();
  case Square s -> "square " + s.size();
};`,
        a: 'Java 8 added: lambdas, streams, Optional, default methods, the java.time dates and CompletableFuture.',
      },
    ],
  },
  {
    topic: 'Memory & JVM',
    notes: [
      {
        title: 'Stack or heap?',
        trick: 'Stack = my own pile of plates, one for each thread. Heap = the shared store room for objects.',
        table: 'Point | Stack | Heap\nKeeps | Method calls, local variables | Objects\nOwner | One for each thread | Shared\nFull | StackOverflowError | OutOfMemoryError',
        a: 'The garbage collector removes objects that nothing uses.\nMemory leaks are still possible: static lists that grow, listeners, unclosed resources.\nThe JIT compiler turns code that runs often into fast machine code.',
      },
      {
        title: 'Garbage collection and class loader',
        trick: 'The collector is a cleaner: what no rope (root) holds goes to the bin. Young things are checked often, old things rarely.',
        a: 'The collector starts from "roots" (stack, static fields) and removes what cannot be reached.\nYoung objects are cleaned often, old objects rarely. G1 is the default collector.\nSystem.gc() is only a request.\nThe class loader loads a class when it is first used: bootstrap, platform, application.\nFirst the JVM reads the bytecode step by step. The JIT compiler then makes hot code fast.',
      },
    ],
  },
  {
    topic: 'Multithreading',
    notes: [
      {
        title: 'Threads',
        trick: 'Runnable = runs, no answer. Callable = calls back with an answer. start() = a new worker. run() = you do it yourself.',
        table: 'Tool | Use\nRunnable | Work without a result\nCallable | Work with a result, can throw\nExecutorService | A pool of threads\nFuture | The result later\nCompletableFuture | Join async steps together\nVirtual threads (Java 21) | Very many waiting tasks',
        a: 'Call start(), not run(). run() works in the same thread.',
      },
      {
        title: 'synchronized, volatile and deadlock',
        trick: 'synchronized = a toilet with a lock, one at a time. volatile = a glass wall, everyone sees, nobody waits.\nDeadlock = two people in a door: "you first".',
        table: 'Tool | Gives\nsynchronized | One thread at a time, and everyone sees the new value\nvolatile | Everyone sees the new value, but count++ is not safe\nAtomicInteger | Safe counting without a lock',
        lang: 'java',
        code: `enum Config { INSTANCE; }   // simplest thread-safe Singleton`,
        a: 'Deadlock: two threads wait for each other\'s lock. Take the locks always in the same order.',
      },
      {
        title: 'ExecutorService and CompletableFuture in code',
        trick: 'Executor = a taxi office: you give the trip, it finds a free driver. Close the office at the end (shutdown).',
        lang: 'java',
        code: `try (var pool = Executors.newFixedThreadPool(4)) {     // closes itself since Java 19
  Future<Integer> f = pool.submit(() -> 1 + 1);        // Callable
  System.out.println(f.get());                         // waits: 2
}
CompletableFuture.supplyAsync(() -> loadUser())
    .thenApply(User::name)
    .exceptionally(e -> "unknown")
    .thenAccept(System.out::println);`,
        a: 'A race condition: two threads change the same data and one change is lost.\nsynchronized uses the lock of the object. ReentrantLock can also give up after a time.\nLazy Singleton: double-checked locking with a volatile field, or a holder class.',
      },
    ],
  },
  {
    topic: 'Coding problems',
    notes: [
      {
        title: 'Ideas for Java coding questions',
        trick: 'Count: HashMap. Order too: LinkedHashMap. Brackets: stack. Both ends: two pointers.',
        table: 'Problem | Idea\nReverse, palindrome | Two pointers, or StringBuilder\nCount characters | HashMap with merge(c, 1, Integer::sum)\nFirst non-repeating | LinkedHashMap\nTwo Sum | HashMap of seen values\nAnagram | Sort both, or count the letters\nBrackets | ArrayDeque as a stack\nRemove duplicates | LinkedHashSet, or distinct()\nSecond largest | One loop with two variables\nPrime | Check up to the square root',
      },
      {
        title: 'Java code to remember',
        trick: 'Seen it before? Map. Need both ends? Two pointers. Fibonacci = remember only the last two.',
        lang: 'java',
        code: `Map<Character, Integer> count = new LinkedHashMap<>();
for (char c : text.toCharArray()) count.merge(c, 1, Integer::sum);

// two sum
Map<Integer, Integer> seen = new HashMap<>();
for (int i = 0; i < nums.length; i++) {
  Integer j = seen.get(target - nums[i]);
  if (j != null) return new int[]{j, i};
  seen.put(nums[i], i);
}

// highest-paid employee in each department
staff.stream().collect(Collectors.groupingBy(Employee::dept,
    Collectors.maxBy(Comparator.comparingDouble(Employee::salary))));`,
        a: 'Fibonacci: keep the last two numbers in two variables.',
      },
    ],
  },
]
