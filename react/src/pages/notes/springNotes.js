// Short notes for Spring Boot. Shown by pages/ShortNotes.jsx; the format is explained in components/Note.jsx.
// The sub-topics are the same as on the interview page (checked by scripts/topics/notes_check.mjs).
export const sections = [
  {
    topic: 'Getting started with Spring Boot',
    notes: [
      {
        title: 'Spring or Spring Boot?',
        trick: 'Spring = the parts of a kitchen. Spring Boot = a ready kitchen: switch it on and cook.',
        table: 'Point | Spring | Spring Boot\nSetup | You configure a lot | Auto-configuration\nServer | You add one | Tomcat is inside\nDependencies | One by one | Starters\nStart | Deploy a file | Run main()',
        a: '@SpringBootApplication = @Configuration + @EnableAutoConfiguration + @ComponentScan.\nAuto-configuration looks at your dependencies and creates the beans you need. Your own bean wins.\nA starter is a ready group of dependencies, such as spring-boot-starter-web.\nCommandLineRunner runs code after the start.',
      },
      {
        title: 'Create and run a project',
        trick: 'Starter = a meal box: one dependency, all ingredients inside. start.spring.io = where you order it.',
        table: 'Express or FastAPI | Spring Boot\napp.get("/users") | @GetMapping("/users")\nMiddleware | Filter, interceptor\nDepends | Dependency injection\npackage.json | pom.xml or build.gradle\nPydantic or Zod | Bean Validation',
        a: '1. Open start.spring.io, choose Maven or Gradle and the starters.\n2. Write a controller.\n3. Run ./mvnw spring-boot:run and open http://localhost:8080.\n4. Build a file with ./mvnw package and run java -jar app.jar.\nThe embedded server (Tomcat) is inside the jar, so you do not install one.',
      },
    ],
  },
  {
    topic: 'Beans & dependency injection',
    notes: [
      {
        title: 'IoC and dependency injection',
        trick: 'IoC = "don\'t call us, we call you". Bean = an object that Spring grows. Context = the garden of all beans.',
        lang: 'java',
        code: `@Service
public class UserService {
  private final UserRepository repo;
  public UserService(UserRepository repo) { this.repo = repo; }   // constructor injection
}`,
        a: 'A bean is an object that Spring creates and manages. ApplicationContext is the container.\nInversion of Control: Spring creates the objects, not you.\nConstructor injection is best: fields can be final, and tests are easy.',
      },
      {
        title: 'Annotations for beans',
        trick: 'Service = thinks. Repository = remembers. Controller = talks. Component = all others.\n@Primary = first choice, @Qualifier = by name.',
        table: 'Annotation | Use\n@Component | Any bean\n@Service | Business logic\n@Repository | Database; changes database errors to Spring errors\n@RestController | REST API\n@Configuration and @Bean | You create the object yourself, for example from a library\n@Primary | The default when there are two beans\n@Qualifier | Choose one by name',
      },
      {
        title: 'Bean scopes and life cycle',
        trick: 'singleton = one TV for the family. prototype = a new paper cup each time. Never write personal things on the family TV.',
        table: 'Scope | How many\nsingleton | One for the whole app (default)\nprototype | A new one each time\nrequest | One for each HTTP request\nsession | One for each user session',
        a: 'Life cycle: create, inject, @PostConstruct, use, @PreDestroy.\nA singleton is shared by all requests, so do not keep user data in its fields.\nCircular dependency: A needs B and B needs A. Move the shared code to a third class.',
      },
      {
        title: '@Bean, @Qualifier and life cycle in code',
        trick: 'My own class: @Component. Someone else\'s class: @Bean. Constructor = shows all its needs at the door.',
        lang: 'java',
        code: `@Configuration
class AppConfig {
  @Bean
  RestClient restClient() {
    return RestClient.create("https://jsonplaceholder.typicode.com");
  }
}
@Service
class Mailer {
  Mailer(@Qualifier("smtp") Sender sender) { }   // choose one of two beans
  @PostConstruct void start() { }                // after injection
  @PreDestroy void stop() { }                    // before the app ends
}`,
        a: 'Use @Component for your own classes, and @Bean for classes you cannot change.\nField injection (@Autowired on a field) hides dependencies and makes tests harder.',
      },
    ],
  },
  {
    topic: 'REST APIs',
    notes: [
      {
        title: 'REST controller',
        trick: 'Path = which one (/users/5). Param = how (?page=2). Body = the full parcel.\nRest = Returns JSON.',
        table: 'Annotation | Reads\n@PathVariable | /users/5\n@RequestParam | /users?page=2\n@RequestBody | JSON in the body\n@RequestHeader | A header',
        lang: 'java',
        code: `@RestController
@RequestMapping("/users")
class UserController {
  @GetMapping("/{id}")
  UserDto one(@PathVariable Long id) { return service.find(id); }

  @PostMapping
  ResponseEntity<UserDto> add(@Valid @RequestBody NewUser body) {
    return ResponseEntity.status(HttpStatus.CREATED).body(service.add(body));
  }
}`,
        a: '@Controller returns a page. @RestController returns JSON.',
      },
      {
        title: 'HTTP status codes',
        trick: '2 = good. 4 = your mistake. 5 = my mistake.\n401 = who are you? 403 = I know you, but no.',
        table: 'Code | Meaning\n200 | OK\n201 | Created\n204 | Done, no content\n400 | Wrong input\n401 | Not logged in\n403 | No permission\n404 | Not found\n409 | Conflict, such as a duplicate\n500 | Server error',
        a: 'ResponseEntity lets you choose status, headers and body.',
      },
      {
        title: 'DTO, validation and errors',
        trick: 'DTO = the photo you show, not your whole diary (entity). @Valid = the switch that starts the checks.',
        lang: 'java',
        code: `@RestControllerAdvice
class Errors {
  @ExceptionHandler(NotFoundException.class)
  @ResponseStatus(HttpStatus.NOT_FOUND)
  Map<String, String> notFound(NotFoundException e) { return Map.of("error", e.getMessage()); }
}`,
        a: 'A DTO is the object you send or receive. It hides fields such as the password, and the API does not change with the table.\nPut @NotBlank, @Email or @Size on the DTO, and @Valid on the parameter.\nOne class handles the errors of all controllers.',
      },
      {
        title: 'Request flow, filter and interceptor',
        trick: 'Filter = the gate of the building. Interceptor = the secretary in front of the office. The gate comes first.',
        table: 'Point | Filter | Interceptor\nBelongs to | Servlet | Spring MVC\nRuns | Before Spring MVC | Around the controller\nUse it for | Security, CORS, logging | Checks that need the controller',
        a: 'Request, filters, DispatcherServlet, interceptor, controller, service, repository, and back.\nCORS error: allow the frontend address with @CrossOrigin or a global CORS config.\nCall another API with RestClient. WebClient is for reactive code.',
      },
      {
        title: 'Validation, CORS and calling another API',
        trick: 'PUT = put a new one in its place. PATCH = a patch on the old one. CORS = the browser asks "may this site call you?"',
        lang: 'java',
        code: `record NewUser(@NotBlank String name, @Email String email) {}

@Bean
WebMvcConfigurer cors() {
  return new WebMvcConfigurer() {
    @Override public void addCorsMappings(CorsRegistry r) {
      r.addMapping("/**").allowedOrigins("http://localhost:5173").allowedMethods("*");
    }
  };
}
Post post = restClient.get().uri("/posts/{id}", 1).retrieve().body(Post.class);`,
        a: 'Wrong data gives MethodArgumentNotValidException and status 400.\nWith Spring Security, turn on CORS there too: http.cors(Customizer.withDefaults()).\nPUT replaces the whole object. PATCH changes a part.',
      },
    ],
  },
  {
    topic: 'Configuration & profiles',
    notes: [
      {
        title: 'Properties, YAML and profiles',
        trick: 'Profile = clothes: one set for dev, one for prod. @Value = one value. @ConfigurationProperties = a whole drawer.',
        table: 'Tool | Use\napplication.properties or .yml | Settings of the app\n@Value | Read one value\n@ConfigurationProperties | Read a group into a class\nProfiles | Different settings for dev and prod',
        a: 'Start a profile with spring.profiles.active=prod.\nEnvironment variables win over the file. Keep passwords there or in a secret manager, not in Git.\nLogging: SLF4J with Logback. Levels: TRACE, DEBUG, INFO, WARN, ERROR.',
      },
      {
        title: 'Settings in code',
        trick: 'The closer to the start command, the stronger: command line, environment, profile file, normal file.',
        lang: 'yaml',
        code: `spring:
  datasource:
    url: jdbc:postgresql://localhost:5432/app
    password: \${DB_PASSWORD}
app:
  page-size: 20`,
        lang2: 'java',
        code2: `@ConfigurationProperties("app")
record AppSettings(int pageSize) {}

@Value("\${app.page-size:10}") int size;     // 10 is the default
private static final Logger log = LoggerFactory.getLogger(MyClass.class);
log.info("User {} logged in", id);`,
        a: 'application-prod.yml is read when the profile prod is active.\nOrder: command line, environment variables, profile file, application file. The first one wins.\nSet a log level with logging.level.com.myapp=DEBUG.',
      },
    ],
  },
  {
    topic: 'Database with Spring Data JPA',
    notes: [
      {
        title: 'JPA, Hibernate and Spring Data JPA',
        trick: 'JPA = the rules of the game. Hibernate = the player. Spring Data = the coach who makes it easy.',
        table: 'Name | What it is\nJPA | The rules (specification)\nHibernate | The library that does the work\nSpring Data JPA | Makes repositories, so you write less code',
        lang: 'java',
        code: `@Entity
class User {
  @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;
  @OneToMany(mappedBy = "user")
  private List<Order> orders;
}
interface UserRepository extends JpaRepository<User, Long> {
  List<User> findByEmailContaining(String text);
}`,
        a: 'JpaRepository gives save, findById, findAll, deleteById, and pages with Pageable.\nUse @Query when the method name becomes too long.',
      },
      {
        title: 'LAZY, EAGER and the N+1 problem',
        trick: 'Lazy = gets up only when called. Eager = is already there.\n"Many" at the end (ToMany) is lazy, "One" at the end (ToOne) is eager.\nN+1 = going to the shop once for every egg.',
        table: 'Type | Loads | Default for\nLAZY | When you use it | @OneToMany, @ManyToMany\nEAGER | At once | @ManyToOne, @OneToOne',
        a: 'N+1: one query for the list, then one more for each item.\nFix it with JOIN FETCH, @EntityGraph or a DTO query.\nLazyInitializationException: you read lazy data after the session is closed.',
      },
      {
        title: '@Transactional',
        trick: 'A bank transfer: all or nothing. RuntimeException rolls back. Checked does not, so name it in rollbackFor.',
        a: 'All changes are saved, or none.\nIt rolls back for RuntimeException, not for checked exceptions. Use rollbackFor for these.\nIt does not work on private methods, or when a method calls another one in the same class.\nddl-auto: use validate or none in production, and Flyway or Liquibase for changes.',
        tip: 'The reason is the proxy: only calls from outside go through it.',
      },
      {
        title: 'Relationships, paging and queries',
        trick: 'The side with the foreign key owns the relation. mappedBy = "the other one has the key".',
        table: 'Relation | Example\n@OneToOne | User and profile\n@OneToMany, @ManyToOne | User and orders\n@ManyToMany | Student and course; needs a join table',
        table2: 'ddl-auto | Does\nnone | Nothing\nvalidate | Checks the tables\nupdate | Changes tables; only for development\ncreate-drop | Makes them new each time; for tests',
        lang: 'java',
        code: `@ManyToOne(fetch = FetchType.LAZY)
@JoinColumn(name = "user_id")           // this side has the foreign key
private User user;

Page<User> page = repo.findAll(PageRequest.of(0, 20, Sort.by("name")));

@Query("select u from User u join fetch u.orders where u.id = :id")
Optional<User> findWithOrders(@Param("id") Long id);`,
        a: 'mappedBy is on the side without the foreign key.\nfindByAgeGreaterThanAndCity(...) makes the query from the method name.',
      },
    ],
  },
  {
    topic: 'Spring Security',
    notes: [
      {
        title: 'Spring Security and JWT',
        trick: 'JWT = a wristband at a festival: shown at every door, nobody asks your name again.',
        lang: 'java',
        code: `@Bean
SecurityFilterChain chain(HttpSecurity http) throws Exception {
  return http
      .csrf(c -> c.disable())     // only for APIs with a token, no cookies
      .authorizeHttpRequests(a -> a
          .requestMatchers("/login").permitAll()
          .requestMatchers("/admin/**").hasRole("ADMIN")
          .anyRequest().authenticated())
      .build();
}`,
        a: 'When you add Spring Security, every address needs a login.\nJWT: the user logs in, gets a signed token, and sends it as Authorization: Bearer. A filter checks it.\nSave passwords with BCrypt, never as text.\nKeep CSRF protection on when you use cookies.',
      },
      {
        title: 'Passwords, roles and CSRF',
        trick: 'authentiCation = Card, 401. authoriZation = Zone, 403. Cookies need CSRF protection, because the browser sends them alone.',
        lang: 'java',
        code: `@Bean PasswordEncoder encoder() { return new BCryptPasswordEncoder(); }
// save:  encoder.encode(raw)     check:  encoder.matches(raw, hash)

@PreAuthorize("hasRole('ADMIN')")        // needs @EnableMethodSecurity
public void deleteUser(Long id) { }`,
        a: 'Authentication: who are you (401)? Authorization: what may you do (403)?\nJWT steps: login checks the password, creates a signed token, and a filter reads it in each request and fills the SecurityContext.\nCSRF: another website sends a request with your cookie. An API that uses only the Authorization header does not have this problem.',
      },
    ],
  },
  {
    topic: 'Testing',
    notes: [
      {
        title: 'Testing',
        trick: 'Slice of cake = WebMvcTest or DataJpaTest. Whole cake = SpringBootTest, slow. Mockito alone = no cake, fastest.',
        table: 'Annotation | Loads | Speed\n@ExtendWith(MockitoExtension.class) | No Spring | Fastest\n@WebMvcTest | Only the web layer | Fast\n@DataJpaTest | Only the database layer | Fast\n@SpringBootTest | The whole app | Slow',
        a: '@Mock makes a fake. @InjectMocks gives it to the class. @MockitoBean replaces a bean in Spring tests.\nMockMvc calls the controller without a real server.',
      },
      {
        title: 'Mockito and MockMvc in code',
        trick: '"when, then, verify" = when this is called, then give that, and verify that it happened.',
        lang: 'java',
        code: `@ExtendWith(MockitoExtension.class)
class UserServiceTest {
  @Mock UserRepository repo;
  @InjectMocks UserService service;

  @Test void findsUser() {
    when(repo.findById(1L)).thenReturn(Optional.of(new User("Anu")));
    assertEquals("Anu", service.find(1L).name());
    verify(repo).findById(1L);
  }
}
mockMvc.perform(get("/users/1")).andExpect(status().isOk())
       .andExpect(jsonPath("$.name").value("Anu"));`,
        a: 'For a real database in tests, use Testcontainers.',
      },
    ],
  },
  {
    topic: 'Production features & advanced topics',
    notes: [
      {
        title: 'Actuator, cache and jobs',
        trick: 'Actuator = the health check of the app. Cacheable = keep. CacheEvict = throw out. Scheduled = alarm clock. Async = "do it in the back room".',
        table: 'Tool | Use\nActuator | /actuator/health and metrics\n@Cacheable | Keep a result; @CacheEvict removes it\n@Async | Run in another thread\n@Scheduled | Run by time\nAOP | Same code around many methods: logs, transactions',
        a: 'Turn them on with @EnableCaching, @EnableAsync and @EnableScheduling.\nShow only the Actuator endpoints you need.',
      },
      {
        title: 'Scaling, microservices and Docker',
        trick: 'Monolith = one big ship. Microservices = many small boats: one can sink, but they need radio (gateway, config).',
        lang: 'dockerfile',
        code: `FROM eclipse-temurin:21-jre
COPY target/app.jar app.jar
ENTRYPOINT ["java", "-jar", "app.jar"]`,
        a: 'Tomcat uses a pool of threads, one for each request. Virtual threads help when requests wait a lot (Java 21).\nMicroservices are small apps that are deployed alone. They need a gateway, config, and a plan for failures.\nCoding tasks: CRUD with a list, controller-service-repository, call an external API, a simple rate limit filter.',
      },
      {
        title: 'Cache, schedule and AOP in code',
        trick: 'AOP: Aspect = what extra, Advice = when, Pointcut = where.\nCircuit breaker = the fuse at home: too many errors, it opens.',
        table: 'AOP word | Meaning\nAspect | The class with the extra code\nAdvice | When it runs: before, after, around\nPointcut | Which methods',
        lang: 'java',
        code: `@Cacheable("posts") public Post find(Long id) { ... }
@CacheEvict(value = "posts", key = "#id") public void delete(Long id) { ... }
@Scheduled(cron = "0 0 2 * * *") void nightly() { }   // every day at 02:00

@Aspect @Component
class Timing {
  @Around("@annotation(Timed)")
  Object time(ProceedingJoinPoint p) throws Throwable { return p.proceed(); }
}`,
        a: 'Virtual threads: spring.threads.virtual.enabled=true.\nMicroservice helpers: gateway, config server, service discovery, circuit breaker (Resilience4j).',
      },
    ],
  },
  {
    topic: 'Coding tasks',
    notes: [
      {
        title: 'Ideas for Spring coding tasks',
        trick: 'Every task has the same three floors: controller, service, repository. Start with the middle one, the rules.',
        table: 'Task | Key idea\nCRUD in memory | ConcurrentHashMap and AtomicLong for the id\nUser API with layers | Controller for HTTP, service for rules, repository for data\nPosts of one user from an API | RestClient, then stream().filter(p -> p.userId() == id)\n3 requests for each client | OncePerRequestFilter, a map of IP and count, return 429',
        a: 'Return 201 after create, 204 after delete, 404 when it is missing.',
      },
    ],
  },
]
