// All text on the portfolio page. Keep every claim traceable to the CV.

export const email = 'cdisbudak24@gmail.com';
export const github = 'https://github.com/CagilDisbudak';
export const linkedin = 'https://www.linkedin.com/in/cagildisbudak/';

export const jobs = [
  {
    period: 'Nov 2025 to now',
    company: 'Electrinn',
    role: 'Software engineer',
    summary: 'A platform for managing EV charging stations.',
    points: [
      'Deliver features end to end: Django REST Framework APIs, React and TypeScript dashboards and map views, deployment on Kubernetes.',
      'Develop backend services in Go alongside Python and Django.',
      'Made OCPP webhook processing idempotent, so a charger event that arrives twice is applied once.',
      'Designed multi-user access control with a 5-step access-request lifecycle, checked on every station and account operation.',
      'Own services in production: retries, rate limiting, releases and incidents.',
    ],
  },
  {
    period: 'Nov 2024 to Nov 2025',
    company: 'Üstünova Mühendislik ve ARGE',
    role: 'Software engineer',
    summary: 'Chargepick, a live route-planning app for electric cars.',
    points: [
      'Developed the backend with FastAPI and Django REST APIs for real-time routing.',
      'Created the algorithms that decide how often and how long to stop for charging, based on battery state of charge.',
      'Integrated external map and location APIs with the frontend and research teams.',
    ],
  },
  {
    period: 'Jul 2022 to Nov 2024',
    company: 'Huawei',
    role: 'Software engineer',
    summary: 'Petal Search, an e-commerce project and other full-stack projects.',
    points: [
      'Built the Python and Flask APIs behind the Petal Search box and adapted it for multiple countries and languages.',
      'Wrote Elasticsearch indexing and query logic, and added a Redis cache to speed up responses.',
      'Developed backend features for an e-commerce project with Java and Spring Boot.',
      'Worked full stack on other projects with Python, Django and Vue.js.',
      'Shipped through CI/CD to Kubernetes and owned production support.',
    ],
  },
];

export const internships = [
  { period: 'Aug to Sep 2021', company: 'TaleWorlds Entertainment', text: 'Game developer intern. Developed games with C# and Unity in a team of four.' },
  { period: 'Jul to Aug 2020', company: 'Labris Networks', text: 'Software engineer intern. Web development with Python and Django.' },
];

const raw = 'https://raw.githubusercontent.com/CagilDisbudak';

export const projects = [
  {
    name: 'FinFlow Engine',
    what: 'A simulation of how a bank moves money, built as 9 Python services that talk over Kafka.',
    points: [
      'Every payment is posted to a double-entry ledger that the database itself refuses to edit or unbalance.',
      'If a step fails halfway, the steps before it are compensated.',
      'About 2,320 tests against real PostgreSQL and Kafka, plus 11 scripted failures. 16 ms p95 at 100 concurrent users.',
    ],
    tech: 'Python, FastAPI, Django, Kafka, PostgreSQL, Kubernetes',
    href: `${github}/finflow-engine`,
    image: `${raw}/finflow-engine/HEAD/docs/gifs/03-payment-lifecycle.gif`,
    alt: 'FinFlow dashboard listing recent payments with their amounts and status',
    size: [1000, 625],
  },
  {
    name: 'AgentOps AI',
    what: 'When a service breaks, an AI agent finds the cause and proposes a fix. A person decides whether to run it.',
    points: [
      'The agent can only read. It works from logs, metrics, past incidents and runbooks.',
      'Fixes run through an MCP server, once, on an allowlisted service, with exactly the parameters that were approved.',
      '10 Python services, about 450 tests, 91% coverage.',
    ],
    tech: 'LangGraph, LangChain, MCP, FastAPI, Kafka',
    href: `${github}/agentops-ai`,
    image: `${raw}/agentops-ai/HEAD/docs/images/readme/incident-decision.png`,
    alt: 'AgentOps incident page where the AI proposes restarting a service and waits for Approve or Reject',
    size: [2880, 1800],
  },
  {
    name: 'Nexus AI Platform',
    what: 'A self-hosted platform where teams run AI agents on their own documents and tools.',
    points: [
      'Agents save their progress in PostgreSQL, so a crashed run resumes where it stopped.',
      '8 retrieval strategies with cited answers, compared using retrieval metrics.',
      'One gateway for all models with fallbacks, rate limits and token budgets. Writes to outside systems need human approval.',
    ],
    tech: 'LangGraph, LiteLLM, MCP, Django, FastAPI, Qdrant',
    href: `${github}/nexus-ai-platform`,
    image: `${raw}/nexus-ai-platform/HEAD/docs/assets/screenshots/02-overview.png`,
    alt: 'Nexus AI workspace overview with a live diagram of agents, workflows and the model gateway',
    size: [1440, 900],
  },
];

export const moreProjects = [
  { name: 'AI News Portal', text: 'News from 19 sources with automatic translation and currency forecasts.', tech: 'React, Vite, Tailwind CSS', live: 'https://cagildisbudak.github.io/ai-news/', liveLabel: 'Read the news', code: `${github}/ai-news` },
  { name: 'DragMate', text: 'Chess and backgammon, against other people or the computer.', tech: 'React, TypeScript, dnd-kit', live: 'https://cagildisbudak.github.io/DragMate/', liveLabel: 'Play DragMate', code: `${github}/DragMate` },
  { name: 'Portfolio Town', text: 'My previous portfolio: a pixel-art role-playing game with every sprite drawn in code.', tech: 'React, TypeScript, Canvas, Web Audio', live: `${import.meta.env.BASE_URL}game/`, liveLabel: 'Play the game', code: `${github}/PortfolioPage` },
  { name: 'BookSwap', text: 'Swap or donate books, with requests, approvals and chat.', tech: 'Django, React, Docker', code: `${github}/BookSwap` },
  { name: 'Platform Runner', text: 'A mobile platform runner for Android.', tech: 'Unity, C#', code: `${github}/Platform-Runner` },
];

export const skills = [
  ['Programming', 'Python, Java, Go, TypeScript, JavaScript, SQL'],
  ['Backend', 'Django, Django REST Framework, FastAPI, Flask, Spring Boot, JPA/Hibernate'],
  ['Data and messaging', 'PostgreSQL, Redis, Elasticsearch, Kafka, Qdrant, Neo4j'],
  ['AI', 'LangGraph, LangChain, RAG, MCP, LiteLLM, AWS Bedrock, Langfuse'],
  ['Frontend', 'React, Vue.js, Vite, Tailwind CSS'],
  ['Infrastructure', 'Docker, Kubernetes, Helm, GitHub Actions, OpenTelemetry, Prometheus, Grafana'],
  ['Testing', 'pytest, JUnit, integration and load testing'],
  ['Security', 'JWT, OpenID Connect, role-based access control, mTLS, Vault'],
];
