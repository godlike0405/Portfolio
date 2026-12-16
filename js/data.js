/* =========================================================
   Portfolio content — edit this file to update the site.
   ========================================================= */

const YEARS_EXPERIENCE = "10+";

const PROFILE = {
  name: "Michael Lee",
  firstName: "MICHAEL",
  lastName: "LEE",
  role: "Senior AI & Software Engineer",
  location: "Singapore",
  github: "https://github.com/godlike0405",
  resume: "Michael_Lee_Resume.pdf",
  email: "ronindev.mf@gmail.com",
  linkedin: "https://www.linkedin.com/in/michael-lee-828641454/",
  summary:
    `I’m a senior AI and software engineer with ${YEARS_EXPERIENCE} years of experience in software development. I build production backend systems, data platforms, and LLM applications for media, manufacturing, and enterprise clients. I specialize in RAG architectures, agentic workflows, LLM evaluation, and cloud-native services on AWS and Azure — from hybrid retrieval and document intelligence to Kafka pipelines and Kubernetes deployments — with a consistent focus on measurable quality, cost, and reliability.`,
};

/* Hero stats (4 tiles). `color` is optional. */
const STATS = [
  { value: YEARS_EXPERIENCE, label: "YEARS EXP" },
  { value: "92%", label: "GROUNDED", color: "#22d3ee" },
  { value: "120K", label: "DOCS / MO", color: "#c084fc" },
  { value: "35%", label: "COST CUT" },
];

/* Bios cycled by the "GENERATE NEW BIO" button. <strong> is allowed. */
const BIOS = [
  `Senior AI & Software Engineer with <strong>${YEARS_EXPERIENCE} years</strong> of experience. I build production backends, data platforms, and <strong>LLM applications</strong> on AWS and Azure.`,
  "Led an <strong>LLM case-management copilot</strong> on Azure OpenAI, LangGraph, and FastAPI that <strong>cut caseworker research time by 40%</strong>.",
  "Architected <strong>hybrid retrieval</strong> (BM25 + pgvector + cross-encoder reranking) over 2M+ chunks, lifting answer groundedness from <strong>71% to 92%</strong>.",
  "Built a <strong>document-intelligence pipeline</strong> for 30+ form types, processing <strong>~120K documents a month at 96% field accuracy</strong>.",
  "Wired an <strong>LLM evaluation harness into CI</strong> and cut monthly inference cost <strong>35%</strong> with semantic caching and model routing.",
  "Now authoring <strong>Terminal-Bench style agentic tasks</strong>, rubrics, and RLHF critiques for <strong>Snorkel AI, Handshake AI, AfterQuery, and Mercor</strong>.",
  "At Henkel, migrated a B2B ordering monolith to <strong>Next.js + Node.js microservices on AKS</strong>, cutting p95 load from <strong>4.1s to 1.3s</strong>.",
  "Designed <strong>Kafka-based SAP ↔ e-commerce sync</strong> for orders and inventory, <strong>reducing stock discrepancies by 60%</strong>.",
  "At TiVo, normalized <strong>10M+ titles from 100+ providers</strong> and helped run a recommendation API at <strong>~15K req/s, p99 under 80ms</strong>.",
  "B.S. in Computer Science from <strong>Shanghai Jiao Tong University</strong>. Fluent in <strong>Python, TypeScript, Go, and Java</strong>.",
];

/* Technologies section. `mono: true` renders a dark logo in white. */
const DI = "https://cdn.jsdelivr.net/gh/devicons/devicon/icons";
const SI = "https://cdn.simpleicons.org";
const SKILLS = [
  {
    label: "Languages",
    items: [
      { name: "Python", icon: `${DI}/python/python-original.svg`, docs: "https://docs.python.org/3/" },
      { name: "TypeScript", icon: `${DI}/typescript/typescript-original.svg`, docs: "https://www.typescriptlang.org/docs/" },
      { name: "JavaScript", icon: `${DI}/javascript/javascript-original.svg`, docs: "https://developer.mozilla.org/docs/Web/JavaScript" },
      { name: "Go", icon: `${DI}/go/go-original-wordmark.svg`, docs: "https://go.dev/doc/" },
      { name: "Java", icon: `${DI}/java/java-original.svg`, docs: "https://docs.oracle.com/en/java/" },
      { name: "SQL", icon: `${DI}/azuresqldatabase/azuresqldatabase-original.svg`, docs: "https://www.postgresql.org/docs/current/sql.html" },
    ],
  },
  {
    label: "AI & LLM",
    items: [
      { name: "PyTorch", icon: `${DI}/pytorch/pytorch-original.svg`, docs: "https://pytorch.org/docs/" },
      { name: "Hugging Face", icon: `${SI}/huggingface`, docs: "https://huggingface.co/docs" },
      { name: "LangChain", icon: `${SI}/langchain/5eead4`, docs: "https://python.langchain.com/" },
      { name: "LangGraph", icon: `${SI}/langgraph/5eead4`, docs: "https://langchain-ai.github.io/langgraph/" },
      { name: "Claude", icon: `${SI}/claude`, docs: "https://docs.anthropic.com/" },
      { name: "OpenAI", icon: null, docs: "https://platform.openai.com/docs" },
    ],
  },
  {
    label: "Backend",
    items: [
      { name: "FastAPI", icon: `${DI}/fastapi/fastapi-original.svg`, docs: "https://fastapi.tiangolo.com/" },
      { name: "Django", icon: `${DI}/django/django-plain.svg`, docs: "https://docs.djangoproject.com/", mono: true },
      { name: "Node.js", icon: `${DI}/nodejs/nodejs-original.svg`, docs: "https://nodejs.org/en/docs" },
      { name: "Next.js", icon: `${SI}/nextdotjs/white`, docs: "https://nextjs.org/docs" },
      { name: "Spring Boot", icon: `${DI}/spring/spring-original.svg`, docs: "https://spring.io/projects/spring-boot" },
      { name: "GraphQL", icon: `${DI}/graphql/graphql-plain.svg`, docs: "https://graphql.org/learn/" },
    ],
  },
  {
    label: "Data",
    items: [
      { name: "PostgreSQL", icon: `${DI}/postgresql/postgresql-original.svg`, docs: "https://www.postgresql.org/docs/" },
      { name: "Redis", icon: `${DI}/redis/redis-original.svg`, docs: "https://redis.io/docs/" },
      { name: "Kafka", icon: `${DI}/apachekafka/apachekafka-original.svg`, docs: "https://kafka.apache.org/documentation/", mono: true },
      { name: "Spark", icon: `${DI}/apachespark/apachespark-original.svg`, docs: "https://spark.apache.org/docs/latest/" },
      { name: "Airflow", icon: `${DI}/apacheairflow/apacheairflow-original.svg`, docs: "https://airflow.apache.org/docs/" },
      { name: "Databricks", icon: `${SI}/databricks`, docs: "https://docs.databricks.com/" },
    ],
  },
  {
    label: "Cloud & DevOps",
    items: [
      { name: "AWS", icon: "https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg", docs: "https://docs.aws.amazon.com/", mono: true },
      { name: "Azure", icon: `${DI}/azure/azure-original.svg`, docs: "https://learn.microsoft.com/azure/" },
      { name: "GCP", icon: `${DI}/googlecloud/googlecloud-original.svg`, docs: "https://cloud.google.com/docs" },
      { name: "Docker", icon: `${DI}/docker/docker-original.svg`, docs: "https://docs.docker.com/" },
      { name: "Kubernetes", icon: `${DI}/kubernetes/kubernetes-original.svg`, docs: "https://kubernetes.io/docs/" },
      { name: "Terraform", icon: `${DI}/terraform/terraform-original.svg`, docs: "https://developer.hashicorp.com/terraform/docs" },
    ],
  },
  {
    label: "Tooling",
    items: [
      { name: "GitHub Actions", icon: `${DI}/githubactions/githubactions-original.svg`, docs: "https://docs.github.com/actions" },
      { name: "Git", icon: `${DI}/git/git-original.svg`, docs: "https://git-scm.com/doc" },
      { name: "pytest", icon: `${DI}/pytest/pytest-original.svg`, docs: "https://docs.pytest.org/" },
      { name: "Bash", icon: `${DI}/bash/bash-original.svg`, docs: "https://www.gnu.org/software/bash/manual/", mono: true },
      { name: "Prometheus", icon: `${DI}/prometheus/prometheus-original.svg`, docs: "https://prometheus.io/docs/" },
      { name: "Grafana", icon: `${DI}/grafana/grafana-original.svg`, docs: "https://grafana.com/docs/" },
    ],
  },
];

/* Extra skills shown as chips under the technology grid. */
const EXTRA_SKILLS = [
  "RAG", "Agentic Workflows", "LLM Evaluation", "RLHF", "LoRA Fine-Tuning", "Prompt Engineering",
  "LlamaIndex", "Azure OpenAI", "pgvector", "Terminal-Bench", "CI/CD", "REST", "Kafka Streams",
];

/* About → Tech Arsenal skill bars (0–100). */
const ARSENAL = [
  {
    title: "AI & LLM Systems",
    gradient: "linear-gradient(to right, #60a5fa, #a855f7)",
    items: [
      { name: "RAG & Hybrid Retrieval", level: 95 },
      { name: "Agentic Workflows", level: 92 },
      { name: "LLM Evaluation", level: 94 },
      { name: "Fine-Tuning (LoRA)", level: 82 },
    ],
  },
  {
    title: "Backend & Data",
    gradient: "linear-gradient(to right, #4ade80, #3b82f6)",
    items: [
      { name: "Python / FastAPI", level: 96 },
      { name: "TypeScript / Node", level: 88 },
      { name: "Java / Spring Boot", level: 84 },
      { name: "Kafka & Streaming", level: 88 },
    ],
  },
  {
    title: "Cloud & DevOps",
    gradient: "linear-gradient(to right, #c084fc, #ec4899)",
    items: [
      { name: "Azure", level: 92 },
      { name: "AWS", level: 86 },
      { name: "Kubernetes", level: 84 },
      { name: "Terraform", level: 80 },
    ],
  },
];

/* About → timeline. type: "experience" | "education" | "current" */
const TIMELINE = [
  {
    year: "Jun 2026 – Present · Remote",
    title: "AI Evaluation & Benchmark Engineer",
    org: "Snorkel AI · Handshake AI · AfterQuery · Mercor (Contract)",
    type: "current",
    points: [
      "Authored terminal-based coding and agentic tasks for Terminus 2nd Edition and Terminus-3-Prod, with Dockerized environments, reference solutions, and automated test suites.",
      "Delivered task authoring, validation, and repair on Sentinel Ultra, Geranium, EK-Mojave, and Suite Life production projects, consistently passing expert review.",
      "Worked on Kepler at AfterQuery, writing expert-level tasks and grading rubrics that probe frontier model reasoning.",
      "Currently on Condor-v2 at Handshake AI, evaluating model responses against expert rubrics and writing critiques for preference training.",
    ],
    tech: ["Python", "Docker", "Bash", "pytest", "Terminal-Bench", "Rubric Design", "RLHF"],
  },
  {
    year: "May 2024 – Jun 2026 · Remote",
    title: "Senior AI & Software Engineer",
    org: "Speridian Technologies",
    type: "experience",
    points: [
      "Led delivery of an LLM case-management copilot on Azure OpenAI, LangGraph, and FastAPI, cutting caseworker research time by 40%.",
      "Built a document-intelligence pipeline for 30+ form types, processing ~120K documents per month at 96% field accuracy.",
      "Architected hybrid retrieval (BM25, pgvector, cross-encoder reranking) over 2M+ chunks, lifting answer groundedness from 71% to 92%.",
      "Created an LLM evaluation harness wired into CI and cut monthly inference cost 35% through semantic caching and model routing.",
    ],
    tech: ["Python", "FastAPI", "LangGraph", "Azure OpenAI", "RAG", "pgvector", "Redis", "Docker"],
  },
  {
    year: "Aug 2021 – May 2024 · Remote",
    title: "Senior Software Engineer",
    org: "Henkel",
    type: "experience",
    points: [
      "Built a demand-forecasting service for adhesive product lines across 12 markets, improving forecast MAPE by 18%.",
      "Migrated a monolithic B2B ordering portal to Next.js and Node.js microservices on AKS, cutting p95 load from 4.1s to 1.3s.",
      "Designed Kafka-based order and inventory sync between SAP and e-commerce channels, reducing stock discrepancies by 60%.",
      "Shipped a technical-datasheet search assistant on Azure AI Search and GPT-3.5, adopted by 800+ sales and support staff.",
    ],
    tech: ["Python", "TypeScript", "Next.js", "Node.js", "Kafka", "Databricks", "Azure", "Kubernetes", "Terraform"],
  },
  {
    year: "Jan 2019 – Aug 2021 · Remote",
    title: "Software Engineer",
    org: "TiVo",
    type: "experience",
    points: [
      "Developed Java/Spring Boot and Python services in the content-metadata platform, normalizing 10M+ titles from 100+ providers.",
      "Built a Kafka Streams entity-matching pipeline that merged duplicate records, raising match rate from 87% to 95%.",
      "Contributed to a recommendation API serving ~15K requests/sec at p99 under 80ms; added Airflow data-quality checks.",
    ],
    tech: ["Java", "Spring Boot", "Python", "Kafka Streams", "GraphQL", "Redis", "Airflow", "AWS"],
  },
  {
    year: "Oct 2018 – Jan 2019 · Hybrid",
    title: "Software Engineer Intern",
    org: "Star Chase",
    type: "experience",
    points: [
      "Built internal operations dashboards with React and Django REST Framework, and automated weekly reporting with Python scripts.",
      "Raised test coverage of a core service from 48% to 75% with new unit and integration tests.",
    ],
    tech: ["Python", "Django", "React", "JavaScript", "Automated Testing"],
  },
  {
    year: "Feb 2014 – Oct 2018",
    title: "B.S., Computer Science",
    org: "Shanghai Jiao Tong University",
    type: "education",
    points: [],
    tech: [],
  },
];

/* Projects section — open-source projects Michael builds on.
   These are NOT Michael's own projects: each card credits the real maintainers
   (`by`) and explains how it connects to his work (`connection`).
   When you fork one and ship your own features, add a `contribution` string
   (e.g. "Built on vercel/chatbot; I added a pgvector RAG pipeline and an eval
   dashboard") and point githubUrl / demoUrl at your fork — the card will then
   show a "My Contribution" block. */
const OG = (repo) => `https://opengraph.githubassets.com/1/${repo}`;
const PROJECTS = [
  {
    title: "RAGFlow",
    by: "infiniflow",
    category: "RAG Engine",
    image: OG("infiniflow/ragflow"),
    description:
      "Open-source <span class='gradient-highlight'>Retrieval-Augmented Generation engine</span> built on <span class='gradient-highlight'>deep document understanding</span> — parsing complex layouts into grounded, citable answers.",
    connection:
      "Same problem space as the hybrid retrieval I architected (BM25 + pgvector + cross-encoder reranking over 2M+ chunks, groundedness 71% → 92%) and my 30+ form-type document-intelligence pipeline.",
    tags: ["Python", "TypeScript", "Docker", "RAG", "Document AI"],
    demoUrl: "https://demo.ragflow.io",
    demoLabel: "Live Demo",
    githubUrl: "https://github.com/infiniflow/ragflow",
  },
  {
    title: "promptfoo",
    by: "promptfoo",
    category: "LLM Evaluation",
    image: OG("promptfoo/promptfoo"),
    description:
      "Developer-friendly local tool for <span class='gradient-highlight'>testing LLM applications</span> — <span class='gradient-highlight'>evals, red teaming, and CI checks</span> for prompts, agents, and RAG.",
    connection:
      "Mirrors the LLM evaluation harness I wired into CI (alongside semantic caching and model routing that cut inference cost 35%) and the rubric-based model evaluation I do for Snorkel AI and Handshake AI.",
    tags: ["TypeScript", "Node.js", "LLM Eval", "Red Teaming", "CI/CD"],
    demoUrl: "https://promptfoo.dev",
    demoLabel: "Website",
    githubUrl: "https://github.com/promptfoo/promptfoo",
  },
  {
    title: "OpenHands",
    by: "OpenHands (formerly OpenDevin)",
    category: "AI Coding Agent",
    image: OG("OpenHands/OpenHands"),
    description:
      "Platform for <span class='gradient-highlight'>AI software-development agents</span> that write code, run commands, and browse — inside <span class='gradient-highlight'>sandboxed Docker runtimes</span>.",
    connection:
      "Directly adjacent to my benchmark work: authoring Dockerized terminal-based agentic tasks, reference solutions, and automated test suites (Terminus, Terminal-Bench) used to evaluate agents like this.",
    tags: ["Python", "TypeScript", "Docker", "Agents", "Sandboxing"],
    githubUrl: "https://github.com/OpenHands/OpenHands",
  },
  {
    title: "Vercel Chatbot",
    by: "vercel",
    category: "Full-Stack AI SaaS",
    image: OG("vercel/chatbot"),
    description:
      "Open-source <span class='gradient-highlight'>Next.js + AI SDK</span> chatbot template with <span class='gradient-highlight'>auth, Postgres chat history, and file storage</span> — a production-ready AI app foundation.",
    connection:
      "Matches the stack I've shipped with: Next.js and Node.js microservices from the Henkel portal migration, plus the LLM copilot and pgvector retrieval work from Speridian.",
    tags: ["Next.js", "TypeScript", "AI SDK", "PostgreSQL", "Auth"],
    demoUrl: "https://chatbot.ai-sdk.dev/demo",
    demoLabel: "Live Demo",
    githubUrl: "https://github.com/vercel/chatbot",
  },
];

/* Icons shown for known project tags (others render as text badges). */
const TAG_ICONS = {
  Python: `${DI}/python/python-original.svg`,
  TypeScript: `${DI}/typescript/typescript-original.svg`,
  Docker: `${DI}/docker/docker-original.svg`,
  "Node.js": `${DI}/nodejs/nodejs-original.svg`,
  "Next.js": `${SI}/nextdotjs/white`,
  PostgreSQL: `${DI}/postgresql/postgresql-original.svg`,
};

/* About → Credentials grid.
   icon: briefcase | benchmark | eval | training | delivery | code
   Only add certifications (AWS, Azure, GCP…) that are actually held. */
const CREDENTIALS = [
  {
    title: "Senior AI & Software Engineer",
    org: `${YEARS_EXPERIENCE} years in software engineering`,
    icon: "briefcase",
    description: "Builds production LLM systems, RAG pipelines, and full-stack apps (Python, Next.js, cloud).",
    tags: ["LLM Systems", "RAG", "Full-Stack", "Cloud"],
  },
  {
    title: "Expert Contributor",
    org: "Snorkel AI",
    icon: "benchmark",
    description: "Authored and validated benchmark tasks for Terminus, Terminus-3, Sentinel Ultra, and Geranium.",
    tags: ["Terminus", "Terminus-3", "Sentinel Ultra", "Geranium"],
  },
  {
    title: "Kepler Project",
    org: "AfterQuery",
    icon: "eval",
    description: "Created and reviewed frontier-model evaluation data.",
    tags: ["Kepler", "Frontier Evals"],
  },
  {
    title: "Condor-v2",
    org: "Handshake AI",
    icon: "training",
    current: true,
    description: "Currently contributes to model training and evaluation work.",
    tags: ["Condor-v2", "Model Training", "Evaluation"],
  },
  {
    title: "Suite Life & EK-Mojave",
    org: "Production Projects",
    icon: "delivery",
    description: "Completed AI-platform production projects with successful delivery.",
    tags: ["Suite Life", "EK-Mojave"],
  },
  {
    title: "Languages",
    org: "Programming",
    icon: "code",
    description: "Python, TypeScript, JavaScript, Go, Java, and SQL, used across production LLM services, data pipelines, and cloud-native backends.",
    tags: ["Python", "TypeScript", "JavaScript", "Go", "Java", "SQL"],
  },
];
