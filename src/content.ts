// All text on the portfolio page. Keep every claim traceable to the CV.

export const email = 'cdisbudak24@gmail.com';
export const github = 'https://github.com/CagilDisbudak';
export const linkedin = 'https://www.linkedin.com/in/cagildisbudak/';

export const jobs = [
  {
    id: 'electrinn',
    short: 'Electrinn',
    from: 2025.83,
    to: 2027,
    period: 'Nov 2025 to Dec 2026',
    length: '14 months',
    company: 'Electrinn',
    role: 'Software engineer',
    summary: 'A platform for managing EV charging stations.',
    tech: ['Python', 'Django', 'Go', 'React', 'TypeScript', 'Docker', 'Kubernetes'],
    points: [
      'Delivered features end to end: Django REST Framework APIs, React and TypeScript dashboards and map views, deployment on Kubernetes.',
      'Developed backend services in Go alongside Python and Django.',
      'Made OCPP webhook processing idempotent, so a charger event that arrives twice is applied once.',
      'Designed multi-user access control with a 5-step access-request lifecycle, checked on every station and account operation.',
      'Owned services in production: retries, rate limiting, releases and incidents.',
    ],
  },
  {
    id: 'ustunova',
    short: 'Üstünova',
    from: 2024.83,
    to: 2025.83,
    period: 'Nov 2024 to Nov 2025',
    length: '1 year',
    company: 'Üstünova Mühendislik ve ARGE',
    role: 'Software engineer',
    summary: 'Chargepick, a live route-planning app for electric cars.',
    tech: ['Python', 'FastAPI', 'Django'],
    points: [
      'Developed the backend with FastAPI and Django REST APIs for real-time routing.',
      'Created the algorithms that decide how often and how long to stop for charging, based on battery state of charge.',
      'Integrated external map and location APIs with the frontend and research teams.',
    ],
  },
  {
    id: 'huawei',
    short: 'Huawei',
    from: 2022.5,
    to: 2024.83,
    period: 'Jul 2022 to Nov 2024',
    length: '2 years 4 months',
    company: 'Huawei',
    role: 'Software engineer',
    summary: 'Petal Search, an e-commerce project and other full-stack projects.',
    tech: ['Python', 'Flask', 'Django', 'Java', 'Spring Boot', 'Vue.js', 'Elasticsearch', 'Redis'],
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
  { from: 2021.58, to: 2021.75, period: 'Aug to Sep 2021', company: 'TaleWorlds Entertainment', role: 'Game developer intern', text: 'Developed games with C# and Unity in a team of four.' },
  { from: 2020.5, to: 2020.67, period: 'Jul to Aug 2020', company: 'Labris Networks', role: 'Software engineer intern', text: 'Web development with Python and Django.' },
];

export const moreProjects = [
  { name: 'Başkent Kaos', text: 'An open-world multiplayer game in the browser, set on a real map of Ankara, with cars, races and arena matches. Made in a team of three. The server sleeps when nobody is playing, so the first load can take a minute.', tech: 'TypeScript, Babylon.js, Rapier physics, Colyseus, Docker', live: 'https://baskent-kaos.onrender.com/', liveLabel: 'Play Başkent Kaos' },
  { name: 'DragMate', text: 'Chess and backgammon, against other people or the computer.', tech: 'React, TypeScript, dnd-kit', live: 'https://cagildisbudak.github.io/DragMate/', liveLabel: 'Play DragMate', code: `${github}/DragMate` },
  { name: 'Portfolio Town', text: 'My previous portfolio: a pixel-art role-playing game with every sprite drawn in code.', tech: 'React, TypeScript, Canvas, Web Audio', live: `${import.meta.env.BASE_URL}game/`, liveLabel: 'Play the game', code: `${github}/PortfolioPage` },
  { name: 'BookSwap', text: 'Swap or donate books, with requests, approvals and chat.', tech: 'Django, React, Docker', code: `${github}/BookSwap` },
  { name: 'Platform Runner', text: 'A mobile platform runner for Android.', tech: 'Unity, C#', code: `${github}/Platform-Runner` },
];

export const skills = [
  { name: 'Programming', items: ['Python', 'Java', 'Go', 'TypeScript', 'JavaScript', 'SQL'] },
  { name: 'Backend', items: ['Django', 'Django REST Framework', 'FastAPI', 'Flask', 'Spring Boot', 'JPA/Hibernate'] },
  { name: 'Data and messaging', items: ['PostgreSQL', 'Redis', 'Elasticsearch', 'Kafka', 'Qdrant', 'Neo4j'] },
  { name: 'AI', items: ['LangGraph', 'LangChain', 'RAG', 'MCP', 'LiteLLM', 'AWS Bedrock', 'Langfuse'] },
  { name: 'Frontend', items: ['React', 'Vue.js', 'Vite', 'Tailwind CSS'] },
  { name: 'Infrastructure', items: ['Docker', 'Kubernetes', 'Helm', 'GitHub Actions', 'OpenTelemetry', 'Prometheus', 'Grafana'] },
  { name: 'Testing', items: ['pytest', 'JUnit', 'Integration tests', 'Load tests'] },
  { name: 'Security', items: ['JWT', 'OpenID Connect', 'Role-based access', 'mTLS', 'Vault'] },
];
