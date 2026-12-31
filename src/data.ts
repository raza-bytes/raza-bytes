import type { IconType } from 'react-icons'
import { FaAws } from 'react-icons/fa6'
import { VscAzure } from 'react-icons/vsc'
import {
  LuBinary, LuBot, LuBoxes, LuBrainCircuit, LuCable, LuDatabaseZap, LuFileCode, LuLayers, LuNetwork,
  LuBlocks, LuCircleDot, LuClipboardList, LuDrama, LuLibrary, LuPawPrint, LuTreePine, LuCloud, LuCpu, LuDatabase, LuGauge, LuPlug, LuRefreshCw, LuRepeat, LuRocket, LuRoute,
  LuShieldCheck, LuShuffle, LuUsers, LuWandSparkles, LuWebhook, LuSearch, LuSparkles, LuTerminal, LuWorkflow,
} from 'react-icons/lu'
import {
  SiApachekafka, SiCelery, SiCloudflare, SiCrewai, SiDrizzle, SiFastapi, SiFigma, SiFirebase, SiFramer, SiGithubactions,
  SiGooglecloud, SiHuggingface, SiJest, SiKubernetes, SiLanggraph, SiModelcontextprotocol, SiMysql, SiN8N, SiNestjs, SiOllama,
  SiPostman, SiPrisma, SiQdrant, SiRabbitmq, SiShadcnui, SiStripe, SiTerraform, SiTrpc, SiVuedotjs,
  SiClaude, SiContentful, SiCss, SiGit, SiGithub, SiHtml5, SiVite, SiDjango, SiDocker, SiExpress, SiGraphql, SiHubspot, SiJavascript, SiLangchain, SiLaravel,
  SiMongodb, SiNextdotjs, SiNginx, SiNodedotjs, SiPayloadcms, SiPostgresql, SiPython, SiReact, SiReactquery,
  SiRedis, SiRedux, SiSanity, SiStrapi, SiSupabase, SiTailwindcss, SiTypescript, SiVercel,
} from 'react-icons/si'

export const profile = {
  name: 'Ahmad Raza Saleem',
  title: 'Lead AI Product Engineer',
  email: 'ahmrazsal7@gmail.com',
  phone: '+92 328 5523691',
  location: 'Gujranwala, Punjab, Pakistan',
  linkedin: 'https://www.linkedin.com/in/raza-bytes',
  github: 'https://github.com/raza-bytes',
  cv: '/Ahmad_Raza_Saleem_AI_Engineer_CV.pdf',
  roles: ['Lead AI Product Engineer', 'Full Stack Engineer', 'AI Systems Architect', 'Agent & RAG Builder'],
}

export const stats = [
  { value: 5, suffix: '+', label: 'Years Experience' },
  { value: 20, suffix: '+', label: 'Production Systems' },
  { value: 100, suffix: 'K+', label: 'Records Processed Daily' },
  { value: 77, suffix: '%', label: 'Page Load Time Cut' },
]

export const highlights = [
  'Founding or lead engineer across multiple funded startups, from scoping through production',
  'RAG chatbots and agent systems for retail, marketplace and proposal-management products',
  'Safety guardrails designed into AI pipelines end to end',
  'Multi-tenant data models with React, Next.js, Node.js, Django and Laravel',
  'Architecture decisions owned across 3+ concurrent products',
  '3 junior developers mentored, 2 promoted to mid-level within 6 months',
]

export const timeline = [
  {
    role: 'Lead AI Product Engineer', org: 'Independent / Startup Ventures', date: 'Apr 2024 – Present', kind: 'work',
    points: [
      'Take SaaS and AI products from scoping through production as founding or lead engineer.',
      'Build production RAG chatbots, agent systems and AI-powered business automation.',
    ],
  },
  {
    role: 'Senior Full Stack Developer', org: 'Freelance', date: 'Jan 2023 – Mar 2024', kind: 'work',
    points: [
      'Led enterprise client projects spanning SaaS, AI and document automation.',
      'Introduced CI/CD and Docker deployments, shortening release cycles by about 40%.',
    ],
  },
  {
    role: 'MERN Stack Developer', org: 'Recode Solutions', date: 'Jan 2021 – Dec 2022', kind: 'work',
    points: [
      'Shipped 10+ production MERN applications for clients in 4 countries.',
      'Cut API response time by about 35% on an edtech platform with 5K concurrent users.',
    ],
  },
  {
    role: 'BSc Software Engineering', org: 'The University of Lahore', date: '2017 – 2021', kind: 'study', points: [],
  },
]

export type Skill = { name: string; group: string; icon: IconType; color?: string; core?: boolean }

const AI = 'AI & Agents', BE = 'Backend', FE = 'Frontend', DB = 'Data', OPS = 'Cloud & DevOps', ARCH = 'Architecture', CMS = 'CMS', DEV = 'AI Tooling', TOOLS = 'Testing & Tools'
export const skillGroups = [AI, BE, FE, DB, OPS, ARCH, CMS, DEV, TOOLS]

/** Icons without a colour use the theme's text colour, so they stay visible in both themes. */
export const skills: Skill[] = [
  { name: 'RAG Pipelines', group: AI, icon: LuBrainCircuit, core: true },
  { name: 'AI Agents', group: AI, icon: LuBot, core: true },
  { name: 'Multi-Agent Systems', group: AI, icon: LuNetwork, core: true },
  { name: 'LangChain', group: AI, icon: SiLangchain, core: true },
  { name: 'Anthropic SDK', group: AI, icon: SiClaude, color: '#d97757' },
  { name: 'OpenAI SDK', group: AI, icon: LuSparkles },
  { name: 'Embeddings', group: AI, icon: LuBinary },
  { name: 'Vector Search', group: AI, icon: LuSearch },
  { name: 'Workflow Automation', group: AI, icon: LuWorkflow },
  { name: 'LLM Integration', group: AI, icon: LuCpu },
  { name: 'Agentic Workflows', group: AI, icon: LuRepeat },
  { name: 'AI Guardrails', group: AI, icon: LuShieldCheck },
  { name: 'LangGraph', group: AI, icon: SiLanggraph },
  { name: 'LlamaIndex', group: AI, icon: LuLibrary },
  { name: 'CrewAI', group: AI, icon: SiCrewai, color: '#ff5a50' },
  { name: 'Hugging Face', group: AI, icon: SiHuggingface, color: '#e5a800' },
  { name: 'Ollama', group: AI, icon: SiOllama },
  { name: 'n8n', group: AI, icon: SiN8N, color: '#ea4b71' },
  { name: 'MCP', group: AI, icon: SiModelcontextprotocol },
  { name: 'Node.js', group: BE, icon: SiNodedotjs, color: '#5fa04e', core: true },
  { name: 'Python', group: BE, icon: SiPython, color: '#4b8bbe', core: true },
  { name: 'Express.js', group: BE, icon: SiExpress },
  { name: 'Django', group: BE, icon: SiDjango, color: '#2ba977', core: true },
  { name: 'Laravel', group: BE, icon: SiLaravel, color: '#ff2d20' },
  { name: 'GraphQL', group: BE, icon: SiGraphql, color: '#e535ab' },
  { name: 'WebSockets', group: BE, icon: LuCable },
  { name: 'Microservices', group: BE, icon: LuBoxes },
  { name: 'Inngest', group: BE, icon: LuRefreshCw },
  { name: 'REST APIs', group: BE, icon: LuWebhook },
  { name: 'FastAPI', group: BE, icon: SiFastapi, color: '#009688' },
  { name: 'NestJS', group: BE, icon: SiNestjs, color: '#e0234e' },
  { name: 'Prisma', group: BE, icon: SiPrisma },
  { name: 'Drizzle', group: BE, icon: SiDrizzle, color: '#7fae00' },
  { name: 'tRPC', group: BE, icon: SiTrpc, color: '#398ccb' },
  { name: 'Celery', group: BE, icon: SiCelery, color: '#5b9a4a' },
  { name: 'RabbitMQ', group: BE, icon: SiRabbitmq, color: '#ff6600' },
  { name: 'Kafka', group: BE, icon: SiApachekafka },
  { name: 'React', group: FE, icon: SiReact, color: '#22b8dd', core: true },
  { name: 'Next.js', group: FE, icon: SiNextdotjs, core: true },
  { name: 'TypeScript', group: FE, icon: SiTypescript, color: '#3178c6', core: true },
  { name: 'JavaScript', group: FE, icon: SiJavascript, color: '#d9b900' },
  { name: 'TanStack Query', group: FE, icon: SiReactquery, color: '#ff4154' },
  { name: 'Tailwind CSS', group: FE, icon: SiTailwindcss, color: '#06b6d4' },
  { name: 'Redux Toolkit', group: FE, icon: SiRedux, color: '#8a5cd0' },
  { name: 'HTML5', group: FE, icon: SiHtml5, color: '#e34f26' },
  { name: 'CSS3', group: FE, icon: SiCss, color: '#8a5cd0' },
  { name: 'Vite', group: FE, icon: SiVite, color: '#8b7bff' },
  { name: 'shadcn/ui', group: FE, icon: SiShadcnui },
  { name: 'Zustand', group: FE, icon: LuPawPrint },
  { name: 'Framer Motion', group: FE, icon: SiFramer, color: '#2b8cff' },
  { name: 'React Native', group: FE, icon: SiReact, color: '#22b8dd' },
  { name: 'Vue', group: FE, icon: SiVuedotjs, color: '#3fb27f' },
  { name: 'PostgreSQL', group: DB, icon: SiPostgresql, color: '#5a8fd0', core: true },
  { name: 'pgvector', group: DB, icon: LuDatabaseZap },
  { name: 'Supabase', group: DB, icon: SiSupabase, color: '#2fb67c', core: true },
  { name: 'MongoDB', group: DB, icon: SiMongodb, color: '#47a248' },
  { name: 'Redis', group: DB, icon: SiRedis, color: '#ff4438' },
  { name: 'Multi-Tenant Modeling', group: DB, icon: LuLayers },
  { name: 'Vector Databases', group: DB, icon: LuDatabase },
  { name: 'Data Pipelines', group: DB, icon: LuRoute },
  { name: 'ETL', group: DB, icon: LuShuffle },
  { name: 'Database Optimization', group: DB, icon: LuGauge },
  { name: 'Pinecone', group: DB, icon: LuTreePine },
  { name: 'Qdrant', group: DB, icon: SiQdrant, color: '#dc244c' },
  { name: 'ChromaDB', group: DB, icon: LuCircleDot },
  { name: 'MySQL', group: DB, icon: SiMysql, color: '#4b8bbe' },
  { name: 'Firebase', group: DB, icon: SiFirebase, color: '#f58220' },
  { name: 'AWS', group: OPS, icon: FaAws, color: '#f09000' },
  { name: 'Docker', group: OPS, icon: SiDocker, color: '#2496ed' },
  { name: 'Nginx', group: OPS, icon: SiNginx, color: '#009639' },
  { name: 'CI/CD', group: OPS, icon: LuRefreshCw },
  { name: 'Vercel', group: OPS, icon: SiVercel },
  { name: 'Git', group: OPS, icon: SiGit, color: '#f05032' },
  { name: 'GitHub', group: OPS, icon: SiGithub },
  { name: 'Deployment Architecture', group: OPS, icon: LuRocket },
  { name: 'Kubernetes', group: OPS, icon: SiKubernetes, color: '#4a7fe8' },
  { name: 'Terraform', group: OPS, icon: SiTerraform, color: '#8a5cd0' },
  { name: 'GitHub Actions', group: OPS, icon: SiGithubactions, color: '#2088ff' },
  { name: 'Google Cloud', group: OPS, icon: SiGooglecloud, color: '#4285f4' },
  { name: 'Azure', group: OPS, icon: VscAzure, color: '#1a8ad8' },
  { name: 'Cloudflare', group: OPS, icon: SiCloudflare, color: '#f38020' },
  { name: 'System Design', group: ARCH, icon: LuBlocks },
  { name: 'SaaS Architecture', group: ARCH, icon: LuCloud },
  { name: 'Multi-Tenant Systems', group: ARCH, icon: LuUsers },
  { name: 'API & Integration Architecture', group: ARCH, icon: LuPlug },
  { name: 'Sanity', group: CMS, icon: SiSanity, color: '#f36458' },
  { name: 'Payload CMS', group: CMS, icon: SiPayloadcms },
  { name: 'Strapi', group: CMS, icon: SiStrapi, color: '#7b79ff' },
  { name: 'Contentful', group: CMS, icon: SiContentful, color: '#2478cc' },
  { name: 'HubSpot CMS', group: CMS, icon: SiHubspot, color: '#ff7a59' },
  { name: 'Claude Code', group: DEV, icon: LuTerminal },
  { name: 'Cursor', group: DEV, icon: LuFileCode },
  { name: 'Codex', group: DEV, icon: LuPlug },
  { name: 'Agentic Development', group: DEV, icon: LuWandSparkles },
  { name: 'Spec-Driven Engineering', group: DEV, icon: LuClipboardList },
  { name: 'Jest', group: TOOLS, icon: SiJest, color: '#c2553d' },
  { name: 'Playwright', group: TOOLS, icon: LuDrama, color: '#2ead33' },
  { name: 'Postman', group: TOOLS, icon: SiPostman, color: '#ff6c37' },
  { name: 'Stripe', group: TOOLS, icon: SiStripe, color: '#7a73ff' },
  { name: 'Figma', group: TOOLS, icon: SiFigma, color: '#f24e1e' },
]

export type Art = 'chat' | 'speed' | 'forecast' | 'stages' | 'triage' | 'docs'
export type Project = {
  name: string; kind: string; category: 'AI Products' | 'SaaS & Data'; metric: string; summary: string
  notes?: [label: string, text: string][]; pipeline?: string[]; tags: string[]; url?: string; art?: Art; hue: number
}

export const projects: Project[] = [
  {
    name: 'Scalyx.ai', kind: 'AI Retail Operations Platform', category: 'AI Products', metric: 'Meet Clara, AI store manager', hue: 174, art: 'chat',
    summary: 'AI inventory management, plus Clara: an AI store manager that retailers can simply ask.',
    notes: [
      ['What it does', 'Clara answers business questions, identifies restocking needs and analyzes customer behavior.'],
      ['My part', 'Designed and built the RAG pipeline, agent architecture and safety guardrails end to end.'],
    ],
    pipeline: ['Question', 'RAG Retrieval', 'Clara Agent', 'Guardrails', 'Answer'],
    tags: ['RAG', 'AI Agents', 'Guardrails'], url: 'https://scalyx.ai/',
  },
  {
    name: 'EB3', kind: 'SaaS Platform', category: 'SaaS & Data', metric: '4.8s → 1.1s page load', hue: 222, art: 'speed',
    summary: 'Migrated a Laravel Blade monolith to a React SPA with a Laravel REST API.',
    notes: [
      ['Approach', 'Code splitting, React Query caching and CDN delivery, plus a document automation engine for 500+ agencies.'],
      ['Outcome', 'Signup conversion rose 38% and revenue scaled from $100K to $600K MRR. Documents take under 30 seconds instead of 4 hours.'],
    ],
    pipeline: ['Blade Monolith', 'Laravel API', 'React SPA', 'Query Cache', 'CDN'],
    tags: ['React', 'Laravel', 'React Query'], url: 'https://ebthree.com/',
  },
  {
    name: 'Curricula', kind: 'AI Education SaaS (UK)', category: 'AI Products', metric: '6-stage AI extraction', hue: 268, art: 'stages',
    summary: 'A learning platform with a conversational, curriculum-aligned assignment agent.',
    notes: [
      ['Approach', 'A 6-stage AI question extraction pipeline and psychometric analytics on Next.js and Supabase.'],
      ['Outcome', 'A headless CMS layer lets non-technical staff manage courses and assessment banks without redeploys.'],
    ],
    pipeline: ['Extraction', 'Question Bank', 'Assignment Agent', 'Analytics'],
    tags: ['Next.js', 'Supabase', 'AI Agents', 'Headless CMS'],
  },
  {
    name: 'Pointr Solutions', kind: 'Livestock Analytics SaaS', category: 'SaaS & Data', metric: '18–22% higher batch profitability', hue: 28, art: 'forecast',
    summary: 'A multi-tenant platform connecting farms, feedlots and abattoirs.',
    notes: [
      ['Approach', 'Ingests 100K+ animal records daily and integrates RMIS for compliance and traceability.'],
      ['Outcome', 'Slaughter forecasting lifted batch profitability by 18–22%, with dashboard queries under 2 seconds.'],
    ],
    pipeline: ['Farm Records', 'Ingestion', 'Django', 'Forecasting', 'Dashboard'],
    tags: ['Django', 'Next.js', 'Multi-tenant', 'Forecasting'],
  },
  {
    name: 'Mental Health Platform', kind: 'Multi-Tenant SaaS (NDA)', category: 'AI Products', metric: 'Severity-aware routing', hue: 336, art: 'triage',
    summary: 'AI group chat and a Python RAG agent that detects severity and routes users to counsellors.',
    pipeline: ['Group Chat', 'RAG Agent', 'Severity Check', 'Counsellor'],
    tags: ['React', 'Node.js', 'Python', 'RAG'],
  },
  {
    name: 'Trampoline.ai', kind: 'AI Workflow Automation', category: 'AI Products', metric: 'Faster RFP answers', hue: 145, art: 'docs',
    summary: 'An AI task automation system, designed and built from architecture through implementation, with RFP and proposal support.',
    pipeline: ['RFP', 'Task Automation', 'Draft Answers', 'Proposal'],
    tags: ['AI Automation', 'RFP', 'Proposals'], url: 'https://trampoline.ai/',
  },
  {
    name: 'ShopSmart', kind: 'Vehicle Parts Marketplace', category: 'SaaS & Data', metric: '25+ tables with row-level security', hue: 174,
    summary: 'A nationwide marketplace with multi-role flows, escrow and dispute management, and a production RAG chatbot.',
    tags: ['Next.js', 'Supabase', 'RAG'],
  },
  {
    name: 'Smuves', kind: 'HubSpot CMS Tooling', category: 'SaaS & Data', metric: '50K+ records, zero data loss', hue: 28,
    summary: 'A bulk content editor and ETL pipelines that cut content update cycles from days to under 30 minutes.',
    tags: ['HubSpot', 'ETL', 'Bulk Editing'], url: 'https://smuves.com/',
  },
  {
    name: 'Fabrik', kind: 'Portfolio SaaS', category: 'SaaS & Data', metric: '8+ verticals', hue: 268,
    summary: 'Themes engine, custom-domain routing and integrations for a platform serving creatives featured in BBC and National Geographic.',
    tags: ['Themes', 'Custom Domains', 'Integrations'], url: 'https://fabrik.io/',
  },
]

export const impact = [
  { value: '$100K → $600K', text: 'Monthly recurring revenue growth supported by the legacy-to-React platform migration.', source: 'EB3' },
  { value: '+38%', text: 'Signup conversion after page load dropped from 4.8s to 1.1s.', source: 'EB3' },
  { value: '4 hrs → 30s', text: 'Benefit booklets and compliance documents produced in under 30 seconds for 500+ agencies.', source: 'EB3' },
  { value: '18–22%', text: 'Higher batch profitability from slaughter forecasting.', source: 'Pointr Solutions' },
  { value: '50K+', text: 'CMS records migrated through custom ETL pipelines with zero data loss.', source: 'Smuves' },
  { value: '−35%', text: 'Average API response time on an edtech platform with 5K concurrent users.', source: 'Recode Solutions' },
]
