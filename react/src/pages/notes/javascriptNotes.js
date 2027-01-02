// Short notes for JavaScript. Shown by pages/ShortNotes.jsx; the format is explained in components/Note.jsx.
// The sub-topics are the same as on the interview page (checked by scripts/topics/notes_check.mjs).
export const sections = [
  {
    topic: 'Variables & types',
    notes: [
      {
        title: 'var, let and const',
        trick: 'const = constant variable, use it first. let = let it change. var = very old.',
        table: 'Point | var | let | const\nScope | Function | Block | Block\nAssign again | Yes | Yes | No\nBefore the line | undefined | Error (TDZ) | Error (TDZ)',
        a: 'Use const first, and let when the value must change.\nA const object can still change inside. Only the variable cannot point to something else.\nTDZ (temporal dead zone) is the time before the let or const line runs.',
      },
      {
        title: 'Data types',
        trick: '"Seven simple, one big": string, number, boolean, null, undefined, bigint and symbol are simple. All the rest is object.',
        a: 'Primitives: string, number, boolean, null, undefined, bigint, symbol. All others are objects.\nPrimitives are copied by value. Objects are copied by reference.\ntypeof null is "object" (an old bug). typeof a function is "function".\nUse Array.isArray() for arrays and Number.isNaN() for NaN.',
        tip: 'undefined means no value was given. null means "empty" on purpose.',
      },
      {
        title: 'JSON, references and instanceof',
        trick: 'Two houses can look the same but have two addresses: {} === {} is false.\nstringify = to string. parse = back to an object.',
        a: 'JavaScript runs in browsers and in Node.js. It has dynamic types: a variable can hold any type.\n{} === {} is false, because these are two different objects in memory.\nJSON.stringify makes text from an object. JSON.parse makes an object from text.\nJSON.stringify drops undefined and functions, and changes dates to text.\ninstanceof checks the prototype chain: [] instanceof Array is true. It does not work for primitives.',
      },
    ],
  },
  {
    topic: 'Operators & control flow',
    notes: [
      {
        title: 'The ||, &&, ?? and ?. operators',
        trick: '|| = backup for anything falsy. ?? = backup only for nothing (null, undefined). && = go on only if yes. ?. = ask politely, no crash.',
        table: 'Operator | Gives\na || b | b when a is falsy\na && b | b when a is truthy\na ?? b | b only when a is null or undefined\na?.b | undefined when a is null or undefined, no error',
        tip: 'For a count of 0, use ??. With || the 0 is replaced.',
      },
      {
        title: 'if, switch and loops',
        trick: 'switch without break = a slide: you fall into the next case. do while = do first, ask later.',
        table: 'Tool | Note\ncondition ? a : b | Short if that gives a value (ternary)\nswitch | Compares with ===; without break the next case runs too\nfor | You know how many times\nwhile | Checks before each round\ndo while | Runs at least once\nbreak | Leaves the loop\ncontinue | Goes to the next round\nfn?.() and list?.[0] | Optional chaining for calls and arrays',
      },
    ],
  },
  {
    topic: 'Operators & coercion',
    notes: [
      {
        title: '== or ===?',
        trick: 'Two signs = two-faced, it changes types. Three signs = true friend, checks type and value.',
        lang: 'javascript',
        code: `0 == ''            // true
0 === ''           // false
null == undefined  // true
NaN === NaN        // false
[] + []            // ''
'5' - 2            // 3
'5' + 2            // '52'`,
        a: '=== compares value and type. == changes the types first, so it gives surprises.\nFalsy values: false, 0, -0, 0n, "", null, undefined, NaN. All others are truthy, also [] and {}.',
      },
      {
        title: 'Type coercion, NaN and 0.1 + 0.2',
        trick: 'Plus likes strings: "5" + 1 is "51". Minus likes numbers: "5" - 1 is 4.\nNaN is so strange that it is not equal to itself.',
        lang: 'javascript',
        code: `true + 1      // 2
[] == false   // true
null + 1      // 1
undefined + 1 // NaN`,
        a: 'Coercion: JavaScript changes the type by itself. + with a string joins text. -, * and / change to numbers.\nNumber.isNaN(x) is true only for NaN. The old isNaN("abc") is also true, because it converts first.\n0.1 + 0.2 is 0.30000000000000004, because decimals are saved in binary.\nCompare like this: Math.abs(a - b) < Number.EPSILON.',
      },
    ],
  },
  {
    topic: 'Scope & hoisting',
    notes: [
      {
        title: 'Hoisting and scope',
        trick: 'Function declarations are known from the start. let and const exist but are locked until their line.\nScope = a one-way window: from inside you see out, from outside you do not see in.',
        a: 'Declarations are known before the code runs.\nA function declaration works before its line. A function in a const does not.\nScope is where a name can be used: global, module, function or block.\nAn inner function can see outer variables. This is lexical scope.',
      },
      {
        title: 'Call stack and strict mode',
        trick: 'A call stack is a pile of plates: last on, first off. Strict mode = a strict teacher who shows every mistake.',
        lang: 'javascript',
        code: `hello()          // works: a function declaration
bye()            // TypeError: bye is undefined here
function hello() {}
var bye = function () {}`,
        a: 'The call stack keeps the functions that are running now. The last one in leaves first.\nA function that calls itself without end gives "Maximum call stack size exceeded".\n"use strict" makes mistakes visible, such as a variable without let. Modules and classes are always strict.\nScope chain: JavaScript looks in the inner scope first, then outside, up to global.',
      },
    ],
  },
  {
    topic: 'Functions',
    notes: [
      {
        title: 'Normal function or arrow function?',
        trick: 'An arrow has no this of its own. It borrows from the place where it is written.',
        table: 'Point | Normal | Arrow\nthis | Depends on the call | From the outside code\narguments | Yes | No, use ...args\nWith new | Yes | No',
        a: 'Arrow functions are good for callbacks. Do not use them as object methods that need this.\nA pure function gives the same result for the same input and changes nothing outside.',
      },
      {
        title: 'Higher-order functions and currying',
        trick: 'Higher-order = a boss who takes or gives work (functions). Curry = one spice at a time: f(a)(b).',
        a: 'A higher-order function takes or returns a function: map, filter, debounce.\nCurrying changes f(a, b) into f(a)(b).\nA callback is a function that you pass to be called later.\nAn IIFE is a function that runs at once. Modules have mostly replaced it.',
      },
      {
        title: 'More about functions',
        trick: 'Declaration = ready before its line. Expression = ready after its line. Defaults fill undefined, not null.',
        table: 'Word | Meaning\nDeclaration | function add() {}: can be called before its line\nExpression | const add = function () {}: only after its line\nFirst-class | Functions are values: save, pass and return them\nDefault parameter | Used only for undefined, not for null\nSide effect | Changing something outside: DOM, network, global\nTagged template | A function that reads a template literal',
        lang: 'javascript',
        code: `const compose = (...fns) => (x) => fns.reduceRight((v, f) => f(v), x) // right to left
const pipe = (...fns) => (x) => fns.reduce((v, f) => f(v), x)         // left to right

function* ids() { let n = 1; while (true) yield n++ }  // generator: pauses at yield

const sum = (a) => (b) => (b === undefined ? a : sum(a + b))
sum(1)(2)(3)() // 6`,
      },
    ],
  },
  {
    topic: 'Closures',
    notes: [
      {
        title: 'Closures',
        trick: 'A closure is a backpack: the function carries the variables from home with it.',
        lang: 'javascript',
        code: `function counter() {
  let count = 0
  return () => ++count
}
const next = counter()
next() // 1
next() // 2`,
        a: 'A closure is a function that remembers the variables of the place where it was created.\nUses: private data, debounce, memoize.',
        tip: 'setTimeout in a loop: with var all callbacks print the last value, with let each has its own.',
      },
      {
        title: 'Closures in loops',
        trick: 'var = one shared board, all see the last number. let = a new sticky note for each round.',
        lang: 'javascript',
        code: `for (var i = 0; i < 3; i++) setTimeout(() => console.log(i)) // 3 3 3
for (let i = 0; i < 3; i++) setTimeout(() => console.log(i)) // 0 1 2
for (var i = 0; i < 3; i++) ((n) => setTimeout(() => console.log(n)))(i) // 0 1 2`,
        a: 'var has one variable for all rounds. let makes a new one in each round.\nWithout let, pass the value to a function (IIFE).',
      },
    ],
  },
  {
    topic: 'this, call & bind',
    notes: [
      {
        title: 'this, call, apply and bind',
        trick: 'Look left of the dot: that is this.\ncall = Commas, apply = Array, bind = Back later (gives a new function).',
        table: 'Call | this is\nobj.fn() | obj\nfn() | undefined in strict mode\nnew Fn() | The new object\nArrow function | this of the outside code\nMethod | Job\ncall(obj, a, b) | Runs now, arguments one by one\napply(obj, [a, b]) | Runs now, arguments in an array\nbind(obj) | Returns a new function for later',
      },
      {
        title: 'When this is lost',
        trick: 'Take a method out of its object and it forgets its owner. bind ties it back.',
        lang: 'javascript',
        code: `const user = { name: 'Anu', hi() { return this?.name } }
const f = user.hi
f()                    // undefined: called without an object
user.hi.bind(user)()   // 'Anu'
;(() => user.hi())()   // 'Anu'`,
        a: 'It happens when you pass a method as a callback. Use bind or an arrow function.\nA normal function inside a method has its own this. An arrow function takes this from the method.',
      },
    ],
  },
  {
    topic: 'Strings',
    notes: [
      {
        title: 'String methods',
        trick: 'slice = a slice of cake, start included, end not. pad = padding to fill. trim = a haircut at the ends.',
        table: 'Need | Method\nIs it inside? | includes, startsWith, endsWith\nTake a part | slice(start, end)\nReplace | replace (first), replaceAll\nTo an array and back | split, join\nRemove spaces | trim\nFill to a length | padStart, padEnd',
        a: 'Strings never change. Each method returns a new string.',
      },
      {
        title: 'More string tools',
        trick: 'Backtick = text with holes ${ }. at(-1) = count from the end. lastIndexOf = looks from the end.',
        table: 'Need | Use\nText with values | `Hello ${name}`\nEscape characters | \\n new line, \\t tab, \\\' quote\nOne character | str[0], str.at(-1), charAt(0)\nCharacter code | charCodeAt(0)\nUpper or lower case | toUpperCase, toLowerCase\nFind the place | indexOf (first), lastIndexOf; -1 when missing\nRepeat | "ab".repeat(2)\nAll matches of a regex | matchAll with the g flag\nSort in the right order of a language | a.localeCompare(b)',
        a: 'slice accepts negative numbers. substring does not. substr is old, do not use it.',
      },
    ],
  },
  {
    topic: 'Spread & destructuring',
    notes: [
      {
        title: 'Spread, rest and destructuring',
        trick: 'Same three dots: on the right side they open (spread), on the left side they collect (rest).',
        lang: 'javascript',
        code: `const { name, age = 18 } = user       // take from an object
const [first, ...others] = list       // rest: collect
const copy = { ...user, age: 30 }     // spread: open up`,
        a: 'Spread opens a list. Rest collects into a list. They look the same.',
      },
      {
        title: 'Defaults and skipping values',
        trick: 'Destructuring = unpack a suitcase: take what you need, leave an empty comma for what you skip.',
        lang: 'javascript',
        code: `const [a = 1, , ...rest] = [undefined, 2, 3, 4]  // a = 1, rest = [3, 4]
const { name: userName = 'Guest' } = {}          // new name and default
;[...'hi']                                       // ['h', 'i']
const all = { ...defaults, ...options }          // the later one wins`,
        a: 'Swap two variables: [a, b] = [b, a].',
      },
    ],
  },
  {
    topic: 'Arrays & objects',
    notes: [
      {
        title: 'Work with arrays and objects',
        trick: 'push and pop = the back door. shift and unshift = the front door. The ones with "un" and "push" add.',
        table: 'Need | Code\nIs it an array? | Array.isArray(x)\nAdd at the end or start | push, unshift: return the new length\nRemove at the end or start | pop, shift: return the item\nEmpty an array | list.length = 0\nAdd or change a property | user.age = 30, user["age"] = 30\nDelete a property | delete user.age\nDoes it have the property? | Object.hasOwn(user, "age") or "age" in user',
        a: 'Use [ ] when the key is in a variable. "in" also looks in the prototype.',
      },
    ],
  },
  {
    topic: 'Array methods',
    notes: [
      {
        title: 'Array methods: which one?',
        trick: 'map = same number, new look. filter = a coffee filter, some stay back. reduce = all into one cup. forEach = gives nothing back.',
        table: 'Need | Method | Returns\nChange each item | map | New array, same length\nKeep some items | filter | New array\nOne final value | reduce | Any value\nFirst match | find | Item or undefined\nAny or all match | some, every | true or false\nOnly do something | forEach | undefined\nFlatten | flat, flatMap | New array',
        tip: 'map returns a new array. forEach returns nothing, and you cannot break out of it.',
      },
      {
        title: 'find, some, includes and reduce',
        trick: 'find = the thing. findIndex = the place. includes = yes or no. some = at least one. every = all.',
        table: 'Method | Gives\nfindIndex | Position, or -1\nfindLast, findLastIndex | The same from the end\nincludes | true or false; also finds NaN\nindexOf | Position; does not find NaN\nreduceRight | Like reduce, from the end',
        lang: 'javascript',
        code: `[1, 2, 3].reduce((sum, n) => sum + n, 0) // 6; 0 is the start value`,
        a: 'Without a start value, reduce fails on an empty array.',
      },
    ],
  },
  {
    topic: 'Slicing, sorting & copying',
    notes: [
      {
        title: 'Methods that change the array',
        trick: 'sPlice = Plays with the original. sLice = Leaves it alone. Words starting with "to" (toSorted) give a copy.',
        table: 'Changes the array | Makes a copy\npush, pop, shift, unshift | concat, spread [...a]\nsplice | slice, toSpliced\nsort | toSorted\nreverse | toReversed',
        a: 'sort() compares as text by default: [1, 10, 2]. For numbers use sort((a, b) => a - b).\nslice takes a part. splice removes or adds items.',
      },
      {
        title: 'More ways to make and copy arrays',
        trick: 'Array.from = make a list from something. fill = same value in every seat. with = a copy with one change.',
        table: 'Method | Example\nat | list.at(-1): last item\nfill | Array(3).fill(0): [0, 0, 0]\nconcat | a.concat(b)\nflat | [1, [2, [3]]].flat(Infinity)\nwith | list.with(0, "x"): a copy with one change\nArray.from | Array.from({ length: 3 }, (_, i) => i)\nArray.of | Array.of(3): [3]\ncopyWithin | Copies a part inside the same array',
        a: 'Sort text: list.sort((a, b) => a.localeCompare(b)).\nslice(1, 3) does not include index 3. splice(1, 2) removes two items.',
      },
    ],
  },
  {
    topic: 'Numbers & Math',
    notes: [
      {
        title: 'Numbers and dates',
        trick: 'Money in cents, never in parts. parseInt reads until the first letter, Number wants everything clean.\nJanuary is 0, like an index.',
        a: '0.1 + 0.2 is not exactly 0.3. Work with whole cents, or compare with a small difference.\nNumber("12px") is NaN. parseInt("12px", 10) is 12.\nMonths in Date start at 0: January is 0.',
      },
      {
        title: 'Number and Math methods',
        trick: 'floor = down to the floor. ceil = up to the ceiling. round = nearest. trunc = cut the tail. toFixed gives a string.',
        table: 'Method | Result\n(3.14159).toFixed(2) | "3.14", a string\n(1234).toPrecision(2) | "1.2e+3"\nNumber.isInteger(5) | true\nNumber.isFinite(1 / 0) | false, because it is Infinity\nparseFloat("1.5kg") | 1.5\nNumber.MAX_SAFE_INTEGER | Largest safe whole number; above it use BigInt\nMath.round, floor, ceil | Nearest, down, up\nMath.trunc | Cuts the decimals\nMath.max(...list) | Largest item\nMath.sqrt, abs, sign, pow | Root, without minus, -1 / 0 / 1, power\n(255).toString(16) | "ff"\nparseInt("ff", 16) | 255',
        lang: 'javascript',
        code: `const random = Math.floor(Math.random() * (max - min + 1)) + min // min and max included
new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(1234)`,
        a: 'parseInt reads until the first wrong character. Number needs the whole text to be right.',
      },
    ],
  },
  {
    topic: 'Dates',
    notes: [
      {
        title: 'Dates',
        trick: 'getDate = date on the calendar. getDay = name of the day (0 is Sunday). Save in UTC, show in local time.',
        lang: 'javascript',
        code: `const d = new Date('2027-01-05')
d.getFullYear()  // 2027
d.getMonth()     // 0: January
d.getDay()       // day of the week, 0 is Sunday
const days = (new Date('2027-01-10') - d) / 86_400_000  // 5
new Intl.DateTimeFormat('en-GB', { dateStyle: 'medium' }).format(d) // 5 Jan 2027`,
        a: 'Date.now() gives milliseconds since 1970. Save dates in UTC with toISOString().\ngetDate() is the day of the month. getDay() is the day of the week.',
      },
    ],
  },
  {
    topic: 'Object helpers, Set & Map',
    notes: [
      {
        title: 'Object, Map and Set',
        trick: 'Set = a set of different stamps, no doubles. Map = a dictionary with any kind of key. Object = a form with known fields.',
        table: 'Type | Good for\nObject | Known keys, JSON data\nMap | Any key type, many changes, has size\nSet | Unique values\nWeakMap | Keys that can be removed from memory',
        a: 'Remove duplicates: [...new Set(list)].\nObject.keys, values and entries turn an object into arrays. fromEntries goes back.',
      },
      {
        title: 'Object helper methods',
        trick: 'entries = take apart, fromEntries = put together.\nfreeze = ice, nothing moves. seal = closed, but you can change what is inside.',
        table: 'Method | Job\nObject.entries(obj) | List of [key, value]\nObject.fromEntries(list) | Back to an object\nObject.assign(a, b) | Copies b into a\nObject.freeze | No change at all\nObject.seal | Values can change, no new or deleted keys\nObject.create(proto) | New object with this prototype\nObject.getPrototypeOf(obj) | Reads the prototype\nObject.is(a, b) | Like ===, but NaN equals NaN, and 0 is not -0\nObject.groupBy(list, fn) | Groups in an object; Map.groupBy gives a Map',
        a: 'Set: add, has, delete, size. Map: set, get, has, delete, size.',
      },
    ],
  },
  {
    topic: 'Objects & copying',
    notes: [
      {
        title: 'Shallow copy or deep copy?',
        trick: 'Shallow = copy of the house key, same house. Deep = build a new house.',
        table: 'Way | Copy\n{ ...obj }, [...arr], Object.assign | Shallow: inner objects are shared\nstructuredClone(obj) | Deep; no functions\nJSON.parse(JSON.stringify(obj)) | Deep; loses dates, undefined and functions',
        a: 'Object.freeze() stops changes, but only on the first level.',
      },
      {
        title: 'Immutability, getters and descriptors',
        trick: 'writable = can I write? enumerable = can I see it in the list? configurable = can I delete or change the rules?',
        table: 'Descriptor | If false\nwritable | The value cannot change\nenumerable | Not shown in loops and Object.keys\nconfigurable | Cannot be deleted or changed again',
        lang: 'javascript',
        code: `const next = { ...state, user: { ...state.user, city: 'Kochi' } } // no mutation

const box = {
  w: 2, h: 3,
  get area() { return this.w * this.h },
  set size(n) { this.w = this.h = n },
}`,
        a: 'Primitives are passed by value. For objects, a copy of the reference is passed: changes inside are seen outside.\nconst stops a new assignment. Object.freeze stops changes inside.',
      },
      {
        title: 'WeakMap, Proxy and reactivity',
        trick: 'WeakMap = a weak grip, lets the object go. Proxy = a doorman who sees everyone coming in and out.',
        lang: 'javascript',
        code: `const reactive = (obj, onChange) =>
  new Proxy(obj, {
    set(target, key, value) {
      const ok = Reflect.set(target, key, value)
      onChange(key, value)
      return ok
    },
  })`,
        a: 'WeakMap and WeakSet do not stop the garbage collector from removing the key. You cannot loop over them.\nA Proxy catches reading and writing of an object. Reflect does the normal action.\nVue uses this idea: when data changes, the page is updated.',
      },
    ],
  },
  {
    topic: 'Prototypes & classes',
    notes: [
      {
        title: 'Prototypes and classes',
        trick: 'A prototype is the parent you ask when you do not have something yourself. Then the parent asks its own parent.',
        lang: 'javascript',
        code: `class Animal {
  #secret = 1                      // private
  constructor(name) { this.name = name }
  speak() { return this.name }
  static create() { return new Animal('x') }
}
class Dog extends Animal {
  speak() { return super.speak() + ' barks' }
}`,
        a: 'Each object has a link to a prototype. If a property is missing, JavaScript looks there, then higher up.\nA class is an easier way to write the same thing.\nMethods are on the prototype, so all objects share them.',
      },
      {
        title: 'new, private and chaining',
        trick: 'new = "Make, Link, Run, Return". super first, this after: greet the parent before you speak.',
        a: 'new does four things: makes an object, links the prototype, runs the function with this, returns the object.\nobj.__proto__ is the prototype of an object. Fn.prototype is what new objects get.\nIn a child class, call super() before you use this.\nstatic belongs to the class: User.create(). #name is private.\nMethod chaining works when each method returns this: calc.add(2).times(3).',
      },
    ],
  },
  {
    topic: 'Loops & arrays',
    notes: [
      {
        title: 'for...in or for...of?',
        trick: 'in = index or key. of = value of the list.',
        a: 'for...in gives keys (for objects). for...of gives values (for arrays, strings, Map and Set).\nbreak and continue work in both. They do not work in forEach.',
      },
      {
        title: 'Iterators, labels and flatMap',
        trick: 'Iterable = a book you can turn page by page. flatMap = map, then flat. Return [] and the item is gone.',
        lang: 'javascript',
        code: `const range = {
  *[Symbol.iterator]() { yield 1; yield 2; yield 3 },
}
;[...range] // [1, 2, 3]`,
        a: 'An object is iterable when it has [Symbol.iterator]. Then for...of and spread work.\nA label lets you leave two loops at once: outer: for (...) { for (...) { break outer } }.\nflatMap can change and remove in one step: return [] to remove an item.\n[10, 1, 5, 100].sort() gives [1, 10, 100, 5], because it compares as text.',
      },
    ],
  },
  {
    topic: 'Async: promises & event loop',
    notes: [
      {
        title: 'Event loop',
        trick: '"Sync, Micro, Macro" = first your own work, then the VIP line (promises), then the normal line (setTimeout).',
        lang: 'javascript',
        code: `console.log(1)
setTimeout(() => console.log(2), 0)
Promise.resolve().then(() => console.log(3))
console.log(4)
// 1 4 3 2`,
        a: 'JavaScript runs one thing at a time. The order is:\n1. All normal (synchronous) code.\n2. All microtasks: promise callbacks, await, queueMicrotask.\n3. One macrotask: setTimeout, click events. Then microtasks again.',
        tip: 'Promises always run before setTimeout, even with 0 ms.',
      },
      {
        title: 'Promises and async/await',
        trick: 'A promise is a food order: waiting (pending), served (fulfilled) or sold out (rejected). It ends only once.',
        lang: 'javascript',
        code: `async function load() {
  try {
    const res = await fetch('https://jsonplaceholder.typicode.com/posts')
    if (!res.ok) throw new Error('HTTP ' + res.status)
    return await res.json()
  } catch (err) {
    console.error(err)
  }
}`,
        a: 'A promise is pending, then fulfilled or rejected. It changes only once.\nasync functions always return a promise. await waits for it.',
        tip: 'fetch does not fail on 404 or 500. Check res.ok.',
      },
      {
        title: 'Promise.all and the others',
        trick: 'all = all or nothing. allSettled = wait for all, good or bad. race = the first one to end. any = the first success.',
        table: 'Method | Finishes when | If one fails\nPromise.all | All are done | Fails at once\nPromise.allSettled | All are done | Gives the status of each\nPromise.race | The first one ends | Fails if the first one failed\nPromise.any | The first success | Fails only if all fail',
        a: 'Two awaits in a row are slow when they do not depend on each other. Use Promise.all.',
      },
      {
        title: 'Errors, timers and order',
        trick: 'then gives a new promise, so it is a train: each wagon pulls the next. No catch = no brakes.',
        table: 'Question | Short answer\nCallback hell | Callbacks inside callbacks; use promises or async/await\nWhat does then return? | A new promise, so you can chain\nCan a promise settle twice? | No, only the first resolve or reject counts\nNo catch in the chain? | "Unhandled rejection"; Node.js stops the program\nfinally | Runs always, for example to hide a spinner\nsetTimeout or setInterval | Once, or again and again until clearInterval\nCode after await | Runs later, as a microtask',
        lang: 'javascript',
        code: `for (const id of ids) await load(id)          // one after another
await Promise.all(ids.map((id) => load(id)))  // together

const c = new AbortController()
fetch(url, { signal: c.signal })
c.abort()                                     // cancels the request`,
        a: 'try/catch catches a promise error only when you use await.',
      },
    ],
  },
  {
    topic: 'Browser & DOM',
    notes: [
      {
        title: 'Events in the DOM',
        trick: 'Capture goes down, bubbles go up, like in water. Delegation = one guard at the gate, not one for each person.',
        a: 'An event goes down to the element (capture), then up again (bubble).\nEvent delegation: one listener on the parent for all children. It also works for children added later.\npreventDefault() stops the browser action. stopPropagation() stops the event from going on.',
      },
      {
        title: 'Browser storage',
        trick: 'Cookie = small, travels to the server. localStorage = lasts long. sessionStorage = ends with the tab session.',
        table: 'Place | Size | Lives | Sent to the server?\nCookie | About 4 KB | Until the date you set | Yes\nlocalStorage | About 5 MB | Until deleted | No\nsessionStorage | About 5 MB | Until the tab closes | No',
        tip: 'Do not keep secrets in localStorage. An XSS attack can read it. An HttpOnly cookie is safer.',
      },
    ],
  },
  {
    topic: 'Patterns & utilities',
    notes: [
      {
        title: 'Debounce and throttle',
        trick: 'Debounce = a lift door: waits until people stop coming. Throttle = a bus: leaves every 10 minutes, no matter what.',
        table: 'Name | Runs | Use it for\nDebounce | After the user stops for some time | Search box\nThrottle | At most once in each time period | Scroll, resize',
        lang: 'javascript',
        code: `function debounce(fn, ms) {
  let timer
  return (...args) => {
    clearTimeout(timer)
    timer = setTimeout(() => fn(...args), ms)
  }
}`,
        a: 'AbortController cancels an old fetch.',
      },
      {
        title: 'Modules, patterns and memory',
        trick: 'import and export = ES, new. require = CommonJS, old. Leaks = taps left open: timers, listeners, globals.',
        a: 'ES modules use import and export. CommonJS uses require and module.exports.\nDynamic import() loads code only when needed.\nPatterns to know: module, singleton, observer, factory.\nMemory leaks come from timers, listeners and globals that are never removed.',
      },
      {
        title: 'Patterns you may have to write',
        trick: 'Emitter = a radio station with listeners. LRU = throw out the clothes you did not wear for the longest time.',
        table: 'Task | Idea\nEvent emitter | Map of event name to a list of functions\nLRU cache | Map keeps the order: delete and set again on use, remove the first when full\nConcurrency limit | N workers that take the next task from one list\nDebounce with leading | Run at the first call, then wait for silence',
        lang: 'javascript',
        code: `const memoize = (fn) => {
  const cache = new Map()
  return (...args) => {
    const key = JSON.stringify(args)
    if (!cache.has(key)) cache.set(key, fn(...args))
    return cache.get(key)
  }
}
const once = (fn) => {
  let done = false, result
  return (...args) => (done ? result : ((done = true), (result = fn(...args))))
}
const withTimeout = (p, ms) =>
  Promise.race([p, new Promise((_, no) => setTimeout(() => no(new Error('timeout')), ms))])

async function retry(fn, tries = 3, wait = 200) {
  try { return await fn() } catch (e) {
    if (tries <= 1) throw e
    await new Promise((r) => setTimeout(r, wait))
    return retry(fn, tries - 1, wait * 2)   // exponential backoff
  }
}`,
        a: 'Memoization saves old results. Use it only for pure functions.',
      },
    ],
  },
  {
    topic: 'Polyfills',
    notes: [
      {
        title: 'Write your own map, filter, reduce, bind and Promise.all',
        trick: 'Same recipe for all: make an empty result, loop, call fn, save, return. map saves all, filter saves if true.',
        lang: 'javascript',
        code: `Array.prototype.myMap = function (fn) {
  const out = []
  for (let i = 0; i < this.length; i++) out.push(fn(this[i], i, this))
  return out
}
Array.prototype.myReduce = function (fn, start) {
  let i = 0
  let acc = arguments.length > 1 ? start : this[i++]
  for (; i < this.length; i++) acc = fn(acc, this[i], i, this)
  return acc
}
Function.prototype.myBind = function (obj, ...first) {
  const fn = this
  return (...rest) => fn.apply(obj, [...first, ...rest])
}
const myAll = (list) =>
  new Promise((resolve, reject) => {
    const out = []
    let left = list.length
    if (!left) resolve(out)
    list.forEach((p, i) =>
      Promise.resolve(p).then((v) => {
        out[i] = v
        if (--left === 0) resolve(out)
      }, reject))
  })`,
        a: 'A polyfill adds a missing feature to an old browser.\nfilter is like map, but it pushes the item only when fn returns true.\nPromise.all must keep the order of the list, so save by index.',
      },
    ],
  },
  {
    topic: 'Unit testing',
    notes: [
      {
        title: 'Unit testing words',
        trick: '"AAA" = Arrange, Act, Assert. Mock = an actor who plays the part. Spy = watches the real person.',
        table: 'Word | Meaning\ndescribe and it | Group and one test\nexpect | Checks the result\nMock | A fake function or module\nSpy | Watches a real function',
        a: 'Arrange the data, act, then assert the result.\nTest behaviour and edge cases: empty, null, errors. 100% coverage does not prove that the code is right.',
      },
      {
        title: 'Test kinds and matchers',
        trick: 'A pyramid: many unit tests at the bottom, some integration in the middle, few end-to-end at the top.\ntoBe = same object. toEqual = same content.',
        table: 'Kind | Tests | Speed\nUnit | One function | Fast\nIntegration | Several parts together | Medium\nEnd-to-end | The whole app in a browser | Slow',
        table2: 'Matcher | Checks\ntoBe | Same value or same reference\ntoEqual | Same content\ntoStrictEqual | Also undefined fields and the class\ntoThrow | The function throws',
      },
      {
        title: 'Mocks, timers and setup',
        trick: 'fn = fake function. mock = fake module. spyOn = watch a real one. Fake timers = you hold the clock.',
        table: 'Need | Use\nFake function | vi.fn() or jest.fn()\nFake module | vi.mock("./api")\nWatch a real method | vi.spyOn(obj, "name"), then vi.restoreAllMocks()\nTest async code | async test with await, or expect(p).rejects\nTest a timer | vi.useFakeTimers(), vi.advanceTimersByTime(300)\nBefore and after each test | beforeEach, afterEach\nOnce before all tests | beforeAll',
        a: 'Vitest uses your Vite config and is fast. Jest is older and very common. The API is almost the same.\nTDD: write a failing test (red), make it pass (green), clean the code (refactor).\nCoverage shows which lines ran. About 80% is a common goal.\nFor "what tests did you write?", tell a real example: what you tested, which tool, which bug it found.',
      },
    ],
  },
  {
    topic: 'Coding: arrays & objects',
    notes: [
      {
        title: 'Ideas for arrays and objects',
        trick: 'Hear "unique": think Set. Hear "count" or "group": think Map. Hear "largest": one loop.',
        table: 'Task | Idea\nRemove duplicates | [...new Set(list)]\nRemove duplicate objects by key | Map with the key\nItems that appear once | Count, then filter count 1\nLargest, smallest | Math.max, or one loop\nSecond largest | One loop with first and second\nMissing number 1 to n | n * (n + 1) / 2 minus the sum\nChunks | Loop with i += size and slice\nRotate by k | slice(-k) and slice(0, -k); first k %= length\nGroup by | reduce, or Object.groupBy\nSort by several keys | a.age - b.age || a.name.localeCompare(b.name)\nMerge two lists by id | Map of the second list\nDeep compare, deep clone | Recursion over the keys\nGet "a.b.c" | path.split(".").reduce((o, k) => o?.[k], obj)\nDot-notation keys | Recursion with a prefix',
        lang: 'javascript',
        code: `const flatten = (list) =>
  list.reduce((out, x) => out.concat(Array.isArray(x) ? flatten(x) : x), [])`,
      },
    ],
  },
  {
    topic: 'Coding: strings & algorithms',
    notes: [
      {
        title: 'Patterns for coding questions',
        trick: 'Sorted: two pointers or binary search. Brackets: stack. Longest part: window. "Seen before?": Map.',
        table: 'Problem | Idea\nCount or find duplicates | Object or Map with counts\nTwo Sum | Map of seen numbers\nPalindrome, reverse | Two pointers\nBalanced brackets | Stack\nLongest part without repeat | Sliding window\nSorted list search | Binary search\nFlatten, deep clone | Recursion',
        lang: 'javascript',
        code: `const count = {}
for (const ch of 'hello') count[ch] = (count[ch] || 0) + 1
// { h: 1, e: 1, l: 2, o: 1 }`,
        a: 'Say the simple solution first, then the faster one, and give the Big O.',
      },
      {
        title: 'Ideas for strings and algorithms',
        trick: 'Words: split, change, join. Anagram: sort the letters and compare.',
        table: 'Task | Idea\nCount vowels | (str.match(/[aeiou]/gi) ?? []).length\nCapital first letters | split, change the first letter, join\nReverse the words | str.split(" ").reverse().join(" ")\nAnagram | Compare the sorted letters\nGroup anagrams | Map with the sorted word as key\nFirst non-repeating | Count, then look again from the start\nCompression aaabb | Count until the letter changes\nPrime | Divide up to the square root\nMerge intervals | Sort by start, then join when they overlap\nSpiral matrix | Four borders that move inside\nFactorial, Fibonacci | Recursion with a stop condition',
        lang: 'javascript',
        code: `function search(list, x) {             // binary search: O(log n)
  let lo = 0, hi = list.length - 1
  while (lo <= hi) {
    const mid = (lo + hi) >> 1
    if (list[mid] === x) return mid
    if (list[mid] < x) lo = mid + 1
    else hi = mid - 1
  }
  return -1
}`,
      },
    ],
  },
]
