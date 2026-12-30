// The main projects. Every fact here comes from the project's own README.
import { github } from './content';

export type Shot = { name: string; widths: [number, number]; ratio?: number; alt: string; caption?: string };
export type Step = { who: string; what: string; person?: boolean };

export type Case = {
  slug: string;
  name: string;
  what: string;
  highlights: string[];
  tech: string;
  code: string;
  live?: string;
  cover: Shot;
  problem: string;
  howIntro: string;
  steps?: Step[]; // FinFlow uses the interactive saga instead
  shots: Shot[];
  decisions: { title: string; text: string }[];
  results: [string, string][];
  limits: string[];
};

export const cases: Case[] = [
  {
    slug: 'finflow',
    name: 'FinFlow Engine',
    what: 'A simulation of how a bank moves money, built as 9 Python services that talk over Kafka.',
    highlights: [
      'Every payment is posted to a double-entry ledger that the database itself refuses to edit or unbalance.',
      'If a step fails halfway, the steps before it are undone.',
      'About 2,320 tests against real PostgreSQL and Kafka, and 16 ms p95 at 100 concurrent users.',
    ],
    tech: 'Python, FastAPI, Django, Kafka, PostgreSQL, Kubernetes',
    code: `${github}/finflow-engine`,
    cover: { name: 'finflow-lifecycle', widths: [800, 1000], alt: 'FinFlow screen showing the path one $100 payment took from created to completed' },
    problem:
      'Moving money touches several services. Any of them can crash, time out or receive the same message twice, and the books still have to balance afterwards.',
    howIntro:
      'An orchestrator walks each payment through six steps, one service at a time, and saves its progress. When a step fails, it undoes what already happened. Break a step to see how.',
    shots: [
      { name: 'finflow-saga', widths: [800, 1000], alt: 'Timeline of a payment with one lane per service, and a table of its six steps with durations', caption: 'The same six steps in the dashboard, with one lane per service.' },
      { name: 'finflow-ledger', widths: [800, 1000], alt: 'Ledger explorer with journal entries and a trial balance in four currencies', caption: 'The ledger explorer. Debits and credits match in every currency.' },
    ],
    decisions: [
      { title: 'The ledger can only grow', text: 'Database triggers block updates and deletes. Reversing a payment posts a new, opposite entry, so the history always shows what happened.' },
      { title: 'A change and its message are saved together', text: 'A payment and the Kafka message that announces it go into the same database transaction. A crash cannot keep one and lose the other.' },
      { title: 'Every message may arrive twice', text: 'Requests carry an idempotency key and consumers remember the events they have processed. A retry gets the first result back, and money moves once.' },
      { title: 'Mismatches are reported, never fixed quietly', text: 'Eight reconciliation checks compare the services with each other. A person resolves what they find, because a bank should never correct money silently.' },
    ],
    results: [
      ['Python tests, on real PostgreSQL and Kafka', 'About 2,320 passing'],
      ['End-to-end checks against the running system', '39 of 39'],
      ['Scripted failures, such as crashes and outages', '11 of 11'],
      ['Network faults, such as resets and hung connections', '14 of 14'],
      ['Load with 100 concurrent users', '0% errors, 16 ms p95'],
      ['Burst of 3,000 transfers', '39.6 completed per second, 66.4 when scaled up'],
    ],
    limits: ['It is an educational simulation with synthetic data. It never touches real money, and its fraud model is a demonstration.'],
  },
  {
    slug: 'agentops',
    name: 'AgentOps AI',
    what: 'When a service breaks, an AI agent finds the cause and proposes a fix. A person decides whether to run it.',
    highlights: [
      'The agent can only read. It works from logs, metrics, past incidents and runbooks.',
      'A fix runs once, on a service from a fixed list, with exactly the parameters that were approved.',
      '10 Python services, about 450 tests, 91% coverage.',
    ],
    tech: 'LangGraph, LangChain, MCP, FastAPI, Kafka, PostgreSQL, Qdrant',
    code: `${github}/agentops-ai`,
    cover: { name: 'agentops-home', widths: [800, 1600], alt: 'AgentOps overview: payment-service cannot connect to its database, with a live service map and a proposed restart' },
    problem:
      'When something breaks in production, people lose minutes searching logs and charts across many services. Letting an AI handle all of it would be faster, and much riskier.',
    howIntro: 'The work is split by who can be trusted with it. The AI investigates, a person decides, and plain code makes the change.',
    steps: [
      { who: 'Rules', what: 'Watch logs and metrics, and open an incident when something crosses a limit.' },
      { who: 'AI agent', what: 'Collects evidence, searches runbooks and past incidents, and explains the likely cause.' },
      { who: 'AI agent', what: 'Proposes one fix, with the reason, the effect and the risk.' },
      { who: 'A person', what: 'Approves or rejects it. Nothing changes until then.', person: true },
      { who: 'Code', what: 'Runs the approved fix through an MCP server.' },
      { who: 'Code', what: 'Waits for a fresh, healthy reading before it closes the incident.' },
    ],
    shots: [
      { name: 'agentops-decision', widths: [800, 1600], alt: 'AgentOps incident page where the AI proposes restarting a service and waits for Approve or Reject', caption: 'The agent proposes one fix and says why. Nothing runs until a person approves it.' },
      { name: 'agentops-resolved', widths: [800, 1600], alt: 'Resolved incident: database connection failures in payment-service, 42 seconds from detection to verified recovery', caption: 'A recorded demo run: 42 seconds from detection to verified recovery, about 20 of them waiting for the person.' },
    ],
    decisions: [
      { title: 'The model never holds a dangerous tool', text: 'It only receives tools that read. Changes are made by code, on a fixed list of services, and there is no shell anywhere in the system.' },
      { title: 'An approval covers one exact action', text: 'The action and its parameters must match what was approved. An approval expires, and it works once even if two calls arrive together.' },
      { title: 'No evidence, no claim', text: 'Each log line or metric gets an ID when it is collected. An analysis that cites anything else is rejected.' },
      { title: 'Logs are treated as hostile', text: 'A log line can contain instructions aimed at the model. A test suite checks that even a model that obeys all of them cannot do more than it is allowed to.' },
    ],
    results: [
      ['Automated tests', 'About 450'],
      ['Code coverage', '91%'],
      ['Tools on the MCP server', '13, each call audited'],
      ['Full loop, from fault to verified recovery', 'Verified on Docker Compose and Kubernetes'],
    ],
    limits: ['The services it repairs are demo services that ship with the project, with faults you can switch on.'],
  },
  {
    slug: 'nexus',
    name: 'Nexus AI Platform',
    what: 'A self-hosted platform where teams run AI agents on their own documents and tools.',
    highlights: [
      'Agents save their progress in PostgreSQL, so a crashed run resumes where it stopped.',
      '8 retrieval strategies with cited answers, and a lab to compare them.',
      'One gateway for all models, with fallbacks, rate limits and token budgets.',
    ],
    tech: 'LangGraph, LiteLLM, MCP, Django, FastAPI, Kafka, Qdrant, Neo4j',
    code: `${github}/nexus-ai-platform`,
    cover: { name: 'nexus-overview', widths: [800, 1440], alt: 'Nexus AI workspace overview with a live diagram of agents, workflows and the model gateway' },
    problem:
      'Teams want agents that work on real documents, code and business tools. They do not want to hand control of those tools to a language model.',
    howIntro: 'An agent run passes through services that each do one job. Everything that decides what is allowed is ordinary code.',
    steps: [
      { who: 'Control plane', what: 'Checks who is calling and what they may do, and writes it to the audit log.' },
      { who: 'Agent worker', what: 'Runs the agent and saves a checkpoint as it goes, so a crash does not repeat finished work.' },
      { who: 'Knowledge engine', what: 'Finds passages in the team’s documents and returns them with citations.' },
      { who: 'LLM gateway', what: 'Reserves budget, picks a model and falls back to another if it fails.' },
      { who: 'MCP hub', what: 'Checks permission again for every tool the agent calls.' },
      { who: 'A person', what: 'Approves the exact action before anything is written outside the platform.', person: true },
    ],
    shots: [
      { name: 'nexus-approval', widths: [800, 1440], alt: 'An agent run paused before notifying a customer, waiting for a reviewer', caption: 'An agent stopped before notifying a customer. It continues once a reviewer decides.' },
      { name: 'nexus-rag', widths: [800, 1440], alt: 'RAG Playground with a question and eight retrieval strategies to choose from', caption: 'The playground, where retrieval strategies answer the same question side by side.' },
    ],
    decisions: [
      { title: 'The model decides nothing about access', text: 'Sign-in, permissions, budgets and approvals are plain code. A prompt cannot talk its way past them.' },
      { title: 'An agent can do no more than its user', text: 'It works with a short-lived token that carries the current permissions of the person who started it, in one workspace.' },
      { title: 'Nobody approves their own request', text: 'An approval is tied to a hash of the exact tool and arguments, works once, and has to come from someone else.' },
      { title: 'Retrieval is measured', text: 'An evaluation lab scores each strategy for precision, recall, MRR and NDCG, so choosing one does not depend on taste.' },
    ],
    results: [
      ['Completion criteria', '20 met, 3 partly met, 0 not met'],
      ['Backend tests', 'Run on real PostgreSQL, 80% coverage required'],
      ['Written architecture decisions', '45'],
    ],
    limits: [
      'Load testing has not been done, so there are no performance numbers.',
      'The full multi-agent development run and the retrieval strategies that need a model have not yet run end to end with a real model.',
      'Cloud model providers are configured but not verified against live accounts.',
    ],
  },
  {
    slug: 'ai-news',
    name: 'AI News Portal',
    what: 'A Turkish news site that translates foreign press and makes its own football and exchange rate forecasts.',
    highlights: [
      'News from 19 sources, with German and English articles translated into Turkish automatically.',
      'A football model tested on 2,582 real matches. It called 51.3% of them right, against 43.8% for the baseline.',
      'Runs entirely in the browser, with no server and no API keys.',
    ],
    tech: 'React, Vite, Tailwind CSS, Recharts, Vitest, GitHub Actions',
    code: `${github}/ai-news`,
    live: 'https://cagildisbudak.github.io/ai-news/',
    cover: { name: 'ainews-finance', widths: [800, 1600], alt: 'AI News finance page with live rates for the dollar, euro, pound, gold, silver, Bitcoin and Ethereum' },
    problem:
      'News, football scores and exchange rates live on different sites, and foreign reporting is often not available in Turkish. This site puts them in one place, without a server or a paid data feed.',
    howIntro: 'Everything happens in the visitor’s browser, using public data sources.',
    steps: [
      { who: 'Fetch', what: 'Loads news from 19 sources. When one route to a source fails, it tries another.' },
      { who: 'Translate', what: 'Turns German and English articles into Turkish, keeps their layout, and never translates the same text twice.' },
      { who: 'Read', what: 'Pulls the full article out of the page and removes menus and ads.' },
      { who: 'Analyse', what: 'Sums up long articles in three points and labels their tone, so a reader can hide negative news.' },
      { who: 'Forecast', what: 'Plays the rest of the football season 4,000 times, and projects exchange rates with a range around them.' },
    ],
    shots: [
      { name: 'ainews-chart', widths: [800, 1600], alt: 'Dollar to lira chart with a dashed forecast and a shaded range, next to a currency converter', caption: 'The dashed line is the forecast. The shaded area is where the rate should land 80% of the time.' },
      { name: 'ainews-season', widths: [800, 1280], alt: 'Season forecast for the Turkish league with each team’s expected points and chances', caption: 'The season forecast, with each team’s chance of the title, a European place or relegation.' },
    ],
    decisions: [
      { title: 'No server to run', text: 'It is a static site on GitHub Pages. When a source is blocked, the same data comes through a public proxy instead.' },
      { title: 'Forecasts are tested on the past', text: 'For every week of two seasons in six leagues, the model learned from earlier matches only and then predicted the next round.' },
      { title: 'Uncertainty is part of the answer', text: 'Each simulated season draws the team strengths again within their margin of error, so the odds do not look more certain than they are.' },
      { title: 'The publisher stays visible', text: 'A full article always carries its source and a link to the original page. A translated one switches back to the original in one click.' },
    ],
    results: [
      ['Match results called right, out of 2,582', '51.3%, baseline 43.8%'],
      ['Teams given a 60 to 70% chance', 'Won 67% of the time'],
      ['80% range for exchange rates, over 3 years', 'Held 80 to 83% of the time'],
      ['Unit tests', 'More than 100'],
    ],
    limits: [
      'It depends on free data sources. When they limit requests, the football pages load slowly.',
      'The assistant answers from live data with rules. It is not a language model.',
      'The forecasts are statistics, not betting or investment advice.',
    ],
  },
];
