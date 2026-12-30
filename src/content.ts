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
    tech: 'Python, Django, Go, React, TypeScript, Docker, Kubernetes',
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
    tech: 'Python, FastAPI, Django',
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
    tech: 'Python, Flask, Django, Java, Spring Boot, Vue.js, Elasticsearch, Redis',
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
