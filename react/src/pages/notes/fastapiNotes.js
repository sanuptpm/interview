// Short notes for FastAPI. Shown by pages/ShortNotes.jsx; the format is explained in components/Note.jsx.
// The sub-topics are the same as on the interview page (checked by scripts/topics/notes_check.mjs).
export const sections = [
  {
    topic: 'FastAPI basics',
    notes: [
      {
        title: 'What is FastAPI?',
        trick: 'FastAPI = Starlette (web) + Pydantic (data). "S carries, P checks."\nFlask = small, Django = full house, FastAPI = fast APIs.',
        table: 'Framework | Good for\nFastAPI | APIs: fast, async, checks data, docs are automatic\nFlask | Small apps, you choose the parts\nDjango | Full websites with admin and ORM',
        lang: 'python',
        code: `from fastapi import FastAPI
app = FastAPI()

@app.get("/")
def home():
    return {"ok": True}
# fastapi dev main.py   or   uvicorn main:app --reload`,
        a: 'FastAPI uses Starlette for the web part and Pydantic for the data.\nIt is an ASGI app (async). WSGI is the older, synchronous way. Uvicorn is the server.\nDocs: /docs (Swagger) and /redoc.',
      },
      {
        title: 'Request flow and docs',
        trick: 'Like an airport: Uvicorn = the runway, middleware = security, validation = passport check, your function = the plane.',
        lang: 'python',
        code: `@app.get("/old", summary="Old list", description="Use /posts", deprecated=True)
def old(): ...

@app.get("/internal", include_in_schema=False)   # not in the docs
def internal(): ...`,
        a: 'Request, Uvicorn, middleware, route, dependencies, validation, your function, response_model, answer.\nThe docstring of the function is also shown as the description.\n/openapi.json is the description of the API. Swagger and ReDoc read it.',
      },
    ],
  },
  {
    topic: 'Routes & parameters',
    notes: [
      {
        title: 'Path, query or body?',
        trick: 'In the path = path. A model = body. All the rest = query.',
        table: 'In the function | FastAPI reads it from\nName is in the path | Path: /users/5\nSimple type, not in the path | Query: ?page=2\nPydantic model | JSON body',
        lang: 'python',
        code: `@app.get("/users/{user_id}")
def one(
    user_id: Annotated[int, Path(ge=1)],
    q: Annotated[str | None, Query(max_length=50)] = None,
    tag: Annotated[list[str] | None, Query()] = None,   # ?tag=a&tag=b
): ...`,
        a: 'A wrong type gives error 422. A parameter without a default is required.',
        tip: 'Put /users/me before /users/{user_id}, because the first match wins.',
      },
      {
        title: 'Enum, booleans, slashes and Annotated',
        trick: 'Enum = a fixed menu: what is not on the menu gives 422. Annotated = type first, rules after.',
        lang: 'python',
        code: `class Size(str, Enum):
    small = "small"
    large = "large"

@app.get("/items/{size}")
def items(size: Size, active: bool = False): ...   # /items/small?active=yes`,
        a: 'Booleans: true, 1, on and yes are True. Other words give error 422.\nAn Enum allows only its own values, and the docs show a list.\n/users and /users/ are different. FastAPI redirects to the right one (307), unless redirect_slashes=False.\nAnnotated[int, Query(ge=1)] keeps the type and the rules together, and the default stays a normal default.\nRules: ge, le, gt, lt for numbers, min_length, max_length and pattern for text.',
      },
    ],
  },
  {
    topic: 'Request bodies & Pydantic',
    notes: [
      {
        title: 'Pydantic models',
        trick: 'Pydantic = a strict doorman who also helps: "5" becomes 5, "abc" stays outside.\n| None = may be null. = None = may be missing.',
        lang: 'python',
        code: `class User(BaseModel):
    model_config = ConfigDict(extra="forbid")
    name: str = Field(min_length=2)
    email: EmailStr
    age: int | None = None

    @field_validator("name")
    @classmethod
    def no_numbers(cls, v: str) -> str:
        if any(c.isdigit() for c in v):
            raise ValueError("no numbers")
        return v`,
        a: 'Pydantic checks and converts the data.\nmodel_validator checks fields together. computed_field adds a calculated field.\nmodel_dump() gives a dict. model_dump_json() gives JSON text.\nstr | None without a default is still required. Add = None to make it optional.',
      },
      {
        title: 'Nested models, Body and validators',
        trick: 'forbid = no unknown guests. frozen = ice. from_attributes = can read an ORM object. field = one, model = all together.',
        table: 'model_config | Does\nextra="forbid" | Error for unknown fields\nfrom_attributes=True | Reads ORM objects\nfrozen=True | No changes\nstr_strip_whitespace=True | Removes spaces at the ends',
        lang: 'python',
        code: `class Item(BaseModel):
    name: str
    price: float = Field(gt=0)

class Order(BaseModel):
    items: list[Item]                       # nested JSON
    start: date
    end: date

    @model_validator(mode="after")
    def check(self):
        if self.end < self.start: raise ValueError("end is before start")
        return self

    @computed_field
    @property
    def total(self) -> float:
        return sum(i.price for i in self.items)

def add(item: Annotated[Item, Body(embed=True)]): ...   # {"item": {...}}`,
        a: 'Body() is for a single value in the JSON body. EmailStr needs the package email-validator.',
      },
    ],
  },
  {
    topic: 'Responses & status codes',
    notes: [
      {
        title: 'Responses and status codes',
        trick: 'response_model = a filter at the exit: the password cannot leave. Streaming = a tap, not a bucket.',
        table: 'Response | Use\nJSONResponse | JSON (default)\nStreamingResponse | Large data in parts\nFileResponse | A file\nRedirectResponse | Another address\nHTMLResponse | HTML',
        lang: 'python',
        code: `@app.post("/users", response_model=UserOut, status_code=201)
def create(user: UserIn): ...`,
        a: 'response_model filters the output, so the password is not sent. It is also shown in the docs.',
      },
      {
        title: 'Lists, aliases, headers and JSON',
        trick: 'jsonable_encoder = turns dates and ids into words that JSON knows. 202 = "accepted, will do it later".',
        lang: 'python',
        code: `@app.get("/users", response_model=list[UserOut], response_model_exclude_none=True)
def users(response: Response):
    response.headers["X-Total"] = "42"
    return rows

class UserOut(BaseModel):
    full_name: str = Field(serialization_alias="fullName")`,
        a: 'FastAPI changes models, dates and UUIDs to JSON with jsonable_encoder.\nresponse_model_exclude={"password"} hides a field, but an own output model is clearer.\nresponse.status_code = 202 changes the code inside the function.\nPlainTextResponse gives text.',
      },
    ],
  },
  {
    topic: 'Errors & error handling',
    notes: [
      {
        title: 'Errors',
        trick: '401 = who? 403 = not you! 404 = where? 422 = wrong form.\nreturn for good news, raise for bad news.',
        table: 'Code | When\n400 | Wrong request\n401 | Not logged in\n403 | No permission\n404 | Not found\n422 | Validation failed (automatic)',
        a: 'raise HTTPException(status_code=404, detail="User not found").\n@app.exception_handler(MyError) changes your own error into an answer.',
      },
      {
        title: 'Own handlers and 404',
        trick: 'loc = where, msg = what, type = which kind. Handler = a translator from error to answer.',
        lang: 'python',
        code: `class OutOfStock(Exception): ...

@app.exception_handler(OutOfStock)
async def out_of_stock(request: Request, exc: OutOfStock):
    return JSONResponse(status_code=409, content={"detail": "Out of stock"})

@app.exception_handler(RequestValidationError)      # change the 422 answer
async def invalid(request, exc):
    return JSONResponse(status_code=422, content={"errors": jsonable_encoder(exc.errors())})

@app.get("/x", responses={404: {"description": "Not found"}})   # shown in the docs
def x(): ...`,
        a: 'Unknown URLs: handle StarletteHTTPException and check for status 404.\nError 422 shows where the problem is (loc), the text (msg) and the kind (type).',
      },
    ],
  },
  {
    topic: 'CRUD & pagination',
    notes: [
      {
        title: 'CRUD, PUT and PATCH',
        trick: '"POST, GET, PUT or PATCH, DELETE" = CRUD. PUT = all new, PATCH = a small patch. exclude_unset = only what was sent.',
        table: 'Method | Job\nGET | Read\nPOST | Create\nPUT | Replace everything\nPATCH | Change some fields\nDELETE | Remove',
        table2: 'Paging | Good | Bad\nlimit and offset | Simple, jump to a page | Slow for late pages\nCursor | Fast, no missed rows | No jump to page 50',
        a: 'For PATCH use model_dump(exclude_unset=True), so only the sent fields change.',
      },
      {
        title: 'CRUD routes with filter and paging',
        trick: '201 = created, one more. 204 = done, nothing to say. Always give limit a maximum, or someone asks for everything.',
        lang: 'python',
        code: `@app.get("/posts")
def posts(
    db: Db,
    user_id: int | None = None,
    sort: Literal["id", "title"] = "id",
    limit: Annotated[int, Query(le=100)] = 20,
    offset: int = 0,
):
    q = select(Post).order_by(getattr(Post, sort)).limit(limit).offset(offset)
    if user_id: q = q.where(Post.user_id == user_id)
    return db.scalars(q).all()

@app.patch("/posts/{id}")
def change(id: int, body: PostUpdate, db: Db):
    post = db.get(Post, id) or not_found()
    for k, v in body.model_dump(exclude_unset=True).items(): setattr(post, k, v)
    db.commit()
    return post`,
        a: 'Return 201 after POST and 204 after DELETE. Always set a maximum for limit.\nLiteral allows only safe sort fields.',
      },
    ],
  },
  {
    topic: 'Headers, cookies, forms & files',
    notes: [
      {
        title: 'Headers, cookies, forms and files',
        trick: 'File as bytes = all in your hands. UploadFile = on a trolley, good for large ones.\nA parcel is JSON or a form, never both.',
        lang: 'python',
        code: `@app.post("/upload")
async def upload(file: UploadFile):
    return {"name": file.filename, "size": file.size}`,
        a: 'Use Header(), Cookie(), Form() and File(). user_agent becomes the header user-agent.\nUploadFile keeps large files on the disk. bytes puts the whole file in memory.\nForms need the package python-multipart. A request cannot have JSON and a form together.',
      },
      {
        title: 'Cookies, Request and static files',
        trick: 'httponly = JavaScript cannot read it. secure = only HTTPS. samesite = not from other sites.',
        lang: 'python',
        code: `response.set_cookie("token", value, httponly=True, secure=True, samesite="lax")
app.mount("/static", StaticFiles(directory="static"))
return FileResponse("report.pdf", filename="report.pdf")     # download`,
        a: 'Use the Request object for the client IP, the raw body or the full URL.\nForm data: username: Annotated[str, Form()].\nSeveral files: files: list[UploadFile]. Check the size and the type before you save.',
      },
    ],
  },
  {
    topic: 'Dependencies',
    notes: [
      {
        title: 'Depends',
        trick: 'Depends = a helper who prepares things before you start. Before yield = open, after yield = close.',
        lang: 'python',
        code: `def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

Db = Annotated[Session, Depends(get_db)]

@app.get("/users")
def users(db: Db): ...`,
        a: 'A dependency is a function that FastAPI runs before your route: database, user, settings.\nCode after yield is the cleanup.\nThe same dependency runs once for each request. You can add it to a whole router.',
      },
      {
        title: 'Class, router and sub-dependencies',
        trick: 'A chain: admin asks user, user asks token. Each one is asked only once per request.',
        lang: 'python',
        code: `class Paging:
    def __init__(self, limit: int = 20, offset: int = 0):
        self.limit, self.offset = limit, offset

@app.get("/a")
def a(p: Annotated[Paging, Depends()]): ...

router = APIRouter(dependencies=[Depends(check_api_key)])   # for all its routes`,
        a: 'A sub-dependency is a dependency that needs another one: admin needs user, user needs token.\nIn one request the result is saved and used again. use_cache=False runs it again.',
      },
    ],
  },
  {
    topic: 'Auth & security',
    notes: [
      {
        title: 'JWT login',
        trick: 'Access = a short day ticket. Refresh = the pass to get new ones. A JWT is signed, not secret: everyone can read it.',
        table: 'Point | Access token | Refresh token\nLife | Short: minutes | Long: days\nUse | Each request | Get a new access token',
        a: '1. The user sends name and password.\n2. The server checks the hash and returns a signed JWT.\n3. The client sends Authorization: Bearer with the token.\n4. A dependency checks the token and gives the current user.\nRoles: a dependency checks user.role and returns 403.\nHash passwords with Argon2 or bcrypt. API keys are for programs, JWT is for users.',
        tip: 'A JWT is signed, not hidden. Anyone can read it, so put no secrets in it.',
      },
      {
        title: 'OAuth2, scopes and API keys',
        trick: 'Scopes = small rights on the ticket. Bearer = "who bears (carries) it may enter", so protect it.',
        table: 'Tool | Use\nOAuth2PasswordBearer | Reads the Bearer token; the docs get a login form\nHTTPBearer | Reads the Bearer token; you paste it in the docs\nAPIKeyHeader | For other programs\nScopes | Small rights in the token: posts:read; check with Security(...)',
        lang: 'python',
        code: `def current_user(token: Annotated[str, Depends(oauth2)]):
    try:
        data = jwt.decode(token, SECRET, algorithms=["HS256"])
    except jwt.InvalidTokenError:
        raise HTTPException(401, "Invalid token", {"WWW-Authenticate": "Bearer"})
    return get_user(data["sub"])

def admin(user: Annotated[User, Depends(current_user)]):
    if user.role != "admin": raise HTTPException(403)
    return user`,
        a: 'Refresh: send the refresh token to /refresh, get a new access token, and save refresh tokens so that you can cancel them.',
      },
    ],
  },
  {
    topic: 'Middleware & CORS',
    notes: [
      {
        title: 'Middleware and CORS',
        trick: 'Middleware = an onion: in through each layer, out through each layer. CORS = a browser rule, Postman does not care.',
        lang: 'python',
        code: `app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
    allow_credentials=True,
)`,
        a: 'Middleware runs around every request: request id, time, gzip, CORS.\nCORS is a rule of the browser. Postman does not have this problem.\nWith cookies, name the exact addresses, not "*".',
      },
      {
        title: 'Write a middleware',
        trick: 'Last added, first run: the last coat you put on is outside. OPTIONS = the browser knocks before it enters.',
        lang: 'python',
        code: `@app.middleware("http")
async def request_id(request: Request, call_next):
    rid = request.headers.get("X-Request-ID", str(uuid4()))
    response = await call_next(request)
    response.headers["X-Request-ID"] = rid
    return response

app.add_middleware(GZipMiddleware, minimum_size=1000)`,
        a: 'The last middleware you add runs first.\nTrustedHostMiddleware allows only your domain names. HTTPSRedirectMiddleware sends http to https.\nCORS preflight: the browser asks first with OPTIONS.',
      },
    ],
  },
  {
    topic: 'Async & background work',
    notes: [
      {
        title: 'def or async def?',
        trick: 'await inside? async def. Blocking library? def. Heavy maths? Another process.\nNever block the only waiter.',
        table: 'Code inside | Use\nawait with an async library | async def\nBlocking library, such as requests | def (runs in a thread pool)\nHeavy CPU work | Another process or a worker',
        tip: 'Blocking code in async def stops all other requests.',
      },
      {
        title: 'Background work, streaming and WebSockets',
        trick: 'BackgroundTasks = a note on the desk, lost in a fire. Celery = a real post office. SSE = radio, WebSocket = phone.',
        table: 'Need | Use\nSmall job after the answer | BackgroundTasks\nLong or important job | Celery or ARQ with a queue\nServer to client updates | SSE\nBoth directions | WebSocket\nLarge file | StreamingResponse with a generator',
        a: 'BackgroundTasks are lost when the server stops.',
      },
      {
        title: 'WebSocket, SSE and CSV stream',
        trick: 'SSE = Server Speaks, Everyone listens. WebSocket = both speak. yield = one line at a time, small memory.',
        lang: 'python',
        code: `@app.websocket("/ws")
async def ws(socket: WebSocket):
    await socket.accept()
    try:
        while True:
            await socket.send_text("You said: " + await socket.receive_text())
    except WebSocketDisconnect: ...

async def events():
    for i in range(5):
        yield f"data: {i}\\n\\n"               # format of SSE
        await asyncio.sleep(1)

@app.get("/events")
def sse(): return StreamingResponse(events(), media_type="text/event-stream")`,
        a: 'CSV export: a generator gives one line at a time with media_type text/csv, so memory stays small.\nBackgroundTasks: tasks.add_task(send_mail, email).\nIn async code use httpx.AsyncClient, not requests. For one blocking call use run_in_threadpool.',
      },
    ],
  },
  {
    topic: 'Database',
    notes: [
      {
        title: 'Database',
        trick: 'One request = one session, and close it after (yield). Alembic = git for tables: revision = commit, upgrade = pull.',
        a: 'Use one session for each request with a yield dependency.\nSQLModel joins Pydantic and SQLAlchemy. Async needs create_async_engine and an async driver such as asyncpg.\nAlembic changes the tables: alembic revision --autogenerate, then alembic upgrade head.\nAlways read the generated file before you run it.',
      },
      {
        title: 'SQLModel and async session',
        trick: 'SQLModel = SQLAlchemy + Pydantic. In async, load friends early (selectinload), lazy ones make an error.',
        lang: 'python',
        code: `class Post(SQLModel, table=True):            # table and Pydantic model in one
    id: int | None = Field(default=None, primary_key=True)
    title: str

engine = create_async_engine("postgresql+asyncpg://...")
Session = async_sessionmaker(engine, expire_on_commit=False)

async def get_db():
    async with Session() as session:
        yield session

result = await db.scalars(select(Post))`,
        a: 'Plain SQLAlchemy has more freedom: table models and API models are separate.\nIn async code, load relations with selectinload, because lazy loading gives an error.',
      },
    ],
  },
  {
    topic: 'Testing',
    notes: [
      {
        title: 'Testing',
        trick: 'dependency_overrides = a stunt double for the real database. Send the double home after the test (clear).',
        lang: 'python',
        code: `client = TestClient(app)
app.dependency_overrides[get_db] = lambda: fake_db

def test_home():
    res = client.get("/")
    assert res.status_code == 200`,
        a: 'dependency_overrides replaces the database or the user. Clear it after the test.\nFor async tests use httpx.AsyncClient with ASGITransport.',
      },
      {
        title: 'Async tests and overrides',
        trick: '"with TestClient" = turns the key, so lifespan starts. Test the happy way, then 401, 403, 404, 422.',
        lang: 'python',
        code: `@pytest.mark.anyio
async def test_home():
    transport = ASGITransport(app=app)
    async with AsyncClient(transport=transport, base_url="http://test") as client:
        res = await client.get("/")
    assert res.status_code == 200

app.dependency_overrides[current_user] = lambda: User(id=1, role="admin")`,
        a: 'Use "with TestClient(app) as client" to run lifespan too.\nTest the good case, 401, 403, 404 and 422. For your own projects, tell a real example.',
      },
    ],
  },
  {
    topic: 'Project structure & config',
    notes: [
      {
        title: 'Project structure and settings',
        trick: 'Routers = doors, schemas = forms, services = brain, models = tables, core = settings.',
        table: 'Folder | Inside\nrouters | Endpoints (APIRouter)\nschemas | Pydantic models\nmodels | Database tables\nservices | Business logic\ncore | Settings, security',
        a: 'APIRouter(prefix="/users", tags=["users"]) keeps routes together. Versions: prefix /v1.\npydantic-settings reads environment variables and .env.\nlifespan runs code at start and stop, for example to open a connection pool.',
      },
      {
        title: 'Settings, lifespan and tags',
        trick: 'lifespan: before yield = open the shop, after yield = close the shop. lru_cache = read the settings only once.',
        lang: 'python',
        code: `class Settings(BaseSettings):
    database_url: str                        # reads DATABASE_URL
    model_config = SettingsConfigDict(env_file=".env")

@lru_cache
def get_settings(): return Settings()

@asynccontextmanager
async def lifespan(app: FastAPI):
    app.state.http = httpx.AsyncClient()     # start
    yield
    await app.state.http.aclose()            # stop

app = FastAPI(title="Shop", version="1.0", lifespan=lifespan)
app.include_router(users.router, prefix="/v1")`,
        a: 'Small project: main.py, models.py, schemas.py, database.py.\nLarge project: one folder for each domain, such as users and orders, with its router, schemas and service.',
      },
    ],
  },
  {
    topic: 'Production & performance',
    notes: [
      {
        title: 'Production',
        trick: '"Many hands, short memory, one key": workers, Redis cache, idempotency key.',
        table: 'Need | Use\nSeveral CPU cores | uvicorn --workers 4, or more containers\nIs it alive? | /health endpoint\nToo many requests | Rate limit with Redis\nRepeated reads | Redis cache, ETag\nSame POST twice | Idempotency key\nWhat happens? | Logs, metrics, tracing',
        a: 'Faster: async I/O, a connection pool, indexes, paging, less data.\nPut it in Docker behind HTTPS and a proxy.',
      },
      {
        title: 'Health, cache, ETag and idempotency',
        trick: 'Liveness = are you breathing? Readiness = can you work?\nETag = "same as last time?" 304 = "yes, use yours". 429 = too many.',
        table: 'Topic | Short answer\nLiveness and readiness | Is the process alive? Can it work (database is up)?\nRate limit | slowapi or Redis; return 429\nETag | A hash of the answer; If-None-Match gives 304 without a body\nRedis cache | Read the cache, else the database; save with an expiry time\nIdempotency key | Save the key and the answer; a second POST gets the same answer\nWorkers | About one for each CPU core; each has its own memory\nGunicorn | Older process manager; uvicorn --workers is often enough\nDeploy | Docker image, HTTPS proxy, run migrations first\nObservability | JSON logs, Prometheus metrics, OpenTelemetry tracing',
        a: 'Measure before you make it faster. The database is often the slow part.',
      },
    ],
  },
]
