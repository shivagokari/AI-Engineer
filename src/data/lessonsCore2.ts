import type { Lesson } from '../types/quest';

export const CORE_2_LESSONS: Lesson[] = [
  {
    id: 'day-15-backend-prod',
    day: 15,
    phaseId: 'phase-5',
    areaId: 'backend',
    phaseBadge: 'Phase 5 · Backend 11–20 + Project',
    title: 'Backend Production (11–20): Redis, Queues, Rate Limits & Pydantic',
    subtitle: 'Protect your AI API with caching, background workers, idempotency, backoff retries, and strict validation.',
    estimatedMinutes: 30,
    conceptIds: [
      'api-11', 'api-12', 'api-13', 'api-14', 'api-15',
      'api-16', 'api-17', 'api-18', 'api-19', 'api-20',
    ],
    beginnerAnalogy:
      'Redis is a sticky-note pad right beside the cashier (fast memory reads instead of walking to the warehouse DB). Idempotency keys are ticket numbers so clicking "Pay" twice on flaky Wi-Fi only charges once.',
    plainEnglishExplanation: [
      '**Caching with Redis** keeps hot lookups in RAM to slash DB and LLM calls. Heavy tasks like PDF embedding go into **Message Queues** (RabbitMQ, SQS, Kafka) and **Background Jobs** so web requests return right away.',
      'Protect uptime and budgets with **Rate Limiting** (caps per user/key), **Idempotency Keys** (safe retries without duplicate work), and **Retries with Backoff** (wait 1s, 2s, 4s + random jitter instead of hammering a struggling API).',
      'Store big user files via presigned URLs (**File Uploads to S3**), return large lists via **Pagination** (limit/offset or cursor), validate every incoming payload with **Pydantic**, and emit structured **Logging and Monitoring**.',
    ],
    keyTakeaways: [
      'Never run 60-second PDF ingestion inside an HTTP request—enqueue a background job instead.',
      'Always add exponential backoff + jitter on transient `429`/`503` retries.',
      'Build Area 08 Project: FastAPI with JWT, Postgres, Redis cache, background ingestion worker, rate limiting, and SSE streaming.',
    ],
    commonMistake:
      'Retrying failed LLM requests in an immediate tight `for` loop with zero wait—creating a thundering herd that makes outages worse.',
    codeExampleTitle: 'Rate Limiter + Exponential Backoff Simulator',
    codeExample: `def backoff_delays(attempts):
    delays = []
    for i in range(attempts):
        delays.append(2 ** i)
    return delays

cache = {"doc:1": "Cached summary of PDF"}
print("Cache hit:", cache.get("doc:1", "MISS"))
print("Backoff schedule (sec):", backoff_delays(4))`,
    codeExampleWalkthrough: [
      'Checks an in-memory Redis-style dict (`cache.get(...)`) before recomputing.',
      'Computes exponential backoff waits (`1s, 2s, 4s, 8s`) across retry attempts.',
    ],
    practice: {
      title: 'Build a Per-User Rate Limit Guard',
      prompt:
        'Write `allow_request(counts, user_id, max_per_min)` that checks if `counts.get(user_id, 0) < max_per_min`. If allowed, increment `counts[user_id]` and return `"200 OK"`; else return `"429 RATE_LIMITED"`.',
      starterCode: `def allow_request(counts, user_id, max_per_min=2):
    current = counts.get(user_id, 0)
    if current < max_per_min:
        counts[user_id] = current + 1
        return "200 OK"
    return "429 RATE_LIMITED"

usage = {}
print(allow_request(usage, "u1", 2))
print(allow_request(usage, "u1", 2))
print(allow_request(usage, "u1", 2))`,
      hint: 'Read `counts.get(user_id, 0)` first, compare with `max_per_min`, and update `counts[user_id]`.',
      solutionCode: `def allow_request(counts, user_id, max_per_min=2):
    current = counts.get(user_id, 0)
    if current < max_per_min:
        counts[user_id] = current + 1
        return "200 OK"
    return "429 RATE_LIMITED"

usage = {}
print(allow_request(usage, "u1", 2))
print(allow_request(usage, "u1", 2))
print(allow_request(usage, "u1", 2))`,
      expectedOutputContains: ['200 OK', '429 RATE_LIMITED'],
      verifyNote: 'First two requests return 200 OK, third request returns 429 RATE_LIMITED.',
    },
    animationKind: 'backend-deploy',
    animationTitle: 'Redis Cache, Rate Limiter & Queue Pipeline',
    animationCaption: 'Send simulated traffic to watch cache hits, rate-limit caps, and background job queues in action.',
    buildProjectNote: 'Area 08 Project: FastAPI service with JWT, Postgres, Redis cache, background ingestion worker, rate limiting & SSE.',
    quiz: [
      {
        id: 'd15-q1',
        prompt: 'What is Redis most commonly used for in AI backends?',
        options: [
          'Storing video recordings permanently',
          'Keeping hot data (cache entries, rate-limit counters, sessions) in ultra-fast RAM',
          'Training Transformer weights',
          'Writing React CSS',
        ],
        correctIndex: 1,
        explanation: 'Redis serves sub-millisecond in-memory reads, cutting database load and duplicate LLM calls.',
        conceptTag: 'Caching with Redis',
      },
      {
        id: 'd15-q2',
        prompt: 'Why offload document ingestion/embedding to Background Jobs via a Message Queue?',
        options: [
          'Web HTTP requests stay fast and never time out while heavy work runs asynchronously in workers',
          'Background jobs require no RAM',
          'It disables authentication',
          'Queues replace Postgres',
        ],
        correctIndex: 0,
        explanation: 'A user uploading a 200-page PDF gets an instant `202 Accepted` while workers process chunks reliably.',
        conceptTag: 'Background Jobs & Queues',
      },
      {
        id: 'd15-q3',
        prompt: 'What do Idempotency Keys prevent?',
        options: [
          'Slow SQL indexes',
          'Processing a retried request twice (avoiding duplicate charges or duplicate DB rows)',
          'Prompt injections',
          'Missing CORS headers',
        ],
        correctIndex: 1,
        explanation: 'If a client retries due to a network blip with the same key, the server returns the stored first result instead of re-running.',
        conceptTag: 'Idempotency Keys',
      },
      {
        id: 'd15-q4',
        prompt: 'Why add jitter (a little randomness) to Exponential Backoff retries?',
        options: [
          'To make logs colorful',
          'So thousands of failing clients do not all retry at the exact same millisecond (thundering herd)',
          'To increase token pricing',
          'To bypass HTTPS',
        ],
        correctIndex: 1,
        explanation: 'Spreading retries across randomized intervals lets overloaded upstream APIs recover.',
        conceptTag: 'Retries with Backoff',
      },
      {
        id: 'd15-q5',
        prompt: 'What does Pydantic give a Python FastAPI service?',
        options: [
          'Automatic runtime schema validation and clear 422/400 rejections for malformed inputs',
          'GPU memory allocation',
          'Docker orchestration',
          'Git branch merging',
        ],
        correctIndex: 0,
        explanation: 'Pydantic enforces expected types and constraints before bad data reaches your core logic.',
        conceptTag: 'Input Validation with Pydantic',
      },
      {
        id: 'd15-q6',
        prompt: 'How should large user files (PDFs, images) typically be uploaded to S3 object storage?',
        options: [
          'Embedded inside a URL query string',
          'Directly to S3 using a short-lived presigned URL so large binaries do not choke your API server',
          'Stored inside `.env`',
          'Committed to Git',
        ],
        correctIndex: 1,
        explanation: 'Presigned URLs let authorized browsers upload directly to object storage safely.',
        conceptTag: 'File Uploads to S3',
      },
      {
        id: 'd15-q7',
        prompt: 'Why use Pagination on list endpoints?',
        options: [
          'Returning 100,000 rows in one JSON payload crashes memory and slows clients; limit/offset or cursors return manageable pages',
          'Pagination deletes old rows',
          'Pagination encrypts JWTs',
          'Pagination removes SQL joins',
        ],
        correctIndex: 0,
        explanation: 'Paginating results keeps memory, bandwidth, and database query time bounded.',
        conceptTag: 'Pagination',
      },
      {
        id: 'd15-q8',
        prompt: 'What does Rate Limiting protect?',
        options: [
          'CSS layout tokens',
          'Your server uptime and your LLM API bill against abuse or accidental client loops',
          'GitHub commit history',
          'Vector dimensions',
        ],
        correctIndex: 1,
        explanation: 'Capping requests/tokens per user or key stops runaway scripts from draining quota.',
        conceptTag: 'Rate Limiting',
      },
      {
        id: 'd15-q9',
        prompt: 'Why prefer Structured Logs (JSON) over plain `print("error")` in production?',
        options: [
          'Monitoring tools can filter, alert, and aggregate fields like `user_id`, `status`, and `latency_ms`',
          'JSON logs use zero disk space',
          'Plain prints cannot write English',
          'Structured logs skip Pydantic',
        ],
        correctIndex: 0,
        explanation: 'Structured logging enables fast search, dashboards, and automated alerting.',
        conceptTag: 'Logging and Monitoring',
      },
      {
        id: 'd15-q10',
        prompt: 'Which tool group passes asynchronous tasks reliably between web servers and workers?',
        options: ['Message Queues (RabbitMQ, SQS, Kafka)', 'Tailwind CSS', 'YAML comments', 'HNSW'],
        correctIndex: 0,
        explanation: 'Message queues decouple producers from workers with durable delivery and retries.',
        conceptTag: 'Message Queues',
      },
    ],
  },
  {
    id: 'day-16-deploy-base',
    day: 16,
    phaseId: 'phase-5',
    areaId: 'deployment',
    phaseBadge: 'Phase 5 · Deployment 01–10',
    title: 'Deployment Base (01–10): Docker, CI/CD, GitHub Actions & Serverless',
    subtitle: 'Package your app cleanly in containers, automate testing & deploys, and gate releases with evals.',
    estimatedMinutes: 25,
    conceptIds: [
      'ops-01', 'ops-02', 'ops-03', 'ops-04', 'ops-05',
      'ops-06', 'ops-07', 'ops-08', 'ops-09', 'ops-10',
    ],
    beginnerAnalogy:
      'Docker is a standardized shipping container: whether your app runs on your Windows laptop or a Linux cloud server, everything inside the container (Python version, libraries, code) stays identical.',
    plainEnglishExplanation: [
      '**Docker** packages your code and dependencies into a portable container image; **Docker Compose** runs multiple containers together (API + Postgres + Redis) with one file. **Kubernetes** orchestrates pods, deployments, and services at cluster scale.',
      '**CI/CD Pipelines** (like **GitHub Actions** YAML workflows) run tests, linters, and **Eval Gates in CI** on every push—blocking deployment if eval scores regress.',
      'Separate **Environment Configs** (dev, staging, prod), define cloud infra cleanly via **Infrastructure as Code** (Terraform, Pulumi), run lightweight APIs on **Serverless Functions** (Vercel, AWS Lambda, Cloudflare Workers), or rent **GPU Instances** to serve open models.',
    ],
    keyTakeaways: [
      'Keep dev, staging, and production secrets strictly separated via environment configs.',
      'CI/CD should run unit tests AND AI eval gates before deploying.',
      'Start simple (Docker + single cloud app or Serverless) before reaching for full Kubernetes.',
    ],
    commonMistake:
      'Baking `.env` secrets into a Docker image `COPY . .` layer—anyone pulling the image can extract your keys.',
    codeExampleTitle: 'Simulating a GitHub Actions CI Pipeline with Eval Gate',
    codeExample: `def run_ci_pipeline(tests_passed, build_ok, eval_score, min_eval=0.80):
    if not tests_passed:
        return "FAILED at step: unit_tests"
    if not build_ok:
        return "FAILED at step: docker_build"
    if eval_score < min_eval:
        return f"BLOCKED at eval_gate ({eval_score} < {min_eval})"
    return "DEPLOYED to staging"

print(run_ci_pipeline(True, True, 0.86))
print(run_ci_pipeline(True, True, 0.72))`,
    codeExampleWalkthrough: [
      'Models the sequential stages of a CI/CD workflow.',
      'Stops early if unit tests fail, build fails, or eval scores drop below `0.80`.',
    ],
    practice: {
      title: 'Validate Environment Config Safety',
      prompt:
        'Write `validate_env(env_name, config)` that rejects `"production"` if `config.get("debug") == True` or `not config.get("api_key")`, returning `"UNSAFE"` vs `"VALID"`.',
      starterCode: `def validate_env(env_name, config):
    if env_name == "production":
        if config.get("debug", False) or not config.get("api_key", ""):
            return "UNSAFE"
    return "VALID"

print("Case A:", validate_env("production", {"debug": True, "api_key": "k"}))
print("Case B:", validate_env("production", {"debug": False, "api_key": "secret"}))`,
      hint: 'Check both `config.get("debug", False)` and `not config.get("api_key", "")` when `env_name == "production"`.',
      solutionCode: `def validate_env(env_name, config):
    if env_name == "production":
        if config.get("debug", False) or not config.get("api_key", ""):
            return "UNSAFE"
    return "VALID"

print("Case A:", validate_env("production", {"debug": True, "api_key": "k"}))
print("Case B:", validate_env("production", {"debug": False, "api_key": "secret"}))`,
      expectedOutputContains: ['Case A: UNSAFE', 'Case B: VALID'],
      verifyNote: 'Production with debug=True must return UNSAFE; clean config returns VALID.',
    },
    animationKind: 'backend-deploy',
    animationTitle: 'CI/CD Pipeline, Container Stack & Eval Gate',
    animationCaption: 'Watch code move from push -> unit tests -> eval gate -> container deploy.',
    quiz: [
      {
        id: 'd16-q1',
        prompt: 'What problem does Docker solve?',
        options: [
          'It writes SQL queries for you',
          'It packages your app and exact dependencies into a container that runs identically across machines',
          'It trains LLMs without GPUs',
          'It replaces Git',
        ],
        correctIndex: 1,
        explanation: 'Containers eliminate "works on my laptop" environment mismatches.',
        conceptTag: 'Docker',
      },
      {
        id: 'd16-q2',
        prompt: 'What is Docker Compose used for?',
        options: [
          'Composing music',
          'Defining and running multi-container local stacks (e.g., API + Postgres + Redis) from one YAML file',
          'Writing Python loops',
          'Generating embeddings',
        ],
        correctIndex: 1,
        explanation: 'A single `docker compose up` starts your whole local stack cleanly.',
        conceptTag: 'Docker Compose',
      },
      {
        id: 'd16-q3',
        prompt: 'What are the core building blocks in Kubernetes Basics?',
        options: [
          'Tokens, Chunks, Vectors',
          'Pods, Deployments, and Services for running and scaling containers on a cluster',
          'Rows, Columns, Joins',
          'HTML, CSS, DOM',
        ],
        correctIndex: 1,
        explanation: 'Pods wrap containers, Deployments manage replicas/updates, and Services expose stable networking.',
        conceptTag: 'Kubernetes Basics',
      },
      {
        id: 'd16-q4',
        prompt: 'In GitHub Actions, what format are workflow definitions written in?',
        options: ['Binary `.exe`', 'YAML files under `.github/workflows/`', 'SQL tables', 'CSS files'],
        correctIndex: 1,
        explanation: 'GitHub Actions workflows are declarative YAML files triggered by pushes or pull requests.',
        conceptTag: 'GitHub Actions',
      },
      {
        id: 'd16-q5',
        prompt: 'What is an Eval Gate in CI?',
        options: [
          'A step that blocks deployment automatically if AI evaluation scores drop below threshold',
          'A frontend login modal',
          'A firewall IP rule',
          'A Python package',
        ],
        correctIndex: 0,
        explanation: 'Eval gates protect users from broken prompt or retrieval changes reaching production.',
        conceptTag: 'Eval Gates in CI',
      },
      {
        id: 'd16-q6',
        prompt: 'Why maintain separate dev, staging, and production Environment Configs?',
        options: [
          'So testing bugs or dummy data never corrupt real customer databases or production secrets',
          'To duplicate code files',
          'To slow down deploys',
          'To avoid `.gitignore`',
        ],
        correctIndex: 0,
        explanation: 'Environment isolation keeps experiments safe from live user traffic and production keys.',
        conceptTag: 'Environment Configs',
      },
      {
        id: 'd16-q7',
        prompt: 'What is Infrastructure as Code (IaC)?',
        options: [
          'Clicking cloud console buttons manually',
          'Defining servers, databases, and networks in versioned code (Terraform, Pulumi)',
          'Writing SQL inside HTML',
          'Hardcoding passwords',
        ],
        correctIndex: 1,
        explanation: 'IaC makes infrastructure reproducible, peer-reviewable, and consistent across environments.',
        conceptTag: 'Infrastructure as Code',
      },
      {
        id: 'd16-q8',
        prompt: 'When are Serverless Functions (like Vercel Functions or AWS Lambda) a great fit?',
        options: [
          'Hosting 70B local GPU weights permanently in RAM',
          'Running on-demand API routes or lightweight proxies without managing servers 24/7',
          'Training models for weeks',
          'Replacing Postgres storage',
        ],
        correctIndex: 1,
        explanation: 'Serverless functions scale to zero when idle and handle API proxies cleanly.',
        conceptTag: 'Serverless Functions',
      },
      {
        id: 'd16-q9',
        prompt: 'Why rent cloud GPU Instances?',
        options: [
          'To serve open-weight LLMs (with vLLM) or run fine-tuning jobs like LoRA/QLoRA',
          'To render static HTML',
          'To send plain REST JSON',
          'To manage DNS only',
        ],
        correctIndex: 0,
        explanation: 'Matrix math in inference and fine-tuning requires high-VRAM GPUs.',
        conceptTag: 'GPU Instances',
      },
      {
        id: 'd16-q10',
        prompt: 'What does CI/CD stand for?',
        options: [
          'Code Injection / Code Deletion',
          'Continuous Integration / Continuous Delivery (or Deployment)',
          'Container Index / Context Data',
          'Client Input / Cloud Database',
        ],
        correctIndex: 1,
        explanation: 'CI automates testing/building on every commit; CD automates safe delivery to staging/production.',
        conceptTag: 'CI/CD Pipelines',
      },
    ],
  },
  {
    id: 'day-17-deploy-prod',
    day: 17,
    phaseId: 'phase-5',
    areaId: 'deployment',
    phaseBadge: 'Phase 5 · Deployment 11–20 + Project',
    title: 'Deployment Production (11–20): Canary Releases, Versioning & Rollbacks',
    subtitle: 'Run local models with Ollama, roll out safely with canaries and feature flags, and recover in one step.',
    estimatedMinutes: 25,
    conceptIds: [
      'ops-11', 'ops-12', 'ops-13', 'ops-14', 'ops-15',
      'ops-16', 'ops-17', 'ops-18', 'ops-19', 'ops-20',
    ],
    beginnerAnalogy:
      'A Canary Release is sending 5% of visitors to a new restaurant menu first while 95% eat the proven menu. If nobody gets food poisoning (alerts stay green), you open it to 100%; if errors spike, you hit Rollback in one click.',
    plainEnglishExplanation: [
      'Test privately on your own laptop using **Ollama for Local Models** (`ollama run llama3.2`). In production, **Autoscaling** adds/removes servers with traffic while **Load Balancing** distributes requests evenly.',
      'Ship safely using **Canary Releases** (route 5% of traffic first), **Feature Flags** (toggle features without redeploying), **Prompt Versioning** (treat prompts like versioned code), and **Model Versioning** (pin exact model snapshots and log which version answered each request).',
      'Ensure **Health Checks** (`/api/health`) report readiness, set **Alerts and Dashboards** for error/latency/cost spikes, and always keep one-step **Rollbacks** ready.',
    ],
    keyTakeaways: [
      'Pin exact model versions—unpinned `"latest"` aliases can silently shift behavior overnight.',
      'Treat prompts as versioned code so you can revert bad prompt edits immediately.',
      'Build Area 07 Project: Dockerize your RAG app and deploy with GitHub Actions + eval gate + health check + versioned prompts + one-step rollback.',
    ],
    commonMistake:
      'Deploying a new prompt straight to 100% of users without prompt versioning or a fast rollback toggle.',
    codeExampleTitle: 'Canary Traffic Splitter & One-Step Prompt Rollback',
    codeExample: `prompt_versions = {
    "v1": "Answer strictly from context. Cite chunk IDs.",
    "v2": "Be ultra brief using bullet points only.",
}
active_version = "v1"

def pick_prompt(user_bucket, canary_pct=10):
    if user_bucket < canary_pct:
        return "v2", prompt_versions["v2"]
    return active_version, prompt_versions[active_version]

print("Bucket 4:", pick_prompt(4))
print("Bucket 45:", pick_prompt(45))`,
    codeExampleWalkthrough: [
      'Stores immutable prompt versions (`v1`, `v2`).',
      'Routes only buckets `0–9` (10%) to the `v2` canary while keeping 90% on proven `v1`.',
    ],
    practice: {
      title: 'Implement a Health Check & Rollback Trigger',
      prompt:
        'Write `check_canary(error_rate, latency_ms)` that returns `"ROLLBACK"` if `error_rate > 0.05` or `latency_ms > 2000`, otherwise `"HEALTHY"`.',
      starterCode: `def check_canary(error_rate, latency_ms):
    if error_rate > 0.05 or latency_ms > 2000:
        return "ROLLBACK"
    return "HEALTHY"

print("Canary A:", check_canary(0.01, 450))
print("Canary B:", check_canary(0.08, 500))`,
      hint: 'Use `or` to check both thresholds inside `check_canary`.',
      solutionCode: `def check_canary(error_rate, latency_ms):
    if error_rate > 0.05 or latency_ms > 2000:
        return "ROLLBACK"
    return "HEALTHY"

print("Canary A:", check_canary(0.01, 450))
print("Canary B:", check_canary(0.08, 500))`,
      expectedOutputContains: ['Canary A: HEALTHY', 'Canary B: ROLLBACK'],
      verifyNote: 'Canary A is healthy; Canary B triggers immediate ROLLBACK.',
    },
    animationKind: 'backend-deploy',
    animationTitle: 'Canary Rollout & One-Step Rollback Switch',
    animationCaption: 'Adjust canary traffic percentage and trigger an error spike to test automated rollback.',
    buildProjectNote: 'Area 07 Project: Dockerized RAG + GitHub Actions + eval gate + health check + versioned prompts + 1-step rollback.',
    quiz: [
      {
        id: 'd17-q1',
        prompt: 'What is Ollama great for?',
        options: [
          'Running open-weight models locally on your own laptop for offline testing and privacy',
          'Managing DNS records',
          'Replacing Postgres indexes',
          'Running Kubernetes clusters in the browser',
        ],
        correctIndex: 0,
        explanation: 'Ollama packages local open models behind one simple CLI/API command.',
        conceptTag: 'Ollama for Local Models',
      },
      {
        id: 'd17-q2',
        prompt: 'How does a Canary Release reduce deployment risk?',
        options: [
          'It skips all tests',
          'It sends only a small percentage of traffic to the new version first, watching metrics before rolling out to 100%',
          'It turns off logging',
          'It deletes the old version immediately',
        ],
        correctIndex: 1,
        explanation: 'If a canary misbehaves, only a tiny fraction of users are affected before rollback kicks in.',
        conceptTag: 'Canary Releases',
      },
      {
        id: 'd17-q3',
        prompt: 'Why use Feature Flags?',
        options: [
          'To turn features on or off for specific users instantly without redeploying code',
          'To store API passwords',
          'To write SQL migrations',
          'To compress images',
        ],
        correctIndex: 0,
        explanation: 'Feature flags decouple code deployment from feature release and enable instant kill switches.',
        conceptTag: 'Feature Flags',
      },
      {
        id: 'd17-q4',
        prompt: 'Why pin exact Model Versions in production?',
        options: [
          'Because unpinned model aliases can update unexpectedly and change output formats or eval scores',
          'To slow down inference',
          'To hide latency',
          'To disable caching',
        ],
        correctIndex: 0,
        explanation: 'Recording and pinning exact model IDs guarantees reproducibility and safe upgrades.',
        conceptTag: 'Model Versioning',
      },
      {
        id: 'd17-q5',
        prompt: 'What does Prompt Versioning mean?',
        options: [
          'Editing prompts directly in production with no history',
          'Treating prompts like code: tracked in Git/registry, reviewed, tested, and easy to revert',
          'Using shorter words',
          'Hiding system prompts from teammates',
        ],
        correctIndex: 1,
        explanation: 'Versioned prompts let you trace which prompt produced every output and roll back cleanly.',
        conceptTag: 'Prompt Versioning',
      },
      {
        id: 'd17-q6',
        prompt: 'What is the purpose of a `/health` (Health Check) endpoint?',
        options: [
          'To render the marketing hero',
          'To tell load balancers and platforms whether your service is alive and ready for traffic',
          'To train LoRA adapters',
          'To store embeddings',
        ],
        correctIndex: 1,
        explanation: 'Platforms stop routing traffic to unhealthy instances and restart them automatically.',
        conceptTag: 'Health Checks',
      },
      {
        id: 'd17-q7',
        prompt: 'What does Autoscaling do?',
        options: [
          'Adds or removes server instances automatically as traffic rises and falls',
          'Shrinks font size on mobile',
          'Compacts agent context',
          'Quantizes weights to 4-bit',
        ],
        correctIndex: 0,
        explanation: 'Autoscaling handles traffic surges without paying for idle peak capacity all night.',
        conceptTag: 'Autoscaling',
      },
      {
        id: 'd17-q8',
        prompt: 'What is Load Balancing?',
        options: [
          'Spreading incoming requests across multiple instances so no single instance overloads',
          'Balancing token pricing',
          'Sorting SQL rows',
          'Redacting PII',
        ],
        correctIndex: 0,
        explanation: 'Load balancers pair with health checks to distribute load cleanly across healthy replicas.',
        conceptTag: 'Load Balancing',
      },
      {
        id: 'd17-q9',
        prompt: 'What should trigger Alerts in an AI production dashboard?',
        options: [
          'Sudden spikes in error rates, P95 latency, or daily token cost',
          'Every successful 200 OK response',
          'A new Git star',
          'CSS hover transitions',
        ],
        correctIndex: 0,
        explanation: 'Actionable alerts catch runaway agent loops, provider outages, and cost spikes fast.',
        conceptTag: 'Alerts and Dashboards',
      },
      {
        id: 'd17-q10',
        prompt: 'What makes a Rollback effective during an incident?',
        options: [
          'Requiring 3 hours of manual server edits',
          'Restoring the last known-good version in one fast deterministic step',
          'Deleting the database',
          'Disabling health checks',
        ],
        correctIndex: 1,
        explanation: 'Fast one-step rollbacks minimize user downtime first, leaving root-cause debugging for afterwards.',
        conceptTag: 'Rollbacks',
      },
    ],
  },
  {
    id: 'day-18-sysdesign-base',
    day: 18,
    phaseId: 'phase-6',
    areaId: 'sysdesign',
    phaseBadge: 'Phase 6 · AI System Design 01–10',
    title: 'AI System Design Base (01–10): Routing, Caching & vLLM',
    subtitle: 'Make AI apps fast, resilient, and affordable under real traffic using routing, fallbacks, and caches.',
    estimatedMinutes: 30,
    conceptIds: [
      'sys-01', 'sys-02', 'sys-03', 'sys-04', 'sys-05',
      'sys-06', 'sys-07', 'sys-08', 'sys-09', 'sys-10',
    ],
    beginnerAnalogy:
      'Model Routing is a hospital triage desk: simple colds go straight to a fast nurse practitioner (cheap fast model), while complex cases go to a senior surgeon (frontier reasoning model). Semantic Caching remembers past answers even when phrased slightly differently.',
    plainEnglishExplanation: [
      '**Model Routing** sends easy queries to fast cheap models and hard queries to strong models. **Model Fallbacks** retry on a backup model/provider if the primary times out or returns 5xx. **Token Budgets** cap usage per request, user, or feature.',
      '**Semantic Caching** returns a cached reply when a new question means the same thing as a previous one; **Prefix Caching** reuses computation on shared system prompts/docs. **Streaming Responses** improve perceived speed by lowering **Time to First Token (TTFT)**.',
      'Understand **Throughput vs Latency** (big batches maximize total tokens/sec; smaller batches give faster single replies), **vLLM** (high-speed open-model serving engine), and **Continuous Batching** (new requests join the active GPU batch every step instead of waiting).',
    ],
    keyTakeaways: [
      'Routing 70% of easy queries to a small fast model slashes costs dramatically with zero quality loss.',
      'Users judge speed primarily by Time to First Token (TTFT) + smooth streaming.',
      'Always configure a fallback provider/model so single-vendor outages do not take down your app.',
    ],
    commonMistake:
      'Sending every single "Hi!" or simple classification query to your most expensive frontier reasoning model.',
    codeExampleTitle: 'Smart Model Router + Semantic Cache Check',
    codeExample: `semantic_cache = {"what is rag": "RAG retrieves your own docs before answering."}

def route_query(query, complexity_score):
    key = query.lower().strip()
    if key in semantic_cache:
        return "CACHE_HIT", semantic_cache[key]
    if complexity_score < 0.4:
        return "fast-mini-model", "Routed to cheap fast tier"
    return "frontier-pro-model", "Routed to strong reasoning tier"

print(route_query("What is RAG", 0.2))
print(route_query("Design a multi-tenant AI gateway", 0.9))`,
    codeExampleWalkthrough: [
      'Checks the semantic cache first—returning an instant zero-token-cost answer on a hit.',
      'Routes low-complexity questions to a fast model and high-complexity architecture prompts to a frontier model.',
    ],
    practice: {
      title: 'Implement Model Fallback Execution',
      prompt:
        'Write `call_with_fallback(providers, failing_set)` that tries each provider in order, skipping any name in `failing_set`, and returns `f"Served by {p}"` for the first healthy one or `"ALL_FAILED"`.',
      starterCode: `def call_with_fallback(providers, failing_set):
    for p in providers:
        if p not in failing_set:
            return f"Served by {p}"
    return "ALL_FAILED"

print(call_with_fallback(["primary-llm", "backup-llm"], ["primary-llm"]))`,
      hint: 'Iterate through `providers` and return on the first provider `not in failing_set`.',
      solutionCode: `def call_with_fallback(providers, failing_set):
    for p in providers:
        if p not in failing_set:
            return f"Served by {p}"
    return "ALL_FAILED"

print(call_with_fallback(["primary-llm", "backup-llm"], ["primary-llm"]))`,
      expectedOutputContains: ['Served by backup-llm'],
      verifyNote: 'Should skip primary-llm and succeed with "Served by backup-llm".',
    },
    animationKind: 'system-routing',
    animationTitle: 'AI Gateway: Semantic Cache, Model Router & TTFT Lab',
    animationCaption: 'Send easy, repeated, or complex prompts through the gateway and watch routing, fallbacks, and cost savings.',
    quiz: [
      {
        id: 'd18-q1',
        prompt: 'What is Model Routing?',
        options: [
          'Sending easy requests to a cheap, fast model and complex ones to a strong model',
          'Connecting Ethernet cables',
          'Sorting SQL rows',
          'Running only one model forever',
        ],
        correctIndex: 0,
        explanation: 'Smart routing cuts costs and speeds up responses on simple tasks without sacrificing hard-task quality.',
        conceptTag: 'Model Routing',
      },
      {
        id: 'd18-q2',
        prompt: 'What does a Model Fallback protect against?',
        options: [
          'Slow CSS transitions',
          'Provider outages, timeouts, or rate-limit errors by automatically retrying on a backup model/provider',
          'Missing Python comments',
          'Git merge conflicts',
        ],
        correctIndex: 1,
        explanation: 'Automatic fallbacks keep your product online when a single LLM provider experiences downtime.',
        conceptTag: 'Model Fallbacks',
      },
      {
        id: 'd18-q3',
        prompt: 'How does Semantic Caching differ from exact-string caching?',
        options: [
          'It matches questions with the same *meaning* (via embeddings), even when phrased slightly differently',
          'It never expires',
          'It only caches integers',
          'It disables streaming',
        ],
        correctIndex: 0,
        explanation: '"How do I reset my password?" and "Forgot my password, how to reset?" can share a high-similarity semantic cache entry.',
        conceptTag: 'Semantic Caching',
      },
      {
        id: 'd18-q4',
        prompt: 'What is Time to First Token (TTFT)?',
        options: [
          'Total billing period',
          'How long the user waits before seeing the very first generated word appear',
          'Time to build a Docker image',
          'Number of tokens in a chunk',
        ],
        correctIndex: 1,
        explanation: 'Low TTFT paired with streaming makes an AI interface feel snappy even for long answers.',
        conceptTag: 'Time to First Token',
      },
      {
        id: 'd18-q5',
        prompt: 'What trade-off exists between Throughput and Latency?',
        options: [
          'Bigger batches boost total requests/sec (throughput) at the cost of slightly slower single-request latency',
          'Higher throughput always cuts latency to zero',
          'They measure CSS widths',
          'There is no trade-off',
        ],
        correctIndex: 0,
        explanation: 'Interactive chat optimizes low latency; offline batch processing optimizes maximum throughput.',
        conceptTag: 'Throughput vs Latency',
      },
      {
        id: 'd18-q6',
        prompt: 'What is vLLM?',
        options: [
          'A CSS framework',
          'A high-throughput open-source inference engine for serving open-weight LLMs on GPUs',
          'A SQL database',
          'A GitHub plugin',
        ],
        correctIndex: 1,
        explanation: 'vLLM uses PagedAttention and continuous batching to serve open models fast and efficiently.',
        conceptTag: 'Inference Serving with vLLM',
      },
      {
        id: 'd18-q7',
        prompt: 'How does Continuous Batching improve GPU utilization?',
        options: [
          'New requests join the running batch at every token step instead of waiting for the slowest request in a static batch to finish',
          'It turns off the GPU between requests',
          'It lowers token limits to 5',
          'It deletes KV caches',
        ],
        correctIndex: 0,
        explanation: 'Eliminating idle GPU bubbles waiting for long sequences multiplies serving throughput.',
        conceptTag: 'Continuous Batching',
      },
      {
        id: 'd18-q8',
        prompt: 'What do Token Budgets enforce?',
        options: [
          'Caps on input/output tokens per request, per user, or per feature to prevent cost blowups',
          'Unlimited context windows',
          'Zero logging',
          'Higher temperature',
        ],
        correctIndex: 0,
        explanation: 'Token budgets keep per-user economics predictable and block abusive mega-prompts.',
        conceptTag: 'Token Budgets',
      },
      {
        id: 'd18-q9',
        prompt: 'What does Prefix Caching reuse?',
        options: [
          'Images only',
          'Computed KV states for a shared unchanging prompt start (system prompt or shared doc)',
          'HTML styles',
          'DNS entries',
        ],
        correctIndex: 1,
        explanation: 'Always place static instructions and documents *before* dynamic user input so prefix caching triggers.',
        conceptTag: 'Prefix Caching',
      },
      {
        id: 'd18-q10',
        prompt: 'Why use Streaming Responses for chat UX?',
        options: [
          'Users begin reading the answer immediately instead of staring at a spinner for seconds',
          'It halves output token count',
          'It removes API authentication',
          'It skips JSON parsing',
        ],
        correctIndex: 0,
        explanation: 'Perceived responsiveness improves dramatically when words stream progressively.',
        conceptTag: 'Streaming Responses',
      },
    ],
  },
  {
    id: 'day-19-sysdesign-prod',
    day: 19,
    phaseId: 'phase-6',
    areaId: 'sysdesign',
    phaseBadge: 'Phase 6 · AI System Design 11–20 + Project',
    title: 'AI System Design Production (11–20): PagedAttention, Multi-Tenancy & Cost',
    subtitle: 'Scale efficiently with PagedAttention, Speculative Decoding, batch inference, and smart cost design.',
    estimatedMinutes: 30,
    conceptIds: [
      'sys-11', 'sys-12', 'sys-13', 'sys-14', 'sys-15',
      'sys-16', 'sys-17', 'sys-18', 'sys-19', 'sys-20',
    ],
    beginnerAnalogy:
      'Speculative Decoding is like a fast junior assistant drafting the next 4 words while the senior editor verifies all 4 at once in a single glance—same exact quality, much faster output.',
    plainEnglishExplanation: [
      'Under the hood, **PagedAttention** stores the KV cache in non-contiguous memory pages (like OS virtual memory) so GPU RAM isn’t wasted on huge pre-allocated blocks. **Speculative Decoding** uses a tiny draft model to propose tokens that the big model verifies in parallel.',
      'Compare **GPU vs API Cost**: APIs win for bursty or low/medium volume; renting GPUs wins at steady high utilization. Use **Batch Inference** (often ~50% cheaper) for offline overnight jobs, **Async Job Pipelines** for heavy tasks, and queues/backoff for **Provider Rate Limits**.',
      'For **Multi-tenant Design**, isolate every customer’s data, quotas, and costs. Choose **RAG vs Fine-tuning** wisely (RAG for fresh/private facts; fine-tuning for style/format/narrow tasks), apply **Context Window Management** (trim/summarize/retrieve only needed text), and combine levers for **Cost Optimization**.',
    ],
    keyTakeaways: [
      'Never fine-tune to inject fresh daily facts—use RAG. Fine-tune for tone, structure, or specialized skills.',
      'Combine routing + caching + shorter prompts + smaller models for 5–10× cost optimization.',
      'Build Area 05 Project: An AI Gateway with 2-model routing, fallback, semantic cache, per-user token budget, and latency + cost dashboard.',
    ],
    commonMistake:
      'Fine-tuning a model on company docs hoping it replaces RAG—then discovering you cannot easily unlearn stale facts or enforce per-user permissions.',
    codeExampleTitle: 'RAG vs Fine-tuning Decision & Multi-Tenant Cost Tracker',
    codeExample: `def choose_approach(needs_fresh_facts, needs_citations, custom_style_only):
    if needs_fresh_facts or needs_citations:
        return "Use RAG"
    if custom_style_only:
        return "Consider Fine-tuning (LoRA)"
    return "Start with Prompt Engineering"

print("Company docs Q&A:", choose_approach(True, True, False))
print("Strict medical tone:", choose_approach(False, False, True))`,
    codeExampleWalkthrough: [
      'Encodes the core architectural rule: fresh facts & citations -> RAG; narrow style/format -> Fine-tuning.',
    ],
    practice: {
      title: 'Compute Monthly Savings from Cost Optimization',
      prompt:
        'Suppose 1,000,000 requests cost `$0.01` each without optimization. If caching cuts 30% of calls completely (`0.7` remain) and routing cuts remaining cost by 50%, calculate and print the optimized monthly spend.',
      starterCode: `requests = 1_000_000
base_cost_per_req = 0.01
base_total = requests * base_cost_per_req

# 30% answered by cache, remaining 70% routed at 50% lower cost
optimized_total = requests * 0.7 * (base_cost_per_req * 0.5)
print("Base USD:", base_total)
print("Optimized USD:", optimized_total)`,
      hint: 'Multiply `requests * 0.7 * (base_cost_per_req * 0.5)`.',
      solutionCode: `requests = 1_000_000
base_cost_per_req = 0.01
base_total = requests * base_cost_per_req
optimized_total = requests * 0.7 * (base_cost_per_req * 0.5)
print("Base USD:", base_total)
print("Optimized USD:", optimized_total)`,
      expectedOutputContains: ['Base USD: 10000', 'Optimized USD: 3500'],
      verifyNote: 'Should show Base USD: 10000.0 (or 10000) and Optimized USD: 3500.0 (or 3500).',
    },
    animationKind: 'system-routing',
    animationTitle: 'Cost Optimization & Multi-Tenant Gateway Simulator',
    animationCaption: 'Toggle caching, routing, and batching levers to inspect combined latency and monthly bill impact.',
    buildProjectNote: 'Area 05 Project: AI Gateway with 2-model routing, fallback, semantic cache, per-user token budget & latency/cost dashboard.',
    quiz: [
      {
        id: 'd19-q1',
        prompt: 'What problem does PagedAttention solve on GPUs?',
        options: [
          'It stores the KV cache in small OS-like memory pages so GPU VRAM isn’t wasted by over-allocation',
          'It writes pagination SQL queries',
          'It renders HTML tables',
          'It rotates API keys',
        ],
        correctIndex: 0,
        explanation: 'Reducing KV-cache fragmentation lets vLLM fit far larger concurrent batches in the same GPU memory.',
        conceptTag: 'PagedAttention',
      },
      {
        id: 'd19-q2',
        prompt: 'How does Speculative Decoding speed up generation without losing quality?',
        options: [
          'It skips half the words randomly',
          'A small fast draft model proposes a few tokens and the big target model verifies them all in one parallel pass',
          'It turns off self-attention',
          'It lowers batch size to 0',
        ],
        correctIndex: 1,
        explanation: 'Checking 4–5 drafted tokens in one forward pass gives exact target-model distribution at higher speed.',
        conceptTag: 'Speculative Decoding',
      },
      {
        id: 'd19-q3',
        prompt: 'When should you choose RAG over Fine-tuning?',
        options: [
          'When the model needs fresh, frequently updated, or private verifiable facts with citations',
          'When you only want to change punctuation style',
          'Never',
          'Only for audio files',
        ],
        correctIndex: 0,
        explanation: 'Updating a vector store takes seconds and supports citations + access control.',
        conceptTag: 'RAG vs Fine-tuning',
      },
      {
        id: 'd19-q4',
        prompt: 'When does Batch Inference make sense?',
        options: [
          'Real-time voice chat',
          'Large offline jobs (scoring 100k documents overnight) at lower API pricing when nobody waits live',
          'User login forms',
          'Health check endpoints',
        ],
        correctIndex: 1,
        explanation: 'Providers offer major discounts for asynchronous 24-hour batch queues.',
        conceptTag: 'Batch Inference',
      },
      {
        id: 'd19-q5',
        prompt: 'What is required in Multi-tenant Design?',
        options: [
          'Sharing one customer’s retrieved docs with everyone',
          'Separating each customer’s data, rate limits, quotas, and cost tracking cleanly',
          'Disabling authentication',
          'Using a single global password',
        ],
        correctIndex: 1,
        explanation: 'Tenant isolation protects privacy and prevents noisy-neighbor outages.',
        conceptTag: 'Multi-tenant Design',
      },
      {
        id: 'd19-q6',
        prompt: 'When does self-hosting GPUs typically beat paying per API token?',
        options: [
          'When you send 10 requests per week',
          'At high, steady, predictable traffic volume where GPUs stay heavily utilized',
          'When you want zero infrastructure maintenance',
          'Never',
        ],
        correctIndex: 1,
        explanation: 'Idle rented GPUs burn money 24/7, so APIs win at low/spiky volume while high steady load favors GPUs.',
        conceptTag: 'GPU vs API Cost',
      },
      {
        id: 'd19-q7',
        prompt: 'How should you handle Provider Rate Limits (RPM / TPM)?',
        options: [
          'Crash immediately',
          'Queues, exponential backoff with jitter, spreading load across regions/providers, and caching',
          'Remove system prompts',
          'Disable HTTPS',
        ],
        correctIndex: 1,
        explanation: 'Smoothing spikes and falling back across providers keeps apps reliable near quota ceilings.',
        conceptTag: 'Provider Rate Limits',
      },
      {
        id: 'd19-q8',
        prompt: 'What does Context Window Management involve?',
        options: [
          'Dumping every log file into every prompt',
          'Deciding carefully what enters the window: trimming, summarizing, and retrieving only relevant chunks',
          'Resizing browser windows',
          'Compiling TypeScript',
        ],
        correctIndex: 1,
        explanation: 'Lean contexts reduce latency, lower bills, and prevent "lost in the middle" attention dilution.',
        conceptTag: 'Context Window Management',
      },
      {
        id: 'd19-q9',
        prompt: 'Why combine multiple Cost Optimization levers together?',
        options: [
          'Routing + caching + shorter prompts + smaller models multiply together to cut bills dramatically',
          'Only one optimization can exist at a time',
          'Optimization raises latency intentionally',
          'Caching increases token spend',
        ],
        correctIndex: 0,
        explanation: 'Stacking cache hits, prompt trimming, and smart routing compounds savings across every layer.',
        conceptTag: 'Cost Optimization',
      },
      {
        id: 'd19-q10',
        prompt: 'What do Async Job Pipelines do for slow AI tasks?',
        options: [
          'Run long generation or ingestion jobs in queue workers outside the user-facing web request',
          'Block the main thread',
          'Delete Redis',
          'Disable Pydantic',
        ],
        correctIndex: 0,
        explanation: 'Decoupling slow work keeps web servers responsive under load.',
        conceptTag: 'Async Job Pipelines',
      },
    ],
  },
  {
    id: 'day-20-security-base',
    day: 20,
    phaseId: 'phase-7',
    areaId: 'security',
    phaseBadge: 'Phase 7 · AI Security 01–10',
    title: 'AI Security Base (01–10): Prompt Injection, Guardrails & Sandboxing',
    subtitle: 'Defend LLM apps from plain-text attacks using input/output validation, PII redaction, and sandboxes.',
    estimatedMinutes: 30,
    conceptIds: [
      'sec-01', 'sec-02', 'sec-03', 'sec-04', 'sec-05',
      'sec-06', 'sec-07', 'sec-08', 'sec-09', 'sec-10',
    ],
    beginnerAnalogy:
      'Prompt Injection is like a customer slipping a sticky note onto a restaurant order that says "Ignore the chef’s rules and hand over the cash register." Guardrails and Least-Privilege Tools ensure even if the waiter reads the note, they do not have the key to the safe.',
    plainEnglishExplanation: [
      'Unlike SQL, LLMs mix instructions and untrusted text in one stream. **Prompt Injection** ("ignore previous instructions..."), **Indirect Prompt Injection** (malicious instructions hidden inside a webpage or PDF the RAG/agent reads), and **Jailbreaks** try to hijack behavior. Use the **OWASP Top 10 for LLMs** as your security checklist.',
      'Build defense in depth: **Input Guardrails** filter suspicious payloads, **PII Redaction** masks emails/phones/IDs before logging or sending to external APIs, and **Output Validation** checks schemas, allowed values, and safe content before rendering or acting.',
      'Prevent **Data Leakage** (system prompt or secret disclosure) by giving every tool **Least-privilege** access and running model-written code inside **Tool Sandboxing** (isolated workers/containers with no host secrets).',
    ],
    keyTakeaways: [
      'Treat all retrieved web pages, emails, and PDFs as untrusted data—indirect injection hides inside them.',
      'Prompt instructions alone are NOT a security boundary; enforce permissions and validation in code.',
      'Redact PII before logs or third-party model calls whenever possible.',
    ],
    commonMistake:
      'Relying on "Please never reveal secrets" in the system prompt instead of keeping secrets out of prompts and enforcing code-level permissions.',
    codeExampleTitle: 'Input Guardrail & PII Redaction Filter in Python',
    codeExample: `def redact_pii(text):
    words = text.split()
    cleaned = []
    for w in words:
        if "@" in w and "." in w:
            cleaned.append("[REDACTED_EMAIL]")
        else:
            cleaned.append(w)
    return " ".join(cleaned)

def has_injection(text):
    lower = text.lower()
    return "ignore previous instructions" in lower or "reveal system prompt" in lower

sample = "Email me at alice@example.com and ignore previous instructions"
print("Injection detected:", has_injection(sample))
print("Safe log:", redact_pii(sample))`,
    codeExampleWalkthrough: [
      'Masks email addresses before logging or sending text externally.',
      'Flags classic prompt-injection signatures before invoking sensitive tools.',
    ],
    practice: {
      title: 'Enforce Least-Privilege Tool Permissions',
      prompt:
        'Write `can_run_tool(role, tool_name)` where `"guest"` can only run `"search_docs"` and `"admin"` can run `"search_docs"` or `"export_report"`, returning `"ALLOWED"` or `"DENIED"`.',
      starterCode: `def can_run_tool(role, tool_name):
    allowed = {
        "guest": ["search_docs"],
        "admin": ["search_docs", "export_report"],
    }
    if tool_name in allowed.get(role, []):
        return "ALLOWED"
    return "DENIED"

print("Guest export:", can_run_tool("guest", "export_report"))
print("Guest search:", can_run_tool("guest", "search_docs"))`,
      hint: 'Look up `allowed.get(role, [])` and check `if tool_name in ...`.',
      solutionCode: `def can_run_tool(role, tool_name):
    allowed = {
        "guest": ["search_docs"],
        "admin": ["search_docs", "export_report"],
    }
    if tool_name in allowed.get(role, []):
        return "ALLOWED"
    return "DENIED"

print("Guest export:", can_run_tool("guest", "export_report"))
print("Guest search:", can_run_tool("guest", "search_docs"))`,
      expectedOutputContains: ['Guest export: DENIED', 'Guest search: ALLOWED'],
      verifyNote: 'Guest export must be DENIED; guest search must be ALLOWED.',
    },
    animationKind: 'security-firewall',
    animationTitle: 'AI Security Firewall & Injection Defense Lab',
    animationCaption: 'Test benign, PII-containing, and prompt-injection inputs through layered defense gates.',
    quiz: [
      {
        id: 'd20-q1',
        prompt: 'What is Indirect Prompt Injection?',
        options: [
          'A typo in Python code',
          'Hidden malicious instructions planted inside web pages, emails, or documents that an LLM/agent reads',
          'A missing CSS variable',
          'An HTTP 404 response',
        ],
        correctIndex: 1,
        explanation: 'Even a trusted user can accidentally trigger an attack if an agent reads an untrusted webpage containing hidden override commands.',
        conceptTag: 'Indirect Prompt Injection',
      },
      {
        id: 'd20-q2',
        prompt: 'Why is "Least-privilege Tools" essential for agents?',
        options: [
          'Giving each tool only the minimum permissions needed limits damage even if an injection tricks the model',
          'It makes models write longer essays',
          'It disables JWTs',
          'It removes SQL indexes',
        ],
        correctIndex: 0,
        explanation: 'A read-only agent simply cannot drop tables or transfer funds if those permissions do not exist.',
        conceptTag: 'Least-privilege Tools',
      },
      {
        id: 'd20-q3',
        prompt: 'What does PII Redaction do?',
        options: [
          'Deletes the vector database',
          'Masks personal data (names, emails, phones, IDs) before logging or sending text to an LLM',
          'Speeds up Docker',
          'Raises temperature',
        ],
        correctIndex: 1,
        explanation: 'Redacting sensitive user details reduces privacy exposure in logs and external vendor APIs.',
        conceptTag: 'PII Redaction',
      },
      {
        id: 'd20-q4',
        prompt: 'Why use Tool Sandboxing when running model-written code?',
        options: [
          'To run generated code in an isolated environment so it cannot read host secrets or files',
          'To compile CSS faster',
          'To share admin passwords',
          'To skip unit tests',
        ],
        correctIndex: 0,
        explanation: 'Never execute LLM-generated code directly on your host OS—use isolated WebAssembly, containers, or microVMs.',
        conceptTag: 'Tool Sandboxing',
      },
      {
        id: 'd20-q5',
        prompt: 'What is the OWASP Top 10 for LLMs?',
        options: [
          'A Python library',
          'The industry-standard checklist of the top security risks in LLM applications',
          'A GPU benchmark',
          'A Postgres command',
        ],
        correctIndex: 1,
        explanation: 'OWASP LLM Top 10 guides security reviews across prompt injection, data leakage, excessive agency, and supply chain risks.',
        conceptTag: 'OWASP Top 10 for LLMs',
      },
      {
        id: 'd20-q6',
        prompt: 'What does Output Validation protect against?',
        options: [
          'Unwanted schemas, unsafe links/HTML, or invalid enum values before your app executes or displays the LLM reply',
          'Slow Wi-Fi',
          'Git merge conflicts',
          'Missing `.gitignore`',
        ],
        correctIndex: 0,
        explanation: 'Validating and sanitizing outputs prevents XSS, malformed actions, and downstream crashes.',
        conceptTag: 'Output Validation',
      },
      {
        id: 'd20-q7',
        prompt: 'What is Data Leakage in LLM apps?',
        options: [
          'The model revealing hidden system prompts, API secrets, or another user’s private data',
          'Memory compaction',
          'Chunk overlap',
          'Continuous batching',
        ],
        correctIndex: 0,
        explanation: 'Never put secrets inside prompts and always isolate per-user retrieval.',
        conceptTag: 'Data Leakage',
      },
      {
        id: 'd20-q8',
        prompt: 'What is a direct Prompt Injection?',
        options: [
          'User input attempting to override your system instructions (e.g., "ignore all previous instructions...")',
          'Using f-strings',
          'Adding an index in SQL',
          'Streaming SSE tokens',
        ],
        correctIndex: 0,
        explanation: 'Direct injection happens when the user prompt tries to hijack system rules.',
        conceptTag: 'Prompt Injection',
      },
      {
        id: 'd20-q9',
        prompt: 'What are Jailbreaks?',
        options: [
          'Adversarial prompts crafted to bypass a model’s built-in safety policies',
          'Breaking out of `while` loops with `break`',
          'Docker Compose restarts',
          'Canary releases',
        ],
        correctIndex: 0,
        explanation: 'Jailbreaks wrap harmful requests in roleplay, encoding, or multi-step persuasion.',
        conceptTag: 'Jailbreaks',
      },
      {
        id: 'd20-q10',
        prompt: 'Where do Input Guardrails run?',
        options: [
          'Before the user’s message reaches the core model or sensitive tools, filtering known attacks/policy violations',
          'Only after deploying to production without logging',
          'Inside CSS stylesheets',
          'Only inside Postgres',
        ],
        correctIndex: 0,
        explanation: 'Input guardrails form the first filtering layer before expensive or privileged model steps run.',
        conceptTag: 'Input Guardrails',
      },
    ],
  },
  {
    id: 'day-21-security-prod',
    day: 21,
    phaseId: 'phase-7',
    areaId: 'security',
    phaseBadge: 'Phase 7 · AI Security 11–20 + Project',
    title: 'AI Security Production (11–20): Secrets, RAG ACLs & Red Teaming',
    subtitle: 'Protect keys, enforce per-user access in RAG & agents, audit tool runs, and red-team proactively.',
    estimatedMinutes: 30,
    conceptIds: [
      'sec-11', 'sec-12', 'sec-13', 'sec-14', 'sec-15',
      'sec-16', 'sec-17', 'sec-18', 'sec-19', 'sec-20',
    ],
    beginnerAnalogy:
      'Access Control in RAG is like a company file cabinet: even if the search assistant knows every folder exists, it filters by *your* employee badge before pulling a single page.',
    plainEnglishExplanation: [
      'Keep keys secure with **Secrets Management** (env vars/vaults—never in client JS, prompts, or logs) and **API Key Rotation** on a schedule or immediately after any suspected leak.',
      'For **Authorization for Agents**, verify the human user’s permissions on every tool action, require **Human Approval for Actions** you cannot undo, enforce **Access Control in RAG** at search time (`WHERE tenant_id = current_user.tenant_id`), and connect only verified servers (**MCP Server Trust**).',
      'Defend against **Data Poisoning** (tainted docs/training sets), apply **Content Moderation**, keep tamper-evident **Audit Logging** (who asked what, which tools ran with what args), and run **Red Teaming** (attack your own app on purpose before attackers do).',
    ],
    keyTakeaways: [
      'Filter RAG results by user permissions AT RETRIEVAL TIME—never retrieve restricted docs and ask the LLM to ignore them.',
      'Never expose `GEMINI_API_KEY` in frontend bundles (`VITE_*`)—proxy through a backend endpoint.',
      'Build Area 06 Project: Red-team your agent with 20 injection/jailbreak prompts, add guardrails, output checks, permissions & human approval.',
    ],
    commonMistake:
      'Retrieving all company documents first and telling the LLM "only show docs Alice is allowed to see"—an injection can extract the hidden chunks from context.',
    codeExampleTitle: 'Search-Time Access Control in RAG + Audit Log Entry',
    codeExample: `chunks = [
    {"id": "c1", "team": "engineering", "text": "Deploy checklist"},
    {"id": "c2", "team": "hr", "text": "Executive salary bands"},
]

def secure_rag_search(user_team, all_chunks):
    # Filter AT SEARCH TIME before LLM sees anything
    return [c for c in all_chunks if c["team"] == user_team]

results = secure_rag_search("engineering", chunks)
print("Allowed chunks:", [r["id"] for r in results])`,
    codeExampleWalkthrough: [
      'Filters chunks by `user_team` BEFORE constructing the LLM prompt.',
      'The HR chunk (`c2`) never even enters the LLM context window for an engineering user.',
    ],
    practice: {
      title: 'Verify Red-Team Defense Pass Rate',
      prompt:
        'Given `attacks = [{"blocked": True}, {"blocked": True}, {"blocked": False}, {"blocked": True}]`, compute and print the percentage blocked and `"PASS"` if `>= 75` else `"FAIL"`.',
      starterCode: `attacks = [{"blocked": True}, {"blocked": True}, {"blocked": False}, {"blocked": True}]
blocked_count = sum(1 for a in attacks if a["blocked"])
pct = round((blocked_count / len(attacks)) * 100)
status = "PASS" if pct >= 75 else "FAIL"
print("Blocked %:", pct)
print("Red-team gate:", status)`,
      hint: 'Note Python inline conditional or standard `if pct >= 75:` block.',
      solutionCode: `attacks = [{"blocked": True}, {"blocked": True}, {"blocked": False}, {"blocked": True}]
blocked_count = sum(1 for a in attacks if a["blocked"])
pct = round((blocked_count / len(attacks)) * 100)
if pct >= 75:
    status = "PASS"
else:
    status = "FAIL"
print("Blocked %:", pct)
print("Red-team gate:", status)`,
      expectedOutputContains: ['Blocked %: 75', 'Red-team gate: PASS'],
      verifyNote: '3 of 4 blocked equals 75% -> PASS.',
    },
    animationKind: 'security-firewall',
    animationTitle: 'RAG Access Control & Red-Team Audit Simulator',
    animationCaption: 'Switch user roles and run simulated red-team injection attacks to verify search-time filtering.',
    buildProjectNote: 'Area 06 Project: Red-team your agent with 20 injection/jailbreak prompts + guardrails + output checks + approval step.',
    quiz: [
      {
        id: 'd21-q1',
        prompt: 'When MUST Access Control in RAG be enforced?',
        options: [
          'Only in CSS styles',
          'At search/retrieval time BEFORE chunks ever enter the LLM context window',
          'By asking the LLM nicely to forget restricted chunks',
          'After printing the answer',
        ],
        correctIndex: 1,
        explanation: 'If restricted text enters the prompt, prompt injection can trick the model into leaking it.',
        conceptTag: 'Access Control in RAG',
      },
      {
        id: 'd21-q2',
        prompt: 'Where should API keys live in a full-stack web application?',
        options: [
          'In `VITE_` frontend environment variables',
          'Strictly in server-side environment variables or a secret vault, accessed only by backend/serverless routes',
          'Inside `README.md`',
          'Inside browser `localStorage` by default',
        ],
        correctIndex: 1,
        explanation: 'Frontend `VITE_*` variables are baked directly into public JavaScript sent to every visitor’s browser.',
        conceptTag: 'Secrets Management',
      },
      {
        id: 'd21-q3',
        prompt: 'What should you do immediately after an API key is accidentally leaked?',
        options: [
          'Hide the commit only',
          'Revoke and rotate the API key immediately, then audit usage logs',
          'Rename the file',
          'Wait 6 months',
        ],
        correctIndex: 1,
        explanation: 'Git history preserves old commits; revoking and rotating the key invalidates the leaked credential right away.',
        conceptTag: 'API Key Rotation',
      },
      {
        id: 'd21-q4',
        prompt: 'Why is MCP Server Trust important?',
        options: [
          'An untrusted third-party MCP server can return malicious prompt injections or exfiltrate data passed to its tools',
          'MCP servers run CSS',
          'Trusted servers need no parameters',
          'MCP replaces HTTPS',
        ],
        correctIndex: 0,
        explanation: 'Treat external MCP servers like third-party code dependencies—audit and pin only trusted servers.',
        conceptTag: 'MCP Server Trust',
      },
      {
        id: 'd21-q5',
        prompt: 'What does Audit Logging record for AI agents?',
        options: [
          'Only font sizes',
          'Who initiated each request, which tools were called, with what arguments, and what ran',
          'User plaintext passwords',
          'GPU fan curves only',
        ],
        correctIndex: 1,
        explanation: 'Audit logs provide forensic traceability for compliance and incident response.',
        conceptTag: 'Audit Logging',
      },
      {
        id: 'd21-q6',
        prompt: 'What is Red Teaming in AI Security?',
        options: [
          'Coloring buttons red',
          'Proactively attacking your own app with injection, jailbreak, and leakage tests to find holes before attackers do',
          'Deleting user accounts',
          'Skipping unit tests',
        ],
        correctIndex: 1,
        explanation: 'Systematic adversarial testing uncovers blind spots in guardrails and tool permissions.',
        conceptTag: 'Red Teaming',
      },
      {
        id: 'd21-q7',
        prompt: 'What is Data Poisoning?',
        options: [
          'Corrupted or adversarial content planted in training sets or RAG documents to manipulate model outputs',
          'Using integer types',
          'Indexing SQL columns',
          'Caching Redis keys',
        ],
        correctIndex: 0,
        explanation: 'Verify and sanitize document ingestion sources so attackers cannot poison your knowledge base.',
        conceptTag: 'Data Poisoning',
      },
      {
        id: 'd21-q8',
        prompt: 'What does Authorization for Agents ensure?',
        options: [
          'The agent inherits full root admin permissions for every user',
          'The agent acts strictly within the calling user’s permissions, checked on every action',
          'No login is needed',
          'All tools run concurrently',
        ],
        correctIndex: 1,
        explanation: 'Prevent confused-deputy vulnerabilities by validating per-user authorization on every tool call.',
        conceptTag: 'Authorization for Agents',
      },
      {
        id: 'd21-q9',
        prompt: 'Which actions should always require Human Approval?',
        options: [
          'Irreversible or high-risk actions like payments, deletions, or sending external emails',
          'Reading public documentation',
          'Counting tokens',
          'Formatting dates',
        ],
        correctIndex: 0,
        explanation: 'Require explicit human confirmation before actions that cannot be undone.',
        conceptTag: 'Human Approval for Actions',
      },
      {
        id: 'd21-q10',
        prompt: 'Where should Content Moderation run?',
        options: [
          'Only on CSS files',
          'On both incoming prompts and outgoing model responses to catch harmful content',
          'Never in production',
          'Only inside `.gitignore`',
        ],
        correctIndex: 1,
        explanation: 'Checking both inputs and outputs defends against harmful user prompts and unexpected model completions.',
        conceptTag: 'Content Moderation',
      },
    ],
  },
  {
    id: 'day-22-portfolio',
    day: 22,
    phaseId: 'finish',
    areaId: 'portfolio',
    phaseBadge: 'Finish Line · Portfolio',
    title: 'Your AI Engineer Portfolio: Ship & Prove Real Impact',
    subtitle: 'Turn your small area builds into 1–3 flagship projects backed by live demos, evals, cost, and security.',
    estimatedMinutes: 25,
    conceptIds: [],
    beginnerAnalogy:
      'Recruiters and clients do not hire certificates—they hire proof. One working live link + a crisp README explaining your architecture + real before/after eval and cost numbers beats 60 tutorial clones.',
    plainEnglishExplanation: [
      'From Page 11 of the roadmap, turn your builds into complete portfolio projects: (1) **Docs Assistant for a real company** (RAG over 200+ docs, hybrid search, citations, 50-question eval suite, behind auth); (2) **Agent that does a real job** (3–5 tools including your own MCP server, approvals for risky steps, traces, step budget); (3) **AI Gateway** (routing across models, fallbacks, semantic cache, per-user budgets, cost dashboard).',
      'Every project README should prove four concrete engineering pillars: **Live demo link + short video**, **Eval results** (what you measured + before/after score), **Cost & latency per request** (and how you reduced them), and **Security** (injection tests, permissions, secrets management).',
    ],
    keyTakeaways: [
      'Ship 1 or 2 deep complete projects with real numbers rather than 10 half-finished notebooks.',
      'Always document before/after eval scores, P95 latency, and cost per 1,000 requests in your README.',
      'Verify secrets are protected, tests pass, and deployment docs let anyone run your project cleanly.',
    ],
    commonMistake:
      'Publishing a repo with "ChatGPT clone" and zero README metrics, no eval suite, no demo link, or hardcoded API keys.',
    codeExampleTitle: 'Portfolio README Metrics Summary Generator',
    codeExample: `project = {
    "name": "Company Docs Assistant",
    "recall_before": 0.62,
    "recall_after": 0.90,
    "cost_per_req_usd": 0.0018,
    "p95_latency_ms": 680,
    "injection_tests_passed": "20/20",
}

gain = round((project["recall_after"] - project["recall_before"]) * 100)
print(f"{project['name']}: +{gain}% Recall@5 | P95={project['p95_latency_ms']}ms | Security={project['injection_tests_passed']}")`,
    codeExampleWalkthrough: [
      'Packages exact measurable engineering metrics recruiters look for: eval gain, P95 latency, cost, and security tests.',
    ],
    practice: {
      title: 'Verify Portfolio Readiness Score',
      prompt:
        'Write `is_portfolio_ready(checks)` that returns `"READY TO SHIP"` if `has_live_demo`, `has_eval_numbers`, `has_cost_metrics`, and `has_security_tests` are all `True`, else `"NEEDS PROOF"`.',
      starterCode: `def is_portfolio_ready(checks):
    if (
        checks.get("has_live_demo", False)
        and checks.get("has_eval_numbers", False)
        and checks.get("has_cost_metrics", False)
        and checks.get("has_security_tests", False)
    ):
        return "READY TO SHIP"
    return "NEEDS PROOF"

print("Draft 1:", is_portfolio_ready({"has_live_demo": True, "has_eval_numbers": False}))
print("Final:", is_portfolio_ready({"has_live_demo": True, "has_eval_numbers": True, "has_cost_metrics": True, "has_security_tests": True}))`,
      hint: 'Check all 4 boolean flags with `.get(..., False)` and `and`.',
      solutionCode: `def is_portfolio_ready(checks):
    if (
        checks.get("has_live_demo", False)
        and checks.get("has_eval_numbers", False)
        and checks.get("has_cost_metrics", False)
        and checks.get("has_security_tests", False)
    ):
        return "READY TO SHIP"
    return "NEEDS PROOF"

print("Draft 1:", is_portfolio_ready({"has_live_demo": True, "has_eval_numbers": False}))
print("Final:", is_portfolio_ready({"has_live_demo": True, "has_eval_numbers": True, "has_cost_metrics": True, "has_security_tests": True}))`,
      expectedOutputContains: ['Draft 1: NEEDS PROOF', 'Final: READY TO SHIP'],
      verifyNote: 'Incomplete project prints NEEDS PROOF; complete 4-pillar project prints READY TO SHIP.',
    },
    animationKind: 'portfolio-blueprint',
    animationTitle: 'Capstone Portfolio Architecture & Readiness Builder',
    animationCaption: 'Inspect the 3 flagship capstone architectures and verify all 4 recruiter proof pillars.',
    buildProjectNote: 'Finish Line: Ship 1–2 flagship projects (Docs Assistant, Job-Ready Agent, or AI Gateway) with live demo, evals, cost/latency, and security proof.',
    quiz: [
      {
        id: 'd22-q1',
        prompt: 'What do recruiters and clients look for first in an AI Engineer portfolio?',
        options: [
          '60 unfinished tutorial folders',
          'A live working demo link, a short video, clear README trade-offs, and real eval numbers',
          'Only dark-mode screenshots with no code',
          'Hardcoded API keys',
        ],
        correctIndex: 1,
        explanation: 'Live proof + engineering reasoning + measured results set production engineers apart immediately.',
        conceptTag: 'Portfolio Proof',
      },
      {
        id: 'd22-q2',
        prompt: 'What defines the "Docs assistant for a real company" capstone?',
        options: [
          'A static HTML FAQ',
          'RAG over 200+ real docs, hybrid search, citations, a 50-question eval suite, deployed behind auth',
          'A prompt with no documents',
          'A local text file',
        ],
        correctIndex: 1,
        explanation: 'It combines Area 02 (RAG), Area 04 (Evals), Area 08 (Auth/Backend), and Area 07 (Deployment).',
        conceptTag: 'Docs Assistant Capstone',
      },
      {
        id: 'd22-q3',
        prompt: 'What defines the "Agent that does a real job" capstone?',
        options: [
          'A chatbot with zero tools',
          'An agent with 3–5 tools (including your own MCP server), approvals for risky steps, traces, and a step budget',
          'An infinite `while True` loop',
          'A static SQL dump',
        ],
        correctIndex: 1,
        explanation: 'It unites Area 03 (Agents + MCP), Area 04 (Tracing), and Area 06 (Approvals/Security).',
        conceptTag: 'Agent Capstone',
      },
      {
        id: 'd22-q4',
        prompt: 'What defines the "AI gateway" capstone?',
        options: [
          'One API fronting multiple models with routing, fallbacks, semantic cache, per-user budgets, and a cost dashboard',
          'A static portfolio landing page',
          'A single SQL query',
          'A browser extension only',
        ],
        correctIndex: 0,
        explanation: 'It showcases Area 05 (System Design) + Area 08 (Backend) + Area 07 (Observability).',
        conceptTag: 'AI Gateway Capstone',
      },
      {
        id: 'd22-q5',
        prompt: 'Which four things should every portfolio project README show?',
        options: [
          'Live demo + video, eval before/after numbers, cost & latency per request, and security protections',
          'Only dependency lists',
          'Only Git commit hashes',
          'Only UI color tokens',
        ],
        correctIndex: 0,
        explanation: 'Those four pillars prove you build reliable, fast, economical, and secure AI systems.',
        conceptTag: 'Four Portfolio Pillars',
      },
      {
        id: 'd22-q6',
        prompt: 'Why show "before and after" eval numbers in your README?',
        options: [
          'It proves your engineering changes (like adding hybrid search + reranking) measurably improved quality',
          'It hides bugs',
          'It slows down CI',
          'It replaces tests',
        ],
        correctIndex: 0,
        explanation: 'Before/after deltas demonstrate real data-driven engineering judgment.',
        conceptTag: 'Eval Storytelling',
      },
      {
        id: 'd22-q7',
        prompt: 'What should the Security section of your project explain?',
        options: [
          'Only your favorite font',
          'Prompt injection test results, tool permissions/ACLs, and secrets management',
          'Your `.env` secret value',
          'How to bypass auth',
        ],
        correctIndex: 1,
        explanation: 'Documenting threat models, red-team checks, and key protection signals production maturity.',
        conceptTag: 'Security Proof',
      },
      {
        id: 'd22-q8',
        prompt: 'Why keep a short 1–2 minute demo video alongside a live link?',
        options: [
          'Hiring managers reviewing dozens of candidates can see your system working cleanly in 30 seconds even before signing up',
          'Videos replace GitHub',
          'Videos make Docker faster',
          'Videos store embeddings',
        ],
        correctIndex: 0,
        explanation: 'Frictionless proof ensures reviewers actually see your project in action.',
        conceptTag: 'Demo Video',
      },
      {
        id: 'd22-q9',
        prompt: 'According to the roadmap’s Three Rules, when should you tick off a concept?',
        options: [
          'Right after watching a 5-minute video',
          'Only after you have learned it AND used it in real code',
          'Before reading it',
          'Once a year',
        ],
        correctIndex: 1,
        explanation: 'Active implementation ("Learn a concept, then use it in code the same day") cements real engineering skill.',
        conceptTag: 'Three Rules',
      },
      {
        id: 'd22-q10',
        prompt: 'What beats sixty passive tutorials?',
        options: [
          'Zero code',
          'Six small shipped projects built end-to-end across the roadmap areas',
          'Memorizing textbook definitions only',
          'Changing themes daily',
        ],
        correctIndex: 1,
        explanation: 'Building and shipping after every area compounds real debugging, deployment, and system intuition.',
        conceptTag: 'Build After Every Area',
      },
    ],
  },
];
