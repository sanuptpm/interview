// Short notes for React. Shown by pages/ShortNotes.jsx; the format is explained in components/Note.jsx.
// The sub-topics are the same as on the interview page (checked by scripts/topics/notes_check.mjs).
export const sections = [
  {
    topic: 'React fundamentals',
    notes: [
      {
        title: 'What is React?',
        trick: 'UI = f(state): change the state, and the picture changes. Virtual DOM = a draft before the clean copy.',
        a: 'React is a JavaScript library for building user interfaces from components.\nYou describe what the screen should look like for the current state. React updates the page.\nThe virtual DOM is a light copy of the UI in memory. React compares and changes only what is different.\nData goes one way: from parent to child.',
      },
      {
        title: 'Project structure',
        trick: 'Small app = drawers by kind (components, hooks). Large app = one box for each feature.',
        table: 'Folder | Inside\ncomponents | Shared UI: Button, Modal\nfeatures | One folder for each feature: its UI, hooks and API\nhooks | Shared custom hooks\npages | One component for each route\nlib or services | API client, helpers',
        a: 'Small app: folders by type. Large app: folders by feature, so related files stay together.\nComponent tree: App is the root, and components are inside each other.',
      },
    ],
  },
  {
    topic: 'Components & JSX',
    notes: [
      {
        title: 'JSX rules',
        trick: '"One parent, closed tags, Capital names." JavaScript goes in { }.',
        a: 'Return one parent element, or a Fragment: <>...</>.\nUse className and htmlFor, close every tag, and write JavaScript inside { }.\nComponent names start with a capital letter.\nJSX is changed to normal function calls.',
      },
      {
        title: 'Function components, Fragments and children',
        trick: 'A Fragment = an invisible bag: holds things together, leaves no mark. children = what you put in the bag.',
        table: 'Point | Function | Class\nState | useState | this.state\nLifecycle | useEffect | componentDidMount and others\nToday | The normal way | Old code, and error boundaries',
        a: 'A Fragment groups elements without an extra div. With a key you must write <Fragment key={id}>.\nchildren is everything between the tags: <Card>text</Card>.',
      },
    ],
  },
  {
    topic: 'Props & state',
    notes: [
      {
        title: 'Props or state?',
        trick: 'Props = a gift from the parent, you do not change it. State = your own diary, you write in it.',
        table: 'Point | Props | State\nComes from | The parent | The component itself\nCan the component change it? | No | Yes, with the setter\nA change causes a render | Yes | Yes',
        a: 'Child to parent: the parent passes a function and the child calls it.\nTwo children need the same data: move the state to the shared parent (lifting state up).\nProp drilling is passing props through many levels. Fix it with composition, Context or a store.',
      },
      {
        title: 'Default props and communication',
        trick: 'Data flows down like water, events go up like bubbles.',
        table: 'From and to | Way\nParent to child | Props\nChild to parent | A function in props\nBrothers | State in the shared parent\nFar away | Context or a store',
        lang: 'javascript',
        code: `function Button({ label = 'Save', onClick, ...rest }) {
  return <button onClick={onClick} {...rest}>{label}</button>
}`,
        a: 'TypeScript checks props while you write. PropTypes are old, and React 19 ignores them.',
      },
    ],
  },
  {
    topic: 'Updating state',
    notes: [
      {
        title: 'Updating state',
        trick: 'Do not paint over the old photo, take a new one. New depends on old? Use the function form.',
        lang: 'javascript',
        code: `setCount((c) => c + 1)
setItems([...items, newItem])                                         // add
setItems(items.filter((i) => i.id !== id))                            // remove
setItems(items.map((i) => (i.id === id ? { ...i, done: true } : i)))  // change
setUser({ ...user, address: { ...user.address, city: 'Kochi' } })     // nested`,
        a: 'Never change state directly. React compares references, so it needs a new object.\nUse the function form when the new value depends on the old one.\nDo not save what you can calculate from other state.',
      },
      {
        title: 'Derived state and immutability',
        trick: 'If you can calculate it, do not store it. Your age comes from your birthday.',
        a: 'Derived state: calculate it during render, do not save it: const total = items.length.\nTwo copies of the same data become different sooner or later.\nAdd at the top: setItems([newItem, ...items]). Toggle: map and change one item.\nReact checks with Object.is. The same object means no new render.',
      },
    ],
  },
  {
    topic: 'Events',
    notes: [
      {
        title: 'Events',
        trick: 'onClick={save} = give the phone number. onClick={save()} = call right now. Give the number.',
        a: 'Pass the function, do not call it: onClick={save}. With arguments: onClick={() => remove(id)}.\ne.target is the element that was clicked. e.currentTarget is the element with the handler.\nReact gives a SyntheticEvent: the same in all browsers.',
      },
      {
        title: 'SyntheticEvent and bubbling',
        trick: 'preventDefault = stop the browser. stopPropagation = stop the bubbles.',
        a: 'e.preventDefault() stops the form from loading the page again.\ne.stopPropagation() stops the click from reaching the parent.\nReact listens at the root of the app and sends the event to your component.',
      },
    ],
  },
  {
    topic: 'Lists & conditional rendering',
    notes: [
      {
        title: 'Lists, keys and conditions',
        trick: 'A key is a name badge. An index is only a seat number: when people change seats, you mix them up.',
        lang: 'javascript',
        code: `{posts.map((post) => <li key={post.id}>{post.title}</li>)}
{isOpen && <Menu />}
{user ? <Profile /> : <Login />}`,
        a: 'A key tells React which item is which. Use a stable id.\nThe index as key gives wrong inputs and state when the list changes order.',
        tip: '{count && <List />} shows 0 when count is 0. Write count > 0.',
      },
    ],
  },
  {
    topic: 'Forms & inputs',
    notes: [
      {
        title: 'Controlled or uncontrolled input?',
        trick: 'Controlled = React holds the steering wheel. Uncontrolled = the DOM drives, and you ask at the end with a ref.',
        table: 'Point | Controlled | Uncontrolled\nValue is in | React state | The DOM\nProps | value and onChange | defaultValue and ref\nGood for | Live validation | Simple forms, file inputs',
        a: 'One handler for many inputs: setForm({ ...form, [e.target.name]: e.target.value }).\nReact Hook Form is good for large forms: fewer renders and built-in validation.',
      },
      {
        title: 'Select, checkbox, validation and dependent lists',
        trick: 'Text has value, checkbox has checked. "default..." = only the first value.',
        table: 'Input | Props\nText, textarea | value and onChange\nCheckbox | checked and e.target.checked\nRadio | checked={value === "a"}\nSelect | value on the select tag\nFirst value only | defaultValue, defaultChecked',
        table2: 'Validate | Good | Bad\nWhile typing | Fast help | Can disturb\nOn blur | After the field is finished | A bit later\nOn submit | Simple | Late',
        lang: 'javascript',
        code: `const { register, handleSubmit, formState: { errors } } = useForm()
<input {...register('email', { required: 'Email is needed' })} />
{errors.email && <p role="alert">{errors.email.message}</p>}`,
        a: 'Often used: check on blur, then again while typing when there is an error.\nCharacter counter: text.length / 200. City list: filter by the country, and clear the city when the country changes.',
      },
    ],
  },
  {
    topic: 'Styling & assets',
    notes: [
      {
        title: 'Styles and images',
        trick: 'Inline = for changing values. Modules = private names. Tailwind = ready bricks.',
        table: 'Way | Good | Bad\nInline style | Values that change | No hover, no media query\nCSS Modules | Local class names | More files\nTailwind | Fast, same look | Long class lists',
        lang: 'javascript',
        code: `import logo from './logo.png'              // Vite gives the address
<img src={logo} alt="Logo" />
<div className={isActive ? 'tab active' : 'tab'} style={{ width: percent + '%' }} />`,
        a: 'Files in the public folder keep their name and are used with /file.png.',
      },
    ],
  },
  {
    topic: 'Hooks: overview & rules',
    notes: [
      {
        title: 'Rules of hooks',
        trick: '"Top level, React only." Hooks are like seat numbers: always the same order.',
        a: 'Call hooks only at the top level: not in if, loops or after a return.\nCall them only in components or custom hooks.\nReact knows hooks by their order. use() is the exception: it can be inside if.',
      },
      {
        title: 'Which hook?',
        trick: 'Memo = value, Callback = function, Ref = silent box, Effect = outside world, Reducer = many actions.',
        table: 'Hook | Job\nuseState | Simple state\nuseReducer | State with many actions\nuseEffect | Work with something outside React\nuseLayoutEffect | The same, before the screen is painted\nuseRef | Keep a value or a DOM element, no render\nuseMemo | Remember a result\nuseCallback | Remember a function\nuseContext | Read shared data\nuseId | Unique id for labels\nuseTransition | Mark an update as not urgent\nuseDeferredValue | A later copy of a value',
      },
    ],
  },
  {
    topic: 'Hooks: useState & useReducer',
    notes: [
      {
        title: 'useState or useReducer?',
        trick: 'One light switch: useState. A control panel with many buttons: useReducer.',
        lang: 'javascript',
        code: `const [data, setData] = useState(() => readBigFile())   // lazy: runs only once

function reducer(state, action) {
  switch (action.type) {
    case 'add': return { ...state, count: state.count + 1 }
    case 'reset': return { count: 0 }
    default: throw new Error('Unknown action')
  }
}
const [state, dispatch] = useReducer(reducer, { count: 0 })`,
        a: 'useState: simple and independent values.\nuseReducer: several values that change together, many actions, and logic that is easy to test.',
      },
    ],
  },
  {
    topic: 'Hooks: effects',
    notes: [
      {
        title: 'useEffect',
        trick: 'No array = always. [] = once. [id] = when id changes. Cleanup = turn off the light when you leave the room.',
        table: 'Dependencies | Runs\nNone | After every render\n[] | After the first render\n[id] | First, and when id changes',
        lang: 'javascript',
        code: `useEffect(() => {
  const controller = new AbortController()
  fetch('https://jsonplaceholder.typicode.com/posts/' + id, { signal: controller.signal })
    .then((r) => r.json())
    .then(setPost)
    .catch((e) => { if (e.name !== 'AbortError') setError(e) })
  return () => controller.abort()   // cleanup
}, [id])`,
        a: 'Cleanup runs before the next effect and when the component is removed.\nIn StrictMode, effects run twice in development to find missing cleanup.',
        tip: 'You do not need an effect to calculate a value or to handle a click.',
      },
      {
        title: 'Stale closure',
        trick: 'A stale closure is an old photo: it shows the count from the day it was taken. (c) => c + 1 asks for today\'s number.',
        a: 'A function remembers the values of its own render. A setInterval in an effect with [] always sees the first count.\nFix it with setCount((c) => c + 1), the right dependencies, or a ref.\nuseEffectEvent reads the newest values without being a dependency.',
      },
      {
        title: 'Other effect hooks and lifecycle',
        trick: 'Mount = move in, update = live there, unmount = move out and clean. useLayoutEffect = before the guests (the paint) come.',
        table: 'Class method | Hook\ncomponentDidMount | useEffect with []\ncomponentDidUpdate | useEffect with dependencies\ncomponentWillUnmount | The cleanup function',
        table2: 'Hook | Runs\nuseEffect | After the screen is painted\nuseLayoutEffect | Before painting: for measuring\nuseInsertionEffect | Before layout: only for CSS-in-JS libraries',
        a: 'Common mistakes: missing dependencies, no cleanup, an object as dependency (endless loop), async directly on the effect.\nuseEffect runs work. useCallback only remembers a function.\nSave three states for a fetch: data, loading and error.',
      },
    ],
  },
  {
    topic: 'Hooks: refs',
    notes: [
      {
        title: 'Refs',
        trick: 'A ref is a pocket: you can put things in, and nobody notices (no render).',
        a: 'A ref keeps a value between renders. Changing ref.current does not render again.\nUses: focus an input, keep a timer id, measure an element.\nIn React 19, ref is a normal prop. Before, you needed forwardRef.\nuseImperativeHandle limits what the parent can do with the ref.',
      },
      {
        title: 'Ref callbacks and refs in React 19',
        trick: 'ref as a function = the doorbell: it rings when the element comes, and the cleanup runs when it goes.',
        lang: 'javascript',
        code: `function MyInput({ ref, ...props }) {        // React 19: ref is a normal prop
  return <input ref={ref} {...props} />
}
<div ref={(node) => {                        // ref callback: gets the DOM element
  const o = new ResizeObserver(measure)
  o.observe(node)
  return () => o.disconnect()                // cleanup, since React 19
}} />`,
      },
    ],
  },
  {
    topic: 'Hooks: memo & performance hooks',
    notes: [
      {
        title: 'useMemo, useCallback and React.memo',
        trick: 'useMemo saves the cake. useCallback saves the recipe. React.memo skips cooking if the order is the same.',
        table: 'Tool | Remembers | Use it when\nuseMemo | A value | The calculation is slow\nuseCallback | A function | You pass it to a memo component or an effect\nReact.memo | A component result | Same props, slow render',
        a: 'React.memo compares props in a shallow way. A new object or function in each render breaks it.',
        tip: 'Measure first. The React Compiler can do this work for you.',
      },
      {
        title: 'useTransition or useDeferredValue?',
        trick: 'Transition: you own the setter. Deferred: you only got the value. Both mean "this can wait".',
        table: 'Tool | Use it when\nuseTransition | You have the setter, and want isPending\nstartTransition | The same outside a component, no isPending\nuseDeferredValue | You only have the value, for example from props',
        a: 'Both keep typing fast while a slow list is updated.\nuseCallback with [] keeps the function of the first render, so it sees old values.',
      },
    ],
  },
  {
    topic: 'Custom hooks',
    notes: [
      {
        title: 'Custom hooks',
        trick: 'A custom hook shares the recipe, not the cake: each component bakes its own state.',
        lang: 'javascript',
        code: `function useToggle(start = false) {
  const [on, setOn] = useState(start)
  const toggle = useCallback(() => setOn((v) => !v), [])
  return [on, toggle]
}`,
        a: 'The name starts with use. It shares logic, not state: each component has its own state.\nCustom hooks replaced most HOCs and render props.',
      },
      {
        title: 'useLocalStorage and click outside',
        trick: 'An HOC wraps like gift paper. A hook is an ingredient inside. No extra layer.',
        lang: 'javascript',
        code: `function useLocalStorage(key, start) {
  const [value, setValue] = useState(() => JSON.parse(localStorage.getItem(key)) ?? start)
  useEffect(() => localStorage.setItem(key, JSON.stringify(value)), [key, value])
  return [value, setValue]
}
function useClickOutside(ref, onOutside) {
  useEffect(() => {
    const check = (e) => { if (!ref.current?.contains(e.target)) onOutside() }
    document.addEventListener('mousedown', check)
    return () => document.removeEventListener('mousedown', check)
  }, [ref, onOutside])
}`,
        a: 'useDebugValue shows a label for your hook in React DevTools.\nAn HOC wraps a component and adds props. A hook is simpler and has no extra level.',
      },
    ],
  },
  {
    topic: 'Context & state management',
    notes: [
      {
        title: 'Context, Redux, Zustand or TanStack Query?',
        trick: 'One room: useState. Rarely changes: Context. Big and strict: Redux. Small and quick: Zustand. From a server: TanStack Query.',
        table: 'Tool | Best for\nuseState | One component\nContext | Data that changes rarely: theme, user, language\nRedux Toolkit | Large apps, clear rules, DevTools\nZustand | Small global store, very little code\nTanStack Query | Data from the server: cache, loading, refetch',
        a: 'Client state belongs to the browser. Server state belongs to the server, and your copy can be old.',
        tip: 'When a context value changes, every component that reads it renders again.',
      },
      {
        title: 'Global store with Context',
        trick: 'Context = a loudspeaker: everyone who listens hears every change. Selectors = headphones, only your channel.',
        lang: 'javascript',
        code: `const Store = createContext(null)
function Provider({ children }) {
  const value = useReducer(reducer, { count: 0 })
  return <Store value={value}>{children}</Store>     // before React 19: Store.Provider
}
const [state, dispatch] = useContext(Store)`,
        a: 'Good for small apps. Redux has DevTools, middleware and selectors, so fewer renders.\nuseSyncExternalStore connects React to a store outside React. Libraries such as Zustand use it.',
      },
    ],
  },
  {
    topic: 'Redux, Zustand & data fetching',
    notes: [
      {
        title: 'Redux Toolkit flow',
        trick: '"UI Dispatches, Reducer Reduces, Selector Shows." Immer = a safe copy that you may write on.',
        lang: 'javascript',
        code: `const counterSlice = createSlice({
  name: 'counter',
  initialState: { value: 0 },
  reducers: { add: (state, action) => { state.value += action.payload } },
})
const store = configureStore({ reducer: { counter: counterSlice.reducer } })
// in a component
const value = useSelector((s) => s.counter.value)
const dispatch = useDispatch()
dispatch(counterSlice.actions.add(5))`,
        a: 'Flow: UI dispatches an action, the reducer makes new state, useSelector updates the UI.\nYou can write "state.value += 1" because Immer makes a safe copy.\ncreateAsyncThunk is for API calls. RTK Query adds caching: tags tell it what to load again.',
      },
      {
        title: 'TanStack Query',
        trick: 'staleTime = how long the milk is fresh. gcTime = when the forgotten milk is thrown out. invalidate = "buy new milk".',
        lang: 'javascript',
        code: `const { data, isPending, error } = useQuery({
  queryKey: ['posts'],
  queryFn: () => fetch('https://jsonplaceholder.typicode.com/posts').then((r) => r.json()),
  staleTime: 60_000,
})`,
        a: 'staleTime: how long the data is fresh. gcTime: how long unused data stays in memory.\nAfter useMutation, call invalidateQueries to load the list again.',
      },
      {
        title: 'Redux words',
        trick: 'Redux = a bank. Action = the form, reducer = the clerk, store = the safe, middleware = the guard between.',
        table: 'Word | Meaning\nStore | Holds the whole state\nAction | Object that says what happened: { type, payload }\nReducer | Function: old state and action give the new state\nMiddleware | Runs between dispatch and reducer: logs, async\nconfigureStore | Makes the store with DevTools and thunk ready\ncreateSlice | Makes actions and reducer together\ncreateReducer | Only the reducer\nuseSelector | Reads, and renders when this part changes\nuseDispatch | Sends actions',
        a: 'Fewer renders: select small values, and use createSelector for calculated lists.',
      },
      {
        title: 'createAsyncThunk and RTK Query',
        trick: 'createAsyncThunk = you write three states: pending, fulfilled, rejected. RTK Query = it writes them for you.',
        lang: 'javascript',
        code: `const fetchPosts = createAsyncThunk('posts/get', async () => {
  const res = await fetch('https://jsonplaceholder.typicode.com/posts')
  return res.json()
})   // pending, fulfilled, rejected: handle them in extraReducers

const api = createApi({
  baseQuery: fetchBaseQuery({ baseUrl: 'https://jsonplaceholder.typicode.com' }),
  tagTypes: ['Post'],
  endpoints: (b) => ({
    getPosts: b.query({ query: () => '/posts', providesTags: ['Post'] }),
    addPost: b.mutation({
      query: (body) => ({ url: '/posts', method: 'POST', body }),
      invalidatesTags: ['Post'],        // loads the list again
    }),
  }),
})`,
        a: 'RTK Query makes hooks for you: useGetPostsQuery and useAddPostMutation.\nUse it when the app already has Redux. TanStack Query works without Redux.',
      },
      {
        title: 'Zustand',
        trick: 'Zustand is German for "state". One hook, no provider, done.',
        lang: 'javascript',
        code: `const useStore = create((set) => ({
  filter: 'all',
  setFilter: (filter) => set({ filter }),
}))
const filter = useStore((s) => s.filter)   // renders only when filter changes`,
        a: 'No provider and no reducers are needed.\nGood team: Zustand for client state (filter, modal) and TanStack Query for server state (posts).\nMany projects choose this because it is less code than Redux.',
      },
      {
        title: 'useMutation',
        trick: 'useQuery reads, useMutation writes. After writing, invalidate. The key = address of the data, with every variable in it.',
        lang: 'javascript',
        code: `const queryClient = useQueryClient()
const { mutate, isPending } = useMutation({
  mutationFn: (post) => fetch('https://jsonplaceholder.typicode.com/posts', {
    method: 'POST', body: JSON.stringify(post), headers: { 'Content-Type': 'application/json' },
  }),
  onSuccess: () => queryClient.invalidateQueries({ queryKey: ['posts'] }),
})`,
        a: 'queryKey is the name in the cache. Put every variable of the request in it: ["posts", page].\nTanStack Query also loads again when the window gets focus, and retries after an error.',
      },
    ],
  },
  {
    topic: 'Rendering & reconciliation',
    notes: [
      {
        title: 'How React renders',
        trick: 'Render = think. Commit = do. The browser paints after that.',
        a: '1. Render phase: React calls your components and compares the result.\n2. Commit phase: React changes the DOM, then runs effects.\nA component renders when its state changes, its parent renders, or its context changes.\nReconciliation is the comparing. A different element type makes a new tree. Keys match the list items.\nFiber is the engine that can stop, continue and order the work.\nBatching: several state updates give one render.',
      },
      {
        title: 'flushSync, keys and concurrent rendering',
        trick: 'A new key = a new person: the old memory (state) is gone. flushSync = "now, not later".',
        a: 'flushSync updates the DOM at once, without batching. Use it rarely, for example before scrolling.\nA new key makes React create the component again. This resets its state.\nConcurrent rendering: React can pause a slow render for something urgent, such as typing.\nNeedless renders: new objects in props, state too high in the tree, one large context.',
      },
    ],
  },
  {
    topic: 'Performance',
    notes: [
      {
        title: 'How to make React faster',
        trick: '"Less, Later, Lazy": render less, load later, show only what you see. But measure first.',
        a: 'Keep state close to where it is used.\nLoad pages only when needed with React.lazy and Suspense.\nShow only the visible rows of long lists (virtualization).\nDebounce search. Use useTransition for slow updates.\nFind the slow part first with the Profiler in React DevTools.',
      },
      {
        title: 'memo, lazy loading and debounced search',
        trick: 'memo = component, useMemo = value, useCallback = function. A new {} in props breaks memo each time.',
        lang: 'javascript',
        code: `const Row = memo(function Row({ item, onPick }) { return <li onClick={() => onPick(item.id)}>{item.name}</li> })

const Chart = lazy(() => import('./Chart'))
<Suspense fallback={<p>Loading...</p>}><Chart /></Suspense>

useEffect(() => {
  const t = setTimeout(() => setQuery(text), 300)
  return () => clearTimeout(t)
}, [text])`,
        a: 'memo is for components, useMemo for values, useCallback for functions.\nPureComponent is the class version of memo.\nmemo does not help when you pass style={{}} or an inline function.',
      },
    ],
  },
  {
    topic: 'Component patterns',
    notes: [
      {
        title: 'Patterns',
        trick: 'Compound = a team. HOC = a wrapper. Portal = a door to another place in the DOM. Error boundary = an airbag.',
        table: 'Pattern | Idea\nCompound components | Parts that work together: Tabs and Tab\nRender props | Pass a function that returns UI\nHOC | A function that wraps a component\nError boundary | Shows a fallback when a child fails\nPortal | Shows a modal outside the parent in the DOM',
        a: 'Error boundaries do not catch errors in event handlers or async code.',
      },
      {
        title: 'Children helpers and error boundary',
        trick: 'Error boundary: getDerived = show the fallback, didCatch = report it. Still only classes can do this.',
        a: 'cloneElement copies an element with new props. isValidElement checks if something is an element. Today Context or props are clearer.\nAn error boundary is a class with getDerivedStateFromError and componentDidCatch. Many projects use react-error-boundary.\nA portal: createPortal(<Modal />, document.body). Events still bubble to the React parent.',
      },
    ],
  },
  {
    topic: 'Error monitoring & tracking',
    notes: [
      {
        title: 'Sentry',
        trick: 'Error boundary = airbag for the user. Sentry = the black box for the developer.',
        lang: 'javascript',
        code: `Sentry.init({
  dsn: import.meta.env.VITE_SENTRY_DSN,
  integrations: [Sentry.browserTracingIntegration()],
  tracesSampleRate: 0.1,      // 10% of the page loads, for speed data
})`,
        a: 'An error boundary shows a message to the user. Sentry tells you that the error happened.\nIt records the error, the browser, the version and the steps before.\nUpload source maps, so you see your real code. Do not send personal data.',
      },
    ],
  },
  {
    topic: 'Accessibility & security',
    notes: [
      {
        title: 'Security and accessibility',
        trick: '"dangerously" is in the name: clean the HTML first. VITE_ variables are public, like a postcard.',
        a: 'React escapes text, so XSS is hard. dangerouslySetInnerHTML is the exception: clean the HTML first.\nUse real buttons and labels, alt text, and a focus that you can see.\nA modal needs focus inside, Escape to close, and focus back to the button.\nVariables that start with VITE_ are public. Do not put secrets there.',
      },
    ],
  },
  {
    topic: 'Authentication, authorization & interceptors',
    notes: [
      {
        title: 'Routing and login',
        trick: 'Outlet = the socket where the child page is plugged in. Protected route = a doorman, but the real lock is on the server.',
        a: 'Routes connects a path to a component. Outlet shows the child route. useParams reads :id.\nA protected route sends users without login to /login. The server must check the rights too.\nAn interceptor adds the token to each request, and can refresh it after a 401.\nAuthentication: who are you? Authorization: what may you do?',
      },
      {
        title: 'Token, interceptor and refresh',
        trick: 'Access token = a day ticket. Refresh token = the pass to get a new one. 401 together: one person goes, the others wait.',
        lang: 'javascript',
        code: `api.interceptors.request.use((config) => {
  config.headers.Authorization = \`Bearer \${getToken()}\`
  return config
})
api.interceptors.response.use((res) => res, async (error) => {
  const original = error.config
  if (error.response?.status === 401 && !original._retry) {
    original._retry = true            // only one try
    await refreshToken()
    return api(original)
  }
  throw error
})`,
        a: 'JWT flow: log in, get a short access token, keep the refresh token in an HttpOnly cookie.\nIf many requests get 401 together, refresh once and let the others wait.\nHide buttons by role for comfort, but the server must check every request.',
      },
    ],
  },
  {
    topic: 'React 18, React 19 & server',
    notes: [
      {
        title: 'React 18 and React 19',
        trick: '18 = smoother (batching, transitions). 19 = forms and Actions. useOptimistic = smile before the answer comes.',
        table: 'Version | New\n18 | createRoot, automatic batching, useTransition, Suspense on the server\n19 | Actions, useActionState, useFormStatus, useOptimistic, use(), ref as a prop',
        a: 'useOptimistic shows the expected result before the server answers.\nuse() reads a promise or a context.',
      },
      {
        title: 'CSR, SSR, SSG and Server Components',
        trick: 'CSR = cook at the table. SSR = cook when ordered. SSG = meals cooked in the morning.\nHydration = add water: dry HTML becomes alive.',
        table: 'Way | HTML is made | Good for\nCSR | In the browser | Dashboards behind a login\nSSR | On the server for each request | Fresh data and SEO\nSSG | When you build | Blogs, docs',
        a: 'Hydration: React adds events to HTML that came from the server.\nServer Components run only on the server and send no JavaScript. They cannot use state or events.\n"use client" starts a client part. Next.js has all this. Vite is good for a simple SPA.',
      },
      {
        title: 'Actions, upgrade and roots',
        trick: 'createRoot = empty land. hydrateRoot = the house is there, turn on the electricity.',
        table: 'Word | Meaning\nuseFormStatus | The button inside a form knows that it is sending\nServer Function | "use server": the client calls a function on the server\ncreateRoot | Starts a client app\nhydrateRoot | Starts with HTML from the server\nSmaller 19 changes | Context without .Provider, title tag in components, ref cleanup',
        lang: 'javascript',
        code: `const [error, formAction, isPending] = useActionState(async (old, formData) => {
  const res = await savePost(formData.get('title'))
  return res.ok ? null : 'Could not save'
}, null)
<form action={formAction}><input name="title" /><button disabled={isPending}>Save</button></form>`,
        a: 'Upgrade to 19: go to 18.3 first and fix the warnings. Removed: ReactDOM.render, string refs, propTypes check.',
      },
    ],
  },
  {
    topic: 'Routing & tooling',
    notes: [
      {
        title: 'React Router and environment variables',
        trick: 'Link = walk inside the house. a href = go out and come in again (reload). useNavigate = code walks for you.',
        lang: 'javascript',
        code: `<Routes>
  <Route path="/" element={<Layout />}>
    <Route index element={<Home />} />
    <Route path="posts/:id" element={<Post />} />
    <Route path="*" element={<NotFound />} />
  </Route>
</Routes>`,
        a: 'Layout shows <Outlet /> where the child page goes.\nuseNavigate moves from code. Link does not load the page again.\nVite reads .env files: import.meta.env.VITE_API_URL. .env.production is for the build.',
      },
    ],
  },
  {
    topic: 'Testing',
    notes: [
      {
        title: 'React Testing Library',
        trick: 'get = must be here now. query = quietly gives null. find = waits, returns a promise.',
        table: 'Query | If not found | Use it for\ngetBy | Error | Something that is there now\nqueryBy | null | Checking that it is not there\nfindBy | Waits, then error | Something that comes later',
        lang: 'javascript',
        code: `render(<Counter />)
await userEvent.click(screen.getByRole('button', { name: /add/i }))
expect(screen.getByText('1')).toBeInTheDocument()`,
        a: 'Test what the user sees, not the inner state. getByRole is the best query.\nMSW answers network requests in tests, so your fetch code stays real.',
      },
      {
        title: 'What and how to test',
        trick: 'Test like a user: look, click, check. Never look inside the state.',
        table: 'Need | Use\nRunner for Vite projects | Vitest with jsdom\nTyping and clicking | userEvent.type, userEvent.click\nFake function | vi.fn()\nFake module | vi.mock("./api")\nHook | renderHook and act\nRedux or Context | Render inside the Provider, with a fresh store\nAPI data | MSW, then findByText\nSnapshot | Only for small, stable output',
        a: 'getAllBy is for several elements. Test loading, success and error.\nMost tests: components with their children. Few: end-to-end with Playwright.\nFor your own projects, tell one real example with the tool and the bug that the test found.',
      },
    ],
  },
  {
    topic: 'Coding tasks',
    notes: [
      {
        title: 'Common coding tasks',
        trick: 'Timer: id in a ref, clear in cleanup. Search: wait, then fetch. Filter: save the word, calculate the list.',
        table: 'Task | Key idea\nStopwatch | Interval id in a ref, clear it in cleanup\nDebounced search | setTimeout in an effect, clear it in cleanup\nPagination | slice((page - 1) * size, page * size)\nTodo filter | Save the filter name, calculate the list\nUndo and redo | past, present and future arrays\nStar rating | Two states: rating and hover\nOTP input | Array of refs, move the focus',
      },
      {
        title: 'List with search, filter and sort',
        trick: 'Save the three questions (search, filter, sort), never the answer. Filter first, sort after, on a copy.',
        lang: 'javascript',
        code: `const shown = posts
  .filter((p) => p.title.includes(search))
  .filter((p) => userId === 'all' || p.userId === userId)
  .toSorted((a, b) => a.title.localeCompare(b.title))`,
        a: 'Save only search, filter and sort in state. Calculate the list during render.\nStopwatch: save the start time, and use Date.now() for the exact time.\nOTP: one letter for each input, go to the next field, back with Backspace, and split the pasted text.',
      },
    ],
  },
]
