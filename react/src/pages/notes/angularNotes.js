// Short notes for Angular. Shown by pages/ShortNotes.jsx; the format is explained in components/Note.jsx.
// The sub-topics are the same as on the interview page (checked by scripts/topics/notes_check.mjs).
export const sections = [
  {
    topic: 'Getting started',
    notes: [
      {
        title: 'What is Angular?',
        trick: 'React = an engine, you choose the other parts. Angular = a full car with everything inside.',
        table: 'Point | Angular | React\nType | Framework | Library\nLanguage | TypeScript | JavaScript or TypeScript\nTemplate | HTML with Angular syntax | JSX\nDependency injection | Built in | No',
        a: 'Angular is a full framework from Google, written in TypeScript. Router, forms, HTTP and testing are included.\nCLI: ng new, ng serve, ng generate component, ng build, ng test, ng update.',
      },
      {
        title: 'Standalone component',
        trick: 'Standalone = a self-made person: brings its own imports, needs no NgModule.',
        lang: 'typescript',
        code: `@Component({
  selector: 'app-hello',
  imports: [DatePipe],
  template: \`<h1>Hello {{ name() }}</h1> {{ today | date }}\`,
})
export class Hello {
  name = input('Anu')
  today = new Date()
}`,
        a: 'Standalone is the default: a component imports what it needs. No NgModule is needed.\nThe app starts in main.ts with bootstrapApplication(App, appConfig).',
      },
      {
        title: 'Project structure and NgModule',
        trick: 'main starts, config provides, routes lead. "Start, Supply, Street."',
        table: 'File | Job\nsrc/main.ts | Starts the app\napp.config.ts | Providers: router, HTTP\napp.routes.ts | The routes\nangular.json | Build settings',
        a: 'An NgModule is the older way to group components. Standalone components need less code.',
      },
    ],
  },
  {
    topic: 'Components & templates',
    notes: [
      {
        title: 'Lifecycle hooks',
        trick: 'Constructor = born, Changes = gifts arrive, Init = ready to work, AfterView = the room is built, Destroy = clean up.',
        table: 'Hook | When\nconstructor | The class is created; inputs are not ready\nngOnChanges | An input changed\nngOnInit | Once, inputs are ready: load data here\nngAfterViewInit | The view and its children are ready\nngOnDestroy | Clean up',
        a: 'With signal inputs, computed() and effect() often replace ngOnChanges.',
        tip: 'Constructor is for inject(). ngOnInit is for start work.',
      },
      {
        title: 'Content projection and queries',
        trick: 'ng-content = a hole that the parent fills. view = my own template, content = what I got from outside.\nng-container = an invisible bag.',
        a: 'ng-content shows content that the parent puts between the tags (like children in React).\nviewChild() finds an element in your own template. contentChild() finds projected content.\nng-template is not shown until you use it. ng-container groups without an extra element.\nStyles are local to the component by default (emulated encapsulation).',
      },
      {
        title: 'Host, @let and dynamic components',
        trick: 'host = myself. @let = a small note in the template. ngTemplateOutlet = a place to show a template.',
        table: 'Need | Use\nClass or event on the element itself | host: { "(click)": "open()" }; older: @HostListener, @HostBinding\nA variable in the template | @let total = price() * 2;\nShow a template | ngTemplateOutlet\nCreate a component from code | ViewContainerRef.createComponent(Dialog) or ngComponentOutlet\nStyles without limits | encapsulation: ViewEncapsulation.None\nReal shadow DOM | ViewEncapsulation.ShadowDom',
        a: '@Component has: selector, template or templateUrl, styles, imports, changeDetection.',
      },
    ],
  },
  {
    topic: 'Data binding',
    notes: [
      {
        title: 'Data binding',
        trick: '[ ] = goes in. ( ) = comes out. [( )] = a banana in a box: both ways.',
        table: 'Syntax | Name | Direction\n{{ value }} | Interpolation | Class to page\n[src]="url" | Property binding | Class to page\n(click)="save()" | Event binding | Page to class\n[(ngModel)]="name" | Two-way | Both',
        a: '#box in a template is a reference variable to that element.',
        tip: 'Banana in a box: [( )] is a property binding plus an event binding.',
      },
    ],
  },
  {
    topic: 'Control flow & directives',
    notes: [
      {
        title: '@if, @for and @switch',
        trick: 'track = the name badge of each item. Without it Angular mixes people up.',
        lang: 'xml',
        code: `@if (user(); as u) { <p>{{ u.name }}</p> } @else { <p>Log in</p> }

@for (post of posts(); track post.id) {
  <li>{{ $index + 1 }}. {{ post.title }}</li>
} @empty { <li>No posts</li> }`,
        a: 'They replace *ngIf, *ngFor and ngSwitch.\ntrack is required. It tells Angular which item is which, so it can reuse the DOM.',
      },
      {
        title: 'Directives',
        trick: 'Component = with a face (template). Attribute = a new dress. Structural = adds or removes the person.',
        table: 'Kind | What it does | Example\nComponent | Has a template | app-card\nAttribute | Changes look or behaviour | ngClass, your own highlight\nStructural | Adds or removes elements | *ngIf',
        a: 'For one class use [class.active]="isActive()", for one style [style.width.px]="w()". ngStyle sets several styles. A class binding is often enough without ngClass.',
      },
      {
        title: 'Your own directive',
        trick: 'A directive is a sticker: put it on any element and the element learns something new.',
        lang: 'typescript',
        code: `@Directive({
  selector: '[appHighlight]',
  host: { '[style.background]': 'color()', '(mouseenter)': 'on.set(true)', '(mouseleave)': 'on.set(false)' },
})
export class Highlight {
  on = signal(false)
  color = computed(() => (this.on() ? 'yellow' : ''))
}`,
        a: 'Use it as an attribute: <p appHighlight>. Add it to the imports of the component.',
      },
    ],
  },
  {
    topic: 'Component communication',
    notes: [
      {
        title: 'How components talk',
        trick: 'input = in, output = out, model = both. Strangers talk through a service.',
        table: 'Direction | Tool\nParent to child | input()\nChild to parent | output() and emit()\nBoth ways | model()\nNot related | A shared service with a signal or Subject',
        a: 'Older code uses @Input and @Output.',
      },
      {
        title: 'input, output and model',
        trick: 'input() you read, output() you emit, model() you do both. All reads have ( ).',
        lang: 'typescript',
        code: `export class Child {
  name = input.required<string>()
  open = model(false)                 // parent: [(open)]="isOpen"
  saved = output<number>()            // parent: (saved)="onSaved($event)"
  save() { this.saved.emit(1) }
}`,
      },
    ],
  },
  {
    topic: 'Pipes',
    notes: [
      {
        title: 'Pipes',
        trick: 'A pipe is a water filter: data goes in, nice data comes out. Pure = works only when new water comes.',
        a: 'Pipes change how a value is shown: date, currency, uppercase, json, async.\nA pure pipe runs only when its input changes. An impure pipe runs in every check, so it is slow.\nThe async pipe subscribes, shows the value and unsubscribes by itself.',
      },
      {
        title: 'Write your own pipe',
        trick: '@Pipe gives the name, transform() does the work. Value first, then the extras after the colon.',
        lang: 'typescript',
        code: `@Pipe({ name: 'initials' })
export class InitialsPipe implements PipeTransform {
  transform(name: string) {
    return name.split(' ').map((w) => w[0]).join('').toUpperCase()
  }
}
// {{ 'Anu Mathew' | initials }}  ->  AM`,
        a: 'Pipes with values: {{ today | date: \'dd MMM yyyy\' }}, {{ price | currency: \'INR\' }}.',
      },
    ],
  },
  {
    topic: 'Services & dependency injection',
    notes: [
      {
        title: 'Dependency injection',
        trick: 'DI = a restaurant: you order, you do not cook. root = one kitchen for the whole app.',
        table: 'Provider | Gives\nuseClass | Another class\nuseValue | A fixed value\nuseFactory | The result of a function\nuseExisting | Another name for the same object',
        lang: 'typescript',
        code: `@Injectable({ providedIn: 'root' })
export class PostService {
  private http = inject(HttpClient)
  getAll() {
    return this.http.get<Post[]>('https://jsonplaceholder.typicode.com/posts')
  }
}`,
        a: 'A service holds logic and data to share. providedIn: \'root\' gives one object for the whole app.\ninject() works in field values and in functions such as guards.\nAngular looks for a service in the component first, then its parents, then root.\nInjectionToken is used for values that are not classes, such as config.',
      },
      {
        title: 'Injectors, options and app start',
        trick: 'self = only my room. skipSelf = ask the parents. host = up to the house door. optional = no answer is fine.',
        table: 'Option | Looks\noptional | Gives null when nothing is found\nself | Only in this element\nskipSelf | Starts at the parent\nhost | Stops at the host component',
        a: 'A service in the providers of a component gets a new object for each component.\nMulti provider: several values for one token (multi: true).\nprovideAppInitializer(() => inject(Config).load()) runs before the app starts.',
      },
    ],
  },
  {
    topic: 'Signals',
    notes: [
      {
        title: 'Signals',
        trick: 'signal = a cell in Excel. computed = a formula. effect = an alarm when a cell changes.',
        table: 'Tool | Job\nsignal | A value that can change: set, update\ncomputed | A value calculated from signals, cached\neffect | Side work, such as saving to localStorage\nlinkedSignal | Can be changed, and resets when its source changes\nresource, httpResource | Load async data as a signal',
        lang: 'typescript',
        code: `count = signal(0)
double = computed(() => this.count() * 2)
add() { this.count.update((n) => n + 1) }`,
        a: 'Read a signal by calling it: count(). For arrays make a new array, do not use push.',
        tip: 'Do not use effect() to copy one signal to another. Use computed().',
      },
      {
        title: 'Signals or RxJS?',
        trick: 'Signal = a thermometer, always has a value. Observable = a river, things come over time.',
        table: 'Signals | RxJS\nState that the page shows | Events over time\nAlways have a value | May have no value yet\nSimple | Debounce, cancel, retry, combine',
        a: 'toSignal() and toObservable() change one into the other.',
      },
      {
        title: 'Signal helpers',
        trick: 'untracked = look without being seen. linkedSignal = your own choice, until the source resets it.',
        table: 'Tool | Job\nuntracked() | Reads a signal without depending on it\nequal option | Your own check: did the value change?\ninput.required | The parent must give a value\ntransform: booleanAttribute | Changes the input value\nalias | Another name outside',
        lang: 'typescript',
        code: `items = signal<string[]>([])
add(x: string) { this.items.update((list) => [...list, x]) }
posts = httpResource<Post[]>(() => 'https://jsonplaceholder.typicode.com/posts')
// posts.value(), posts.isLoading(), posts.error()`,
      },
    ],
  },
  {
    topic: 'RxJS & observables',
    notes: [
      {
        title: 'Observable, Subject and Promise',
        trick: 'Promise = one letter. Observable = a newspaper subscription. BehaviorSubject = remembers today\'s paper. Replay = gives old papers too.',
        table: 'Type | Behaviour\nPromise | One value, starts at once\nObservable | Many values, starts on subscribe, can be cancelled\nSubject | You send the values; no old value\nBehaviorSubject | Has a current value for new subscribers\nReplaySubject | Gives the last values again',
      },
      {
        title: 'switchMap, mergeMap, concatMap, exhaustMap',
        trick: 'switch = drop the old. merge = all together. concat = a queue. exhaust = "I am busy, go away".',
        table: 'Operator | When a new value comes | Use it for\nswitchMap | Cancels the old one | Search\nmergeMap | Runs together | Independent requests\nconcatMap | Waits for its turn | Saving in order\nexhaustMap | Ignores the new one | Login or submit button',
        lang: 'typescript',
        code: `results$ = this.search.valueChanges.pipe(
  debounceTime(300),
  distinctUntilChanged(),
  switchMap((text) => this.api.find(text ?? '')),
)`,
        a: 'forkJoin waits for all to finish. combineLatest gives a result for each change.',
        tip: 'Search box: debounceTime, distinctUntilChanged, switchMap.',
      },
      {
        title: 'Avoid memory leaks',
        trick: '"Subscribed? Say goodbye." async pipe and takeUntilDestroyed say goodbye for you.',
        a: 'Use the async pipe, toSignal(), or takeUntilDestroyed().\nHttpClient calls finish by themselves, but a long stream such as interval does not.',
      },
      {
        title: 'Create and combine observables',
        trick: 'of = these. from = from a list or promise. interval = every second. timer = one alarm. tap = look, do not change.',
        table: 'Function | Gives\nof(1, 2) | These values\nfrom([1, 2]) | Values of an array or promise\ninterval(1000) | A number every second\ntimer(500) | One value after a time\nmap | Changes each value\nfilter | Keeps some values\ntap | Side work, such as a log\nforkJoin | One result when all are complete\ncombineLatest | Newest of all, at each change\nwithLatestFrom | Adds the newest value of another stream\nzip | Pairs: first with first\nmerge | All values in one stream',
        a: 'Cold: each subscriber starts its own work (HTTP). Hot: all share the same values (clicks, Subject).\nshareReplay(1) makes one HTTP call and gives the result to all.',
      },
    ],
  },
  {
    topic: 'HTTP',
    notes: [
      {
        title: 'HTTP and interceptors',
        trick: 'An HTTP observable is a letter on your desk: nothing is sent until you subscribe. Interceptor = the post office for every letter.',
        lang: 'typescript',
        code: `export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = inject(AuthService).token()
  return next(token ? req.clone({ setHeaders: { Authorization: \`Bearer \${token}\` } }) : req)
}
// app.config.ts
provideHttpClient(withInterceptors([authInterceptor]))`,
        a: 'HttpClient returns an Observable. Nothing is sent before you subscribe.\nInterceptors are for tokens, errors, loading spinners and caching. Use catchError and retry for errors.',
      },
      {
        title: 'Params, errors, retry and cache',
        trick: 'Retry = try again, catchError = plan B, finalize = always at the end, as finally.',
        lang: 'typescript',
        code: `this.http.get<Post[]>('https://jsonplaceholder.typicode.com/posts', { params: { userId: 1 } }).pipe(
  retry({ count: 2, delay: 1000 }),
  catchError((e: HttpErrorResponse) => {
    console.error(e.status)
    return of([])                      // safe value for the page
  }),
)`,
        a: 'Loading interceptor: count up at the start, count down in finalize().\nCache interceptor: save GET answers in a Map and return them with of().',
      },
    ],
  },
  {
    topic: 'Routing',
    notes: [
      {
        title: 'Routing and guards',
        trick: 'Activate = may I enter? Deactivate = may I leave? Resolver = get the food before the guests sit.',
        table: 'Need | Use\nLoad a page later | loadComponent, loadChildren\nBlock a page | CanActivate guard\nWarn about unsaved changes | CanDeactivate guard\nLoad data before the page | Resolver\nShow the page | router-outlet\nGo from code | router.navigate\nRoute param as an input | withComponentInputBinding()\nPage not found | path: "**", at the end',
        a: 'A guard returns true, false or a UrlTree to redirect. The server must check the rights too.',
      },
      {
        title: 'Routes, redirects and preloading',
        trick: 'routerLink = a door, router-outlet = the room. Preload = open the other rooms quietly while the guest is busy.',
        lang: 'typescript',
        code: `export const routes: Routes = [
  { path: '', redirectTo: 'posts', pathMatch: 'full' },
  { path: 'posts', loadComponent: () => import('./posts').then((m) => m.Posts) },
  { path: 'posts/:id', component: PostPage, resolve: { post: postResolver } },
  { path: '**', component: NotFound },
]
// from code
router.navigate(['/posts', 5], { queryParams: { page: 2 } })`,
        a: 'provideRouter(routes) starts the router. In a template use routerLink="/posts" and routerLinkActive.\nRead a parameter: an input with the same name, or ActivatedRoute.\nPreloadAllModules loads lazy pages in the background after the start.',
      },
    ],
  },
  {
    topic: 'Authentication & authorization',
    notes: [
      {
        title: 'Login, role guard and refresh',
        trick: 'authentiCation = Card, who are you? authoriZation = Zone, where may you go?',
        lang: 'typescript',
        code: `@Injectable({ providedIn: 'root' })
export class AuthService {
  user = signal<User | null>(null)
  isLoggedIn = computed(() => this.user() !== null)
}
export const roleGuard: CanActivateFn = (route) => {
  const user = inject(AuthService).user()
  return user?.role === route.data['role'] || inject(Router).createUrlTree(['/login'])
}`,
        a: 'Authentication: who are you? Authorization: what may you do?\nJWT login: send name and password, get a token, keep it in the service, and an interceptor adds it to each request.\nRefresh: the interceptor gets a 401, asks for a new token once, and sends the request again (catchError and switchMap).\nThe guard is only for the page. The server must check the rights too.',
      },
    ],
  },
  {
    topic: 'Forms',
    notes: [
      {
        title: 'Template-driven or reactive forms?',
        trick: 'Template-driven = form lives in HTML, small. Reactive = form lives in code, big.\nset = all fields. patch = a patch on some.',
        table: 'Point | Template-driven | Reactive\nForm is defined in | HTML with ngModel | The class\nGood for | Small forms | Large and dynamic forms\nTesting | Harder | Easier',
        lang: 'typescript',
        code: `form = inject(FormBuilder).nonNullable.group({
  email: ['', [Validators.required, Validators.email]],
  password: ['', Validators.minLength(8)],
})`,
        a: 'setValue needs all fields. patchValue can set some of them.\nFormArray is for a list of fields. Put a cross-field validator on the group.\nControlValueAccessor makes your own component work as a form field.\nSignal Forms are the newer way, based on signals.',
      },
      {
        title: 'Validators, FormArray and typed forms',
        trick: 'Validator: null = no news is good news. Group = a form, Control = one field, Array = a list.',
        table: 'Validator | Returns\nSync | null, or an object with the error\nAsync | An Observable or Promise of the same; for "is this email used?"',
        lang: 'typescript',
        code: `const samePassword: ValidatorFn = (group) =>
  group.get('password')?.value === group.get('confirm')?.value ? null : { mismatch: true }

phones = new FormArray([new FormControl('')])
addPhone() { this.phones.push(new FormControl('')) }`,
        a: 'FormGroup holds the fields, FormControl is one field, FormArray is a list.\nTyped forms know the type of each field. nonNullable gives the first value back after reset().\nShow an error when the field is touched and invalid.\nControlValueAccessor has: writeValue, registerOnChange, registerOnTouched, setDisabledState.',
      },
    ],
  },
  {
    topic: 'Change detection & performance',
    notes: [
      {
        title: 'Change detection and OnPush',
        trick: 'OnPush = "do not wake me, unless something really new comes" (new reference, signal or event).',
        a: 'Change detection checks the templates and updates the DOM.\nZone.js starts a check after events, timers and requests. Zoneless apps use signals instead, and new apps are zoneless since Angular 21.\nOnPush checks a component only when an input gets a new reference, an event happens inside, the async pipe gets a value, or a signal changes.\nmarkForCheck() asks for a check in the next round. detectChanges() checks now.',
      },
      {
        title: 'Faster Angular apps',
        trick: 'Check less (OnPush), draw less (virtual scroll), load later (lazy, @defer).',
        a: 'Use OnPush and signals, track in @for, lazy routes, and virtual scrolling for long lists.\n@defer loads a part of the template later, for example when it is visible.\nNgOptimizedImage loads images in a better way. Do not call slow functions in the template.',
      },
      {
        title: '@defer',
        trick: '@defer = lazy food: cooked only when the guest looks at it (on viewport), touches it, or has time (idle).',
        lang: 'xml',
        code: `@defer (on viewport) {
  <app-chart />
} @placeholder { <p>Chart</p> } @loading { <p>Loading...</p> }`,
        a: 'The code of app-chart is downloaded only when the place becomes visible.\nWith Zone.js, NgZone.runOutsideAngular() runs work such as mouse moves without checks.\nOther triggers: on idle, on interaction, on hover, when condition.',
      },
    ],
  },
  {
    topic: 'State management',
    notes: [
      {
        title: 'State: signals or NgRx?',
        trick: 'Small house: signals. Big city: NgRx. In between: SignalStore.\nNgRx: action = news, reducer = writer, selector = reader, effect = messenger.',
        table: 'App | Use\nSmall and medium | Service with signals\nLarge, many teams | NgRx Store\nIn between | NgRx SignalStore',
        a: 'NgRx flow: component dispatches an action, the reducer makes new state, a selector reads it, effects call the API.',
      },
      {
        title: 'Service with signals',
        trick: 'Private pen, public glass: only the service writes, everyone can read (asReadonly).',
        lang: 'typescript',
        code: `@Injectable({ providedIn: 'root' })
export class CartService {
  private items = signal<Item[]>([])
  readonly list = this.items.asReadonly()
  readonly total = computed(() => this.items().reduce((s, i) => s + i.price, 0))
  add(item: Item) { this.items.update((l) => [...l, item]) }
  remove(id: number) { this.items.update((l) => l.filter((i) => i.id !== id)) }
}`,
        a: 'Only the service can change the list. Components read it.',
      },
    ],
  },
  {
    topic: 'Testing',
    notes: [
      {
        title: 'Testing Angular',
        trick: 'TestBed = a small bed where the component lives for the test. HttpTestingController = a fake server in your hand.',
        lang: 'typescript',
        code: `const fixture = TestBed.createComponent(Counter)
fixture.componentInstance.add()
fixture.detectChanges()
expect(fixture.nativeElement.textContent).toContain('1')`,
        a: 'TestBed creates the component. fixture.componentRef.setInput() sets an input.\nMock a service with { provide: PostService, useValue: fake }.\nHttpTestingController checks requests and gives fake answers. Vitest is the default in new apps.',
      },
      {
        title: 'Test services, timers and outputs',
        trick: 'expectOne = "one letter was sent". flush = "here is the answer".',
        table: 'Need | Use\nHTTP service | provideHttpClient(), provideHttpClientTesting(), expectOne(url).flush(data)\nInput | fixture.componentRef.setInput("name", "Anu")\nOutput | Subscribe to it, or a test host component\ndebounceTime | Fake timers of Vitest, or fakeAsync and tick with zone.js\nJasmine and Karma | The older default; Karma is deprecated\nJest or Vitest | Faster; Vitest is the new default',
        a: 'For your own projects, tell one real example: what you tested and what it found.',
      },
    ],
  },
  {
    topic: 'Advanced',
    notes: [
      {
        title: 'AOT, SSR and security',
        trick: 'AOT = Ahead Of Time, cooked before. JIT = Just In Time, cooked at the table. Hydration = HTML becomes alive.',
        table: 'Word | Meaning\nAOT | Templates are compiled at build time: faster, errors earlier\nJIT | Compiled in the browser\nSSR | HTML is made on the server\nHydration | Angular uses this HTML and adds events\nAngular Elements | Components as web components',
        a: 'Ivy is the compiler and renderer of Angular. It makes small bundles.\nAngular cleans values in the template to stop XSS. bypassSecurityTrustHtml turns this off, so be careful.\nErrorHandler catches errors for the whole app. Keep public settings in environment files, never secrets.',
      },
      {
        title: 'Upgrade, errors and environments',
        trick: 'Climb one step at a time: one major version, ng update, test, next.',
        lang: 'typescript',
        code: `class AppErrorHandler implements ErrorHandler {
  handleError(error: unknown) { console.error('Send to Sentry', error) }
}
// providers: [{ provide: ErrorHandler, useClass: AppErrorHandler }]`,
        a: 'Upgrade one version at a time with ng update. ng generate has schematics to change to standalone, new control flow and inject().\nenvironment.ts files are replaced at build time. For settings that change after the build, load a config.json at the start.',
      },
    ],
  },
  {
    topic: 'Coding round',
    notes: [
      {
        title: 'Angular coding tasks',
        trick: 'List = signal. Total = computed. Search = debounce and switchMap. These three solve most tasks.',
        table: 'Task | Key idea\nCounter | signal and update\nTodo list | Signal array, @for with track\nSearch box | debounceTime and switchMap\nCart | Signal array, computed total\nPagination | page signal, computed slice\nCustom pipe | @Pipe and transform()',
      },
    ],
  },
]
