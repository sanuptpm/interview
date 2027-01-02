// Short notes for Docker. Shown by pages/ShortNotes.jsx; the format is explained in components/Note.jsx.
// The sub-topics are the same as on the interview page (checked by scripts/topics/notes_check.mjs).
export const sections = [
  {
    topic: 'Docker basics',
    notes: [
      {
        title: 'Container or virtual machine?',
        trick: 'VM = a house with its own foundation. Container = a flat: shares the building (kernel), so it is fast and small.',
        table: 'Point | Container | Virtual machine\nHas | App and libraries | A full operating system\nKernel | Shared with the host | Its own\nStart | Seconds | Minutes\nSize | MB | GB\nIsolation | Good | Stronger',
        a: 'Docker solves "it works on my machine": the app and its environment go together.',
      },
      {
        title: 'Image, container and registry',
        trick: 'Dockerfile = recipe, image = frozen cake, container = the cake on the table, registry = the shop.',
        table: 'Word | Meaning\nImage | The plan, read-only, made of layers\nContainer | A running image with a layer you can write to\nRegistry | A place for images: Docker Hub, ECR\nDockerfile | The steps to build an image',
        a: 'One image can start many containers.\nThe docker command talks to the Docker daemon, which does the work.',
        tip: 'Image and container are like class and object.',
      },
      {
        title: 'Docker Engine, daemon and CLI',
        trick: 'CLI = the waiter, API = the order paper, daemon = the kitchen, runc = the cook.\nnamespaces = walls, cgroups = limits.',
        table: 'Part | Job\nCLI | The docker command that you type\nREST API | Between the CLI and the daemon\nDaemon (dockerd) | Builds images and runs containers\ncontainerd, runc | Start the real containers',
        a: 'Containers use Linux features: namespaces separate them, cgroups limit CPU and memory.\nDocker Hub is the public registry. Companies use private ones such as ECR or GHCR.',
      },
    ],
  },
  {
    topic: 'Images & containers',
    notes: [
      {
        title: 'Commands you need',
        trick: 'run = new, start = old one again, exec = go inside. stop = "please", kill = now.\n-p is outside:inside.',
        lang: 'bash',
        code: `docker build -t myapp:1.0 .
docker run -d --name web -p 8080:80 myapp:1.0
docker ps -a
docker logs -f web
docker exec -it web sh
docker stop web && docker rm web
docker system df          # how much space is used`,
        a: '-d runs in the background. -p is host:container. --rm deletes the container at the end.\nrun makes a new container. start uses an old one again. exec runs a command in a running one.\nstop sends SIGTERM and waits. kill stops at once.',
      },
      {
        title: 'Tags',
        trick: 'latest = only a name tag, not a date. Use an exact version, as on a train ticket.',
        a: 'latest is only a name. It does not always mean the newest image.\nUse exact versions, such as node:24.1-alpine, and the commit id for your own images.',
      },
      {
        title: 'States, copy, push and filter',
        trick: 'Life: created, running, paused, exited, removed. -it = interactive terminal. -e = environment.',
        table: 'State | How you get there\nCreated | docker create\nRunning | docker start or run\nPaused | docker pause\nExited | docker stop, or the process ended\nRemoved | docker rm',
        lang: 'bash',
        code: `docker rm web            # removes a container
docker rmi myapp:1.0     # removes an image
docker cp web:/app/log.txt .
docker login
docker tag myapp:1.0 anu/myapp:1.0
docker push anu/myapp:1.0
docker ps --filter "status=exited" --format "{{.Names}} {{.Status}}"
docker run --rm -it -e MODE=dev --name test alpine sh
docker restart web`,
        a: '-it gives you a terminal. -e sets a variable. --name gives a name.',
      },
    ],
  },
  {
    topic: 'Dockerfile',
    notes: [
      {
        title: 'Dockerfile instructions',
        trick: 'RUN = when you build. CMD = when it starts. ARG = only at build. ENV = also later. EXPOSE = only a sign on the door.',
        table: 'Instruction | Job\nFROM | Base image\nWORKDIR | Folder for the next steps\nCOPY | Copies files\nRUN | Runs at build time\nENV | Variable, also in the container\nARG | Variable only at build time\nEXPOSE | Only information about the port\nUSER | Who runs the app\nCMD | Default command at start\nENTRYPOINT | Fixed command at start\nHEALTHCHECK | Checks if the app works',
      },
      {
        title: 'CMD or ENTRYPOINT? COPY or ADD?',
        trick: 'ENTRYPOINT = the verb, it stays. CMD = the object, you can change it.\nCOPY copies. ADD adds magic (download, unpack), so avoid it.',
        table: 'Pair | Difference\nCMD | Is replaced by arguments of docker run\nENTRYPOINT | Stays; the arguments are added\nCOPY | Only copies; use this one\nADD | Can also download and unpack tar files\nRUN and CMD | RUN is for the build, CMD is for the start',
        a: 'Write CMD ["node", "app.js"] with [ ], so the app gets the stop signal.',
      },
      {
        title: 'Exec form, ARG, and rare instructions',
        trick: '[ ] = direct call, your app hears "stop". Without [ ] a shell stands between and does not pass it on.',
        table: 'Form | Example | Result\nExec | CMD ["node", "app.js"] | Your app is process 1 and gets signals\nShell | CMD node app.js | A shell is process 1; the stop signal is often lost',
        lang: 'dockerfile',
        code: `ARG NODE=24
FROM node:\${NODE}-alpine
LABEL org.opencontainers.image.source="https://example.com/repo"
ENV NODE_ENV=production
STOPSIGNAL SIGTERM`,
        a: 'WORKDIR stays for all later steps. RUN cd works only in that one step.\nARG and ENV values can be seen in the image, so they are not for secrets.\nONBUILD runs in an image that uses yours as base. SHELL changes the shell for RUN. Both are rare.\nBuild: docker build -t myapp:1.0 -f Dockerfile . The dot is the folder that is sent to the builder.',
      },
    ],
  },
  {
    topic: 'Builds & image size',
    notes: [
      {
        title: 'Small and fast images',
        trick: 'Things that change rarely go first, your code goes last. Multi-stage = cook in a big kitchen, serve on a small plate.',
        lang: 'dockerfile',
        code: `FROM node:24-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html`,
        a: 'Multi-stage: build tools stay in the first stage, and the final image is small.\nEach instruction makes a layer. When a layer changes, all later layers are built again.\nSo copy package.json first and the code later.\nUse .dockerignore for node_modules, .git and .env.',
        tip: 'The order "dependencies first, code last" is the most asked cache question.',
      },
      {
        title: 'Python multi-stage, BuildKit and base images',
        trick: 'alpine = a small mountain hut. slim = a small normal flat. distroless = no door handle (no shell): safe, but hard to enter.',
        table: 'Base | Good | Bad\nAlpine | Very small | musl library: some packages have problems\nslim | Small, normal Debian | Larger than Alpine\ndistroless | No shell, safest | Hard to debug',
        lang: 'dockerfile',
        code: `FROM python:3.13-slim AS build
WORKDIR /app
COPY requirements.txt .
RUN --mount=type=cache,target=/root/.cache/pip \\
    pip install --prefix=/install -r requirements.txt

FROM python:3.13-slim
WORKDIR /app
COPY --from=build /install /usr/local
COPY . .
USER 1000
CMD ["uvicorn", "main:app", "--host", "0.0.0.0"]`,
        a: 'Cache mounts keep downloads between builds, and they are not in the image.\nTwo platforms: docker buildx build --platform linux/amd64,linux/arm64 -t anu/app --push .',
      },
    ],
  },
  {
    topic: 'Volumes & data',
    notes: [
      {
        title: 'Volumes and bind mounts',
        trick: 'Volume = Docker\'s safe, for production. Bind = bound to your own folder, for development. tmpfs = memory, temporary.',
        table: 'Kind | Where | Use it for\nVolume | Managed by Docker | Databases, production\nBind mount | A folder on your computer | Live code in development\ntmpfs | Memory | Secrets, temporary files',
        lang: 'bash',
        code: `docker run -v dbdata:/var/lib/postgresql/data postgres:17
docker run -v "$(pwd)":/app myapp`,
        a: 'Data in the container is lost when the container is removed.',
      },
      {
        title: 'Volume commands and backup',
        trick: 'Named = a box with a label. Anonymous = a box without a label: you lose it. Backup of a database = a dump.',
        lang: 'bash',
        code: `docker volume create dbdata
docker volume ls
docker volume inspect dbdata
docker volume rm dbdata
# backup into the current folder
docker run --rm -v dbdata:/data -v "$(pwd)":/backup alpine \\
  tar czf /backup/db.tar.gz -C /data .`,
        a: 'Named volume: you know the name and can use it again. Anonymous volume: a random name, easy to lose.\nVOLUME in a Dockerfile makes an anonymous volume when you give none.\nFor a database, a dump (pg_dump) is safer than copying files while it runs.',
      },
    ],
  },
  {
    topic: 'Networking',
    notes: [
      {
        title: 'Networks',
        trick: 'bridge = one house. overlay = over many houses. host = no wall. none = alone on an island.\nlocalhost = the container itself.',
        table: 'Network | Use\nbridge | Default, on one host\nhost | Uses the network of the host\nnone | No network\noverlay | Several hosts',
        a: 'In your own network, containers find each other by name: http://api:8000.\nlocalhost in a container is the container itself. Use host.docker.internal for your computer.',
        tip: 'Between containers use the container port, not the published one.',
      },
      {
        title: 'Ports and debugging',
        trick: 'EXPOSE = a sign, -p = an open door. 0.0.0.0 = listens to all, 127.0.0.1 = talks only to itself.',
        lang: 'bash',
        code: `docker run -p 8080:80 nginx              # host 8080 to container 80
docker run -p 127.0.0.1:8080:80 nginx    # only from this computer
docker network create app-net
docker run -d --network app-net --name api myapi
docker network connect app-net web
docker network inspect app-net
docker exec web ping api`,
        a: 'EXPOSE is only information. -p really opens the port.\nTwo containers cannot talk? Check: same network, right name, right port, and that the app listens on 0.0.0.0, not on 127.0.0.1.\nNames work only in your own networks, not in the default bridge.',
      },
    ],
  },
  {
    topic: 'Configuration & runtime',
    notes: [
      {
        title: 'Limits and restart',
        trick: 'm = memory, cpus = processor. unless-stopped = always gets up again, unless you said "sleep".',
        table: 'Option | Job\n-e, --env-file | Environment variables\n--memory 512m | Memory limit\n--cpus 1.5 | CPU limit\n--restart unless-stopped | Starts again after a crash or reboot',
      },
      {
        title: 'Healthcheck, secrets and PID 1',
        trick: 'Healthcheck = a doctor who knocks every 30 seconds. PID 1 = the captain: gets SIGTERM, has 10 seconds to say goodbye.',
        table: 'Restart policy | Starts again\nno | Never (default)\non-failure | After an error\nalways | Always, also after a reboot\nunless-stopped | Always, but not if you stopped it',
        lang: 'dockerfile',
        code: `HEALTHCHECK --interval=30s --timeout=3s --retries=3 \\
  CMD wget -qO- http://localhost:8000/health || exit 1`,
        a: 'PID 1 is the main process. On docker stop it gets SIGTERM and has 10 seconds, then SIGKILL.\nHandle SIGTERM: finish requests and close the database. Use --init when the app starts child processes.\nSecrets: files in /run/secrets or the secret manager of the cloud are safer than variables.\nWithout --memory, one container can use all the memory of the server.',
      },
    ],
  },
  {
    topic: 'Docker Compose',
    notes: [
      {
        title: 'Docker Compose',
        trick: 'Compose = one conductor for all the musicians. up = start the concert, down = go home, down -v = burn the instruments (data).',
        lang: 'yaml',
        code: `services:
  api:
    build: .
    ports: ["8000:8000"]
    environment:
      DATABASE_URL: postgresql://postgres:secret@db:5432/app
    depends_on:
      db:
        condition: service_healthy
  db:
    image: postgres:17
    environment:
      POSTGRES_PASSWORD: secret
    volumes: [dbdata:/var/lib/postgresql/data]
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U postgres"]
volumes:
  dbdata:`,
        a: 'docker compose up -d starts all. docker compose down stops them. down -v also deletes the data.\ndepends_on alone waits only for the start, not until the database is ready.\nThe password here is only for local work. Use secrets in production.',
      },
      {
        title: 'Compose commands, profiles and hot reload',
        trick: 'logs = what did it say? ps = who is there? exec = go in. config = show me the final plan. Profile = optional musicians.',
        table: 'Command | Job\ndocker compose up -d --build | Build and start\ndocker compose logs -f api | Follow the logs\ndocker compose ps | What is running?\ndocker compose exec api sh | Shell inside\ndocker compose restart api | Restart one service\ndocker compose config | Show the final file',
        lang: 'yaml',
        code: `services:
  web:
    build: ./frontend
    ports: ["5173:5173"]
    develop:
      watch:
        - action: sync
          path: ./frontend/src
          target: /app/src
  adminer:
    image: adminer
    profiles: [debug]        # only with: docker compose --profile debug up`,
        a: 'compose.override.yaml is read automatically and changes the main file for development.\nHot reload: docker compose watch, or a bind mount with the dev server.\nA full stack: FastAPI, PostgreSQL and React are three services in one file.',
      },
    ],
  },
  {
    topic: 'Debugging & operations',
    notes: [
      {
        title: 'The container stops at once. Why?',
        trick: 'Exit 0 = done. 1 = app error. 127 = command not found. 137 = 128 + 9 (kill), often no memory.\nFirst ps -a, then logs.',
        table: 'Exit code | Often means\n0 | The work is finished\n1 | Error in the app\n127 | Command not found\n137 | Killed, often out of memory',
        a: 'A container runs only as long as its main process runs.\n1. docker ps -a: look at the exit code.\n2. docker logs: read the error.\n3. docker run -it image sh: look inside.\n4. docker inspect: check ports, variables and volumes.',
      },
      {
        title: 'Look inside and clean up',
        trick: 'stats = the pulse, top = processes, diff = what changed, history = how it was built, inspect = everything. prune = cut dead branches.',
        table: 'Need | Command\nCPU and memory now | docker stats\nProcesses | docker top web\nChanged files | docker diff web\nHow the image was built | docker history myapp\nAll details as JSON | docker inspect web\nOnly the IP or a value | docker inspect -f "{{.State.ExitCode}}" web\nSave an image to a file | docker save, docker load (keeps the layers)\nSave a container\'s files | docker export, docker import (one layer)\nRemove what is not used | docker system prune\nAlso all unused images and volumes | docker system prune -a --volumes',
        a: 'docker commit makes an image from a container. Nobody can see how it was made, so use a Dockerfile.\nLogging drivers: json-file (default), local, syslog, awslogs. Set max-size, or the logs fill the disk.\nprune --volumes can delete data. Look first with docker volume ls.',
      },
    ],
  },
  {
    topic: 'Security',
    notes: [
      {
        title: 'Security',
        trick: '"Small, Scanned, no Secrets, no root." The Docker socket = the master key of the house.',
        a: 'Do not run as root: use USER.\nUse small official images and keep them updated. Scan them with docker scout or Trivy.\nNever put secrets in the Dockerfile or the image. Give them at run time.\nDo not mount /var/run/docker.sock without a good reason: it gives control over the host.',
      },
      {
        title: 'Harden a container',
        trick: 'Drop all capabilities, then give back one by one. --privileged = the keys to everything. Scan = look, SBOM = the list of ingredients.',
        table: 'Topic | Short answer\nCapabilities | Small parts of root rights; drop all, add only what you need\nseccomp | Blocks dangerous system calls; on by default\n--privileged | Almost full control of the host; avoid it\nRootless Docker | The daemon itself runs without root\nSigning (Cosign) | Proves who made the image\nSBOM | List of all packages in the image; helps when a new bug is found',
        lang: 'bash',
        code: `docker run --read-only --tmpfs /tmp \\
  --cap-drop ALL --security-opt no-new-privileges \\
  --user 1000 --memory 512m myapp
docker scout cves myapp:1.0`,
        a: 'If the app runs as root and someone breaks out, they are root on the host.',
      },
    ],
  },
  {
    topic: 'Real-world apps & best practices',
    notes: [
      {
        title: 'FastAPI and React in production',
        trick: 'One container, one job. Dependencies first, code last, logs to stdout, user not root.',
        table: 'Best practice | Why\nExact versions | The same build every time\n.dockerignore | Small and fast builds, no .env inside\nDependencies first | Better cache\nMulti-stage | Small image\nNon-root user | Safer\nOne process | Easy to scale and restart\nLogs to stdout | docker logs works\nHealthcheck | The system knows when it is broken',
        lang: 'dockerfile',
        code: `FROM python:3.13-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
USER 1000
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]`,
        a: 'React: build with Node, then copy dist to Nginx (multi-stage). For React Router, Nginx must send unknown URLs to index.html:\nlocation / { try_files $uri /index.html; }\nVITE_ variables are fixed at build time.',
      },
    ],
  },
  {
    topic: 'CI/CD & orchestration',
    notes: [
      {
        title: 'CI/CD and Kubernetes',
        trick: '"Test, Build, Scan, Push, Deploy". Compose = one kitchen. Kubernetes = a chain of restaurants with a manager.',
        table: 'Tool | Use\nDocker Compose | One server, development\nDocker Swarm | Simple cluster\nKubernetes | Many servers: scaling, self-healing, rolling updates\nECS | Containers on AWS without Kubernetes',
        a: 'Flow: push, test, build the image, scan, push to the registry, deploy.\nGood habits: one process for each container, logs to stdout, settings from variables, no data inside.',
      },
      {
        title: 'GitHub Actions and Kubernetes words',
        trick: 'Pod = a pea pod with containers inside. Deployment = how many pods. Service = one fixed address. Ingress = the main door from outside.',
        table: 'Word | Meaning\nOrchestration | Software that starts, scales and repairs containers on many servers\nPod | One or more containers together; the smallest part\nDeployment | How many pods, and rolling updates\nService | A fixed address for the pods\nIngress | Traffic from outside by domain or path\nSwarm | The simple orchestrator of Docker: docker swarm init, docker stack deploy',
        lang: 'yaml',
        code: `steps:
  - uses: actions/checkout@v7
  - uses: docker/login-action@v3
    with:
      registry: ghcr.io
      username: \${{ github.actor }}
      password: \${{ secrets.GITHUB_TOKEN }}
  - uses: docker/build-push-action@v6
    with:
      push: true
      tags: ghcr.io/anu/app:\${{ github.sha }}`,
        a: 'Docker makes the images. Kubernetes runs them on many servers.',
      },
    ],
  },
]
