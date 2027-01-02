// Short notes for TypeScript. Shown by pages/ShortNotes.jsx; the format is explained in components/Note.jsx.
// The sub-topics are the same as on the interview page (checked by scripts/topics/notes_check.mjs).
export const sections = [
  {
    topic: 'Getting started',
    notes: [
      {
        title: 'What is TypeScript?',
        trick: 'TypeScript = a spell checker for code. It helps while you write, and it is gone when the code is printed.',
        a: 'TypeScript is JavaScript with types. It finds mistakes before the code runs.\nThe browser does not run TypeScript. It is changed to JavaScript, and the types are removed.\nSo types do not exist at run time and cannot check API data.',
      },
      {
        title: 'tsconfig options',
        trick: 'strict = one main switch that turns on all the lights. target = the output version. module = the import style.',
        table: 'Option | What it does\nstrict | Turns on all strict checks; use it always\nnoImplicitAny | Error when a type is not known\nstrictNullChecks | null and undefined must be handled\ntarget | Which JavaScript version comes out\nmodule | Which import style comes out\nskipLibCheck | Does not check .d.ts files; faster\nesModuleInterop | Makes default imports of CommonJS packages work\npaths | Short import names, such as @/lib; baseUrl is not needed any more\nnoUncheckedIndexedAccess | list[0] can be undefined',
      },
    ],
  },
  {
    topic: 'Basic types',
    notes: [
      {
        title: 'any, unknown, never and void',
        trick: 'any = anything goes, no police. unknown = a closed box, look before you use it. never = never happens. void = empty hands.',
        table: 'Type | Meaning\nany | Turns checking off; avoid it\nunknown | Can be anything, but you must check before use\nnever | Can never happen\nvoid | The function returns nothing useful',
        tip: 'Use unknown, not any, for data from outside.',
      },
      {
        title: 'Inference, object and {}',
        trick: 'Let TypeScript guess inside, but write the types at the door: parameters and results.',
        a: 'TypeScript finds most types itself. Write types for parameters and public functions.\nobject means any non-primitive value. {} means anything except null and undefined.\nFor an object with any keys, use Record<string, unknown>.',
      },
      {
        title: 'Basic types and null',
        trick: 'Small letters are good: string, number, object. Capital ones (String, Object) are the wrong ones.',
        lang: 'typescript',
        code: `let name: string = 'Anu'
let list: number[] = [1, 2]
let pair: [string, number] = ['age', 30]   // tuple: fixed length
let maybe: string | null = null            // with strictNullChecks you must write null`,
        a: 'Basic types: string, number, boolean, null, undefined, bigint, symbol, arrays, tuples and objects.\nObject (capital O) accepts almost everything. Do not use it.\nA type alias gives a name to any type: type Id = string.',
      },
    ],
  },
  {
    topic: 'Functions',
    notes: [
      {
        title: 'Function types',
        trick: '? = maybe there. = value: always there, with a default.',
        lang: 'typescript',
        code: `function greet(name: string, title?: string, mark = '!'): string {
  return \`\${title ?? ''} \${name}\${mark}\`
}
type Compare = (a: number, b: number) => number`,
        a: 'title? is optional. mark has a default value.\nOverloads give several signatures for one function. A union type is often simpler.',
      },
      {
        title: 'Function overloads',
        trick: 'Overloads = a menu with several lines, and one kitchen behind it.',
        lang: 'typescript',
        code: `function parse(x: string): number
function parse(x: number): string
function parse(x: string | number) {
  return typeof x === 'string' ? Number(x) : String(x)
}`,
        a: 'The first lines are the signatures that users see. The last one is the real code.\nUse overloads when the return type depends on the input type.',
      },
    ],
  },
  {
    topic: 'Unions, literals & enums',
    notes: [
      {
        title: 'Unions, literals and enums',
        trick: '| = or, one of these. & = and, all of these.',
        lang: 'typescript',
        code: `type Id = string | number
type Status = 'idle' | 'loading' | 'done'
const ROLES = ['admin', 'user'] as const
type Role = (typeof ROLES)[number]   // 'admin' | 'user'`,
        a: 'A union means "one of these". An intersection (&) means "all of these".\nMany teams use literal unions and not enums, because enums create extra JavaScript.',
      },
    ],
  },
  {
    topic: 'Object types',
    notes: [
      {
        title: 'interface or type?',
        trick: 'interface = for the shape of objects, and it can grow (merge). type = for everything else, such as unions.',
        table: 'Point | interface | type\nObject shape | Yes | Yes\nUnion, tuple, primitive | No | Yes\nExtend | extends | & (intersection)\nSame name twice | They merge | Error',
        a: 'Use interface for objects and classes, and type for unions. Be consistent.\nStructural typing: only the shape must match, not the name of the type.',
      },
      {
        title: 'Optional, readonly and index signature',
        trick: '? = may be missing. readonly = look, do not touch, but only the compiler watches.',
        lang: 'typescript',
        code: `interface User {
  readonly id: number
  name: string
  email?: string
}
type Scores = { [name: string]: number }`,
        a: 'readonly is only a compile-time check. It does not freeze the object.',
      },
      {
        title: 'Extending and joining types',
        trick: 'extends = the child gets everything from the parent. & = two lists glued together.',
        lang: 'typescript',
        code: `interface Person { name: string }
interface Worker extends Person { job: string }
type Admin = Person & { role: 'admin' }`,
        a: 'With & you need all fields. Two different types for the same field give never.\nExtra keys give an error only when you write the object directly.',
      },
    ],
  },
  {
    topic: 'Assertions',
    notes: [
      {
        title: 'as, ! and satisfies',
        trick: 'as = "trust me". ! = "it is there, I promise". satisfies = "please check me".',
        table: 'Tool | What it does | Safe?\nas Type | You tell TypeScript the type | No check\nvalue! | You say it is not null | No check\nsatisfies Type | Checks the shape and keeps the exact type | Yes',
        a: 'Use satisfies for config objects.',
      },
    ],
  },
  {
    topic: 'Narrowing',
    notes: [
      {
        title: 'Ways to narrow a type',
        trick: 'typeof = simple values. instanceof = classes. in = is this key inside? kind = name tag.',
        table: 'Check | Use it for\ntypeof x === "string" | Primitives\nx instanceof Date | Classes\n"email" in x | Objects with different keys\nx.kind === "circle" | Discriminated unions\nisUser(x) | Your own type guard',
        a: 'Narrowing means that TypeScript knows a more exact type after a check.',
      },
      {
        title: 'Discriminated union and never',
        trick: 'Every object wears a name tag (kind). Read the tag, and you know the rest. never = the alarm for a forgotten tag.',
        lang: 'typescript',
        code: `type Shape =
  | { kind: 'circle'; r: number }
  | { kind: 'square'; size: number }

function area(s: Shape): number {
  switch (s.kind) {
    case 'circle': return Math.PI * s.r ** 2
    case 'square': return s.size ** 2
    default: {
      const missing: never = s   // error if a kind is forgotten
      return missing
    }
  }
}`,
        a: 'Every type has the same field (kind) with a different value.',
        tip: 'This is the best way to model loading, success and error states.',
      },
      {
        title: 'Type guard and assertion function',
        trick: 'A guard answers yes or no ("is"). An assertion throws you out ("asserts").',
        lang: 'typescript',
        code: `function isUser(x: unknown): x is { name: string } {
  return typeof x === 'object' && x !== null && 'name' in x
}
function assertDefined<T>(x: T): asserts x is NonNullable<T> {
  if (x == null) throw new Error('missing')
}`,
        a: 'A type guard returns true or false. An assertion function throws an error.',
      },
    ],
  },
  {
    topic: 'Generics',
    notes: [
      {
        title: 'Generics',
        trick: 'A generic is a box with an empty label. You write the label (T) when you use it.',
        lang: 'typescript',
        code: `function first<T>(list: T[]): T | undefined {
  return list[0]
}
function prop<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key]
}`,
        a: 'A generic is a type parameter: the type is decided when you call.\nextends limits which types are allowed. keyof gives the key names.\ntypeof value gives the type of a value. T[K] gives the type of one property.',
      },
      {
        title: 'Generic interfaces, defaults and keyof',
        trick: 'keyof = the bunch of keys. T[K] = what you find behind one key.',
        lang: 'typescript',
        code: `interface ApiResult<T = unknown> { data: T; error?: string }
const config = { port: 80, host: 'x' }
type Config = typeof config           // { port: number; host: string }
type Key = keyof Config               // 'port' | 'host'
type Port = Config['port']            // number`,
        a: 'A default type is used when you give no type.',
      },
    ],
  },
  {
    topic: 'Utility types',
    notes: [
      {
        title: 'Utility types',
        trick: 'Pick = take these. Omit = leave these out. Partial = maybe all. Required = must all.\nExclude and Extract are for unions, Pick and Omit are for objects.',
        table: 'Type | Result\nPartial<T> | All fields optional\nRequired<T> | All fields required\nReadonly<T> | No field can be assigned\nPick<T, K> | Only these fields\nOmit<T, K> | Without these fields\nRecord<K, V> | Object with keys K and values V\nExclude<U, X> | Union without X\nExtract<U, X> | Only the matching parts\nNonNullable<T> | Without null and undefined\nReturnType<F> | What a function returns\nParameters<F> | The arguments as a tuple\nAwaited<P> | The value inside a promise',
        tip: 'Pick and Omit are for object fields. Exclude and Extract are for unions.',
      },
      {
        title: 'Less common utility types',
        trick: 'Awaited = opens the promise. ReturnType = what comes out. Parameters = what goes in. InstanceType = what new gives.',
        table: 'Type | Result\nConstructorParameters<C> | The arguments of a constructor\nInstanceType<C> | The object that new gives\nNoInfer<T> | Do not guess T from this argument\nThisType<T> | Sets the type of this in an object\nUppercase, Lowercase | Change a literal type: "a" to "A"\nCapitalize, Uncapitalize | Only the first letter',
        a: 'Names of built-in types are good examples of mapped and conditional types.',
      },
    ],
  },
  {
    topic: 'Classes',
    notes: [
      {
        title: 'Classes',
        trick: 'public = street. protected = family only. private = my room, TypeScript guards it. # = my safe, also locked at run time.',
        table: 'Word | Meaning\npublic | Everyone (default)\nprotected | The class and its children\nprivate | Only the class, checked by TypeScript\n#field | Only the class, also at run time\nabstract | Cannot be created directly\nimplements | Checks that the class has the shape',
        a: 'constructor(private name: string) creates and sets the field in one line.',
      },
      {
        title: 'Decorators and abstract classes',
        trick: 'Decorator = a sticker that adds behaviour. Abstract = a plan for a house: you cannot live in a plan.',
        lang: 'typescript',
        code: `abstract class Shape {
  abstract area(): number               // the child must write it
  print() { return \`Area: \${this.area()}\` }
}
class Square extends Shape {
  constructor(private readonly size: number) { super() }
  area() { return this.size ** 2 }
}`,
        a: 'A decorator (@log) is a function that changes a class or a method. TypeScript 5 supports the standard version.\nAngular and NestJS use the older kind, with experimentalDecorators.',
      },
    ],
  },
  {
    topic: 'Modules & declarations',
    notes: [
      {
        title: 'Declaration files and type imports',
        trick: '.d.ts: d = declaration, only a description, no code. import type = the type goes away after the build.',
        a: 'import type is removed from the output.\n.d.ts files have only types. @types packages add types for JavaScript libraries.\ndeclare says that something exists somewhere else.\nModule augmentation adds fields to the types of a library. Use modules, not namespaces.',
      },
      {
        title: 'Augmentation and namespaces',
        trick: 'Augmentation = add a room to a house that someone else built.',
        lang: 'typescript',
        code: `// types.d.ts
declare module 'express' {
  interface Request { userId?: string }   // adds a field
}
declare const APP_VERSION: string         // exists at run time`,
        a: 'A namespace groups code under one name. It is old; use files with import and export.',
      },
    ],
  },
  {
    topic: 'Type-level programming',
    notes: [
      {
        title: 'Mapped, conditional and template types',
        trick: 'Mapped = a loop over keys. Conditional = if and else for types. infer = "find out and give me that part".',
        lang: 'typescript',
        code: `type MyPartial<T> = { [K in keyof T]?: T[K] }
type Item<T> = T extends (infer U)[] ? U : T
type EventName = \`on\${Capitalize<'click' | 'focus'>}\`  // 'onClick' | 'onFocus'`,
        a: 'Mapped: make a new type from every key. Conditional: if and else for types.\ninfer takes a type out of another type.',
      },
      {
        title: 'Branded types and variance',
        trick: 'A brand = a label on two equal bottles: one is water, one is vinegar. Do not mix them.',
        a: 'A branded type makes two strings different, such as UserId and OrderId.\nVariance: a list of dogs can be read as a list of animals (covariant). Function parameters work the other way (contravariant).\nA recursive type uses itself, for example for a tree or JSON.',
      },
      {
        title: 'Recursive types and unique symbol',
        trick: 'Recursive = a doll inside a doll. Minus takes away: -readonly, -? remove the marks.',
        lang: 'typescript',
        code: `type Json = string | number | boolean | null | Json[] | { [key: string]: Json }
type UserId = string & { readonly __brand: 'UserId' }
declare const key: unique symbol          // a type for exactly this symbol`,
        a: 'A branded type stops you from passing an OrderId where a UserId is needed.\nIn a mapped type, -readonly and -? remove these marks.',
      },
    ],
  },
  {
    topic: 'TypeScript with React',
    notes: [
      {
        title: 'TypeScript with React',
        trick: 'ReactNode = anything React can show. JSX.Element = only an element. Node is bigger.',
        lang: 'typescript',
        code: `type ButtonProps = React.ComponentProps<'button'> & {
  label: string
  onPick?: (id: number) => void
}
const [user, setUser] = useState<User | null>(null)
const input = useRef<HTMLInputElement>(null)
const onChange = (e: React.ChangeEvent<HTMLInputElement>) => setText(e.target.value)`,
        a: 'ReactNode is anything you can show: text, number, element, null. JSX.Element is only an element.\nMost teams type the props directly and do not use React.FC.',
      },
      {
        title: 'Callbacks, custom hooks and generic components',
        trick: 'Event types read like a sentence: React.MouseEvent of an HTMLButtonElement.',
        lang: 'typescript',
        code: `type ListProps<T> = {
  items: T[]
  render: (item: T) => React.ReactNode
  onSelect?: (item: T) => void           // child to parent
}
function List<T extends { id: number }>({ items, render }: ListProps<T>) {
  return <ul>{items.map((i) => <li key={i.id}>{render(i)}</li>)}</ul>
}
function useToggle(): readonly [boolean, () => void] {   // tuple, not an array
  const [on, setOn] = useState(false)
  return [on, () => setOn((v) => !v)]
}`,
        a: 'children has the type React.ReactNode.\nEvents: React.MouseEvent<HTMLButtonElement>, React.FormEvent<HTMLFormElement>.',
      },
    ],
  },
  {
    topic: 'Type safety in practice',
    notes: [
      {
        title: 'Safe API data',
        trick: 'Types are a promise, Zod is the customs check: nothing from outside comes in unchecked.',
        lang: 'typescript',
        code: `const PostSchema = z.object({ id: z.number(), title: z.string() })
type Post = z.infer<typeof PostSchema>
const post = PostSchema.parse(await res.json())`,
        a: 'res.json() gives any, so a wrong API answer is not noticed.\nCheck the data at run time with a library such as Zod. The type comes from the schema.',
      },
      {
        title: 'Strict flags that matter most',
        trick: 'noUnchecked = check the index. noImplicitOverride = say override. noFallthrough = do not forget break.',
        table: 'Flag | Finds\nstrict | The main set: always on\nnoUncheckedIndexedAccess | list[5] can be undefined\nexactOptionalPropertyTypes | Missing is not the same as undefined\nnoImplicitOverride | You must write override\nnoFallthroughCasesInSwitch | A forgotten break',
        a: 'Check data at the border of the app: API, forms, localStorage, environment variables.',
      },
    ],
  },
  {
    topic: 'Testing',
    notes: [
      {
        title: 'Testing typed code',
        trick: 'Vitest runs, tsc checks. You need both, like a driving test and an eye test.',
        a: 'Vitest runs TypeScript, but it does not check the types. Run tsc --noEmit too.\nvi.mocked(fn) gives a typed mock. expectTypeOf checks types.',
        tip: 'Types check the shape. Tests check the behaviour. You need both.',
      },
      {
        title: 'Test generics and types',
        trick: 'Try a generic with two different types: one proves little, two show that T really changes.',
        lang: 'typescript',
        code: `test('first returns the first item', () => {
  expect(first([1, 2])).toBe(1)
  expectTypeOf(first(['a'])).toEqualTypeOf<string | undefined>()
})
const user = { id: 1, name: 'Anu' } satisfies User   // test data with a check`,
        a: 'Test a generic function with two or three different types.\nvi.fn<(id: number) => string>() gives a typed mock function.\nassertType<T>(value) also checks a type.',
      },
    ],
  },
  {
    topic: 'Coding round',
    notes: [
      {
        title: 'Typed coding tasks',
        trick: 'First write what goes in and what comes out. Then the middle is easy.',
        lang: 'typescript',
        code: `function groupBy<T, K extends PropertyKey>(list: T[], key: (item: T) => K) {
  const out = {} as Record<K, T[]>
  for (const item of list) (out[key(item)] ??= []).push(item)
  return out
}
type DeepReadonly<T> = T extends object
  ? { readonly [K in keyof T]: DeepReadonly<T[K]> }
  : T`,
        a: 'Often asked: groupBy, pick, debounce, event emitter, DeepReadonly, MyPartial.',
      },
      {
        title: 'Write Partial, Pick, pick and debounce',
        trick: 'Partial = loop over keys and add ?. Pick = loop only over K. Learn these two, the others are similar.',
        lang: 'typescript',
        code: `type MyPartial<T> = { [K in keyof T]?: T[K] }
type MyPick<T, K extends keyof T> = { [P in K]: T[P] }

function pick<T, K extends keyof T>(obj: T, ...keys: K[]): Pick<T, K> {
  const out = {} as Pick<T, K>
  for (const k of keys) out[k] = obj[k]
  return out
}
function debounce<A extends unknown[]>(fn: (...args: A) => void, ms: number) {
  let timer: ReturnType<typeof setTimeout>
  return (...args: A) => {
    clearTimeout(timer)
    timer = setTimeout(() => fn(...args), ms)
  }
}
type Events = { login: { id: number }; logout: undefined }
type Handler<K extends keyof Events> = (data: Events[K]) => void   // for an event emitter`,
        a: 'Start with the types of the input and output. Then write the code.',
      },
    ],
  },
]
