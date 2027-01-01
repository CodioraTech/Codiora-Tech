/**
 * Unified Services Data: Codiora Tech
 * Four core flagship practices + eight specialized sub-service tracks,
 * every URL slug matched directly to its service name.
 */

export const CORE_SERVICE_SLUGS = [
    'product-software-engineering',
    'ai-machine-learning',
    'business-process-automation',
    'data-cloud-infrastructure',
];

export const SPECIALIZED_SERVICE_SLUGS = [
    'web-saas-development',
    'mobile-app-development',
    'ai-integration',
    'ai-agents',
    'business-automation',
    'data-engineering',
    'cloud-devops',
    'api-system-integration',
];

export const servicesData = {
    'product-software-engineering': {
        number: '01',
        isCore: true,
        slug: 'product-software-engineering',
        title: 'Product & Software Engineering',
        shortTitle: 'Product & Software Engineering',
        seoTitle: 'Product & Software Engineering | Codiora Tech',
        metaDescription:
            'Custom software, SaaS platforms, web applications, enterprise systems, and API development built by Codiora Tech.',
        tagline: 'Dependable software products engineered around your business domain.',
        summary:
            'Custom software, SaaS platforms, web applications, enterprise systems, and API development.',
        description:
            'Off-the-shelf software often forces growing teams to bend their operations around rigid limitations. We architect and build custom software, multi-tenant SaaS platforms, web applications, enterprise systems, and clean APIs designed for maintainability and long-term scale.',
        visualTheme: 'forest',
        iconKey: 'code',
        capabilities: [
            'Custom Software Development',
            'SaaS Platform Engineering',
            'Full-Stack Web Applications',
            'Enterprise Business Systems',
            'REST & GraphQL API Development',
            'Database & Schema Architecture',
            'Legacy System Modernization',
            'Third-Party System Integration',
        ],
        features: [
            'Custom Software & Internal Operational Tools',
            'Multi-Tenant SaaS Platforms & Dashboards',
            'Versioned Backend APIs & Integration Layers',
            'Relational & Document Database Design',
            'Codebase Audits & Incremental Modernization',
            'Automated QA, Accessibility & Performance Tuning',
        ],
        businessProblems: [
            {
                problem: 'Disconnected tools and manual spreadsheet workflows',
                resolution:
                    'Consolidate fragmented operations into one web application with role-based permissions, clean data models, and clear audit trails.',
            },
            {
                problem: 'Legacy platforms slowing down product releases',
                resolution:
                    'Incrementally modernize brittle modules, decouple tight dependencies, and add automated checks without risky big-bang rewrites.',
            },
            {
                problem: 'Turning early MVPs into dependable SaaS products',
                resolution:
                    'Introduce tenant isolation, clean API contracts, billing hooks, and maintainable frontend architecture ready for growth.',
            },
        ],
        useCases: [
            {
                title: 'B2B SaaS Platforms',
                description:
                    'Multi-tenant platforms with organization workspaces, RBAC, subscription hooks, and executive reporting.',
            },
            {
                title: 'Enterprise Operations Portals',
                description:
                    'Tailored ERP-adjacent portals, inventory trackers, approval flows, and multi-branch dashboards.',
            },
            {
                title: 'API & Integration Backends',
                description:
                    'Clean backend services connecting payment providers, CRMs, identity providers, and partner ecosystems.',
            },
            {
                title: 'Product Modernization',
                description:
                    'Incremental React/Next.js frontend migrations, SQL indexing, and dependency hardening for active products.',
            },
        ],
        approach: [
            {
                step: '01',
                title: 'Domain & Requirement Mapping',
                desc: 'Clarify user roles, core workflows, data relationships, and constraints before writing application code.',
            },
            {
                step: '02',
                title: 'System & Schema Architecture',
                desc: 'Define API contracts, database models, authentication boundaries, and modular frontend components.',
            },
            {
                step: '03',
                title: 'Iterative Delivery',
                desc: 'Ship working slices in staging environments with code reviews and transparent progress milestones.',
            },
            {
                step: '04',
                title: 'QA, Launch & Handover',
                desc: 'Verify responsiveness, accessibility, validation, and documentation with 100% repository ownership.',
            },
        ],
        technologies: ['Next.js', 'React', 'TypeScript', 'Node.js', 'NestJS', 'Python', 'FastAPI', 'PostgreSQL'],
        relatedProjects: [
            { slug: 'fots-furniture', desc: 'Editorial luxury furniture commerce storefront and collection catalog.' },
            { slug: 'naturae-skincare', desc: 'Clean-beauty D2C storefront uniting catalog and editorial storytelling.' },
            { slug: 'keyly-real-estate', desc: 'Multi-criteria property discovery portal with URL-synced search state.' },
        ],
    },
    'ai-machine-learning': {
        number: '02',
        isCore: true,
        slug: 'ai-machine-learning',
        title: 'AI & Machine Learning',
        shortTitle: 'AI & Machine Learning',
        seoTitle: 'AI & Machine Learning Engineering | Codiora Tech',
        metaDescription:
            'LLM applications, RAG systems, predictive models, intelligent assistants, and AI-powered products built by Codiora Tech.',
        tagline: 'Practical, grounded AI products designed around real data and guardrails.',
        summary:
            'LLM applications, RAG systems, predictive models, intelligent assistants, and AI-powered products.',
        description:
            'Not every AI initiative requires training a custom model from scratch. We help organizations pick the right engineering path, combining foundation model APIs, Retrieval-Augmented Generation (RAG), predictive pipelines, and disciplined evaluation harnesses to build trustworthy AI-powered products.',
        visualTheme: 'forest',
        iconKey: 'cpu',
        capabilities: [
            'LLM-Powered Applications',
            'Retrieval-Augmented Generation (RAG)',
            'Predictive Analytics & ML Integration',
            'Intelligent Domain Assistants',
            'Semantic Search & Knowledge Indexing',
            'Prompt & Guardrail Engineering',
            'Model Evaluation & Safety Testing',
            'FastAPI Inference Services',
        ],
        features: [
            'Source-Grounded RAG Knowledge Assistants',
            'Structured Output Parsing & Tool Calling',
            'Predictive Scoring & Classification Models',
            'Rate-Limited Backend LLM Orchestration',
            'Human Review & Refusal Boundaries',
            'Containerized Model Serving APIs',
        ],
        modelStrategyComparison: {
            heading: 'Choosing the right AI path for your product.',
            intro:
                'We help teams avoid unnecessary training cost by matching the architecture directly to your data, latency needs, and accuracy requirements.',
            options: [
                {
                    label: 'LLM Integration & RAG Systems',
                    whenToUse:
                        'Ideal for internal knowledge assistants, support triage, document synthesis, and conversational interfaces where verified domain docs evolve frequently.',
                    approach:
                        'Pair managed foundation models with curated vector/hybrid retrieval, strict citation rules, input validation, and clear fallback behavior.',
                },
                {
                    label: 'Predictive Models & Custom ML',
                    whenToUse:
                        'Best for structured forecasting, anomaly detection, ranking, or domain-specific classification backed by substantial clean historical datasets.',
                    approach:
                        'Design reproducible Python feature pipelines, offline evaluation suites, FastAPI serving containers, and clear model monitoring hooks.',
                },
            ],
        },
        useCases: [
            {
                title: 'Knowledge Base Assistants',
                description:
                    'Grounded Q&A assistants answering strictly from vetted documentation with citations and fallback prompts.',
            },
            {
                title: 'Document Intelligence',
                description:
                    'Extract structured fields from invoices, contracts, and intake forms into clean relational schemas.',
            },
            {
                title: 'Semantic Product Search',
                description:
                    'Combine natural-language intent search with exact structured filters across large catalogs.',
            },
            {
                title: 'Predictive Operations',
                description:
                    'Support demand forecasting, churn signals, or anomaly alerts powered by clean historical data.',
            },
        ],
        approach: [
            {
                step: '01',
                title: 'Feasibility & Data Audit',
                desc: 'Verify data quality, privacy boundaries, and whether RAG, prompting, or predictive ML fits best.',
            },
            {
                step: '02',
                title: 'Retrieval & Safety Design',
                desc: 'Structure chunking, indexing, citation contracts, and strict out-of-scope refusal rules.',
            },
            {
                step: '03',
                title: 'API Integration & Testing',
                desc: 'Wrap inference behind timeout-bounded, rate-limited APIs and validate against real test prompts.',
            },
            {
                step: '04',
                title: 'Monitoring & Iteration',
                desc: 'Track latency, fallback rates, and token budgets so reliability stays predictable in production.',
            },
        ],
        technologies: ['Python', 'FastAPI', 'Large Language Models', 'RAG Architecture', 'PostgreSQL', 'Redis', 'Docker'],
        relatedProjects: [
            { slug: 'instavision-ai', desc: 'Prompt-driven generative AI studio with async FastAPI queues.' },
            { slug: 'medibot-ai', desc: 'RAG-grounded medical intake assistant with strict source attribution.' },
            { slug: 'freud-ai-wellness', desc: 'Conversational AI assistant with topic organization and safety escalation.' },
        ],
    },
    'business-process-automation': {
        number: '03',
        isCore: true,
        slug: 'business-process-automation',
        title: 'Business Process Automation',
        shortTitle: 'Business Process Automation',
        seoTitle: 'Business Process Automation | Codiora Tech',
        metaDescription:
            'AI agents, workflow automation, business operations, system integrations, and automated workflows built by Codiora Tech.',
        tagline: 'Replace repetitive manual bottlenecks with reliable automated workflows.',
        summary:
            'AI agents, workflow automation, business operations, system integrations, and automated workflows.',
        description:
            'Growing teams lose hours every week copying records between CRMs, spreadsheets, email threads, and back-office tools. We engineer dependable automation workflows combining deterministic APIs, AI task agents, and human-in-the-loop checkpoints.',
        visualTheme: 'forest',
        iconKey: 'workflow',
        capabilities: [
            'AI Agents & Task Orchestration',
            'End-to-End Workflow Automation',
            'CRM & ERP Process Sync',
            'Document & Invoice Processing',
            'Customer Support Triage',
            'Webhook & API Automation',
            'Human-in-the-Loop Approvals',
            'Operational Alerts & Audit Logs',
        ],
        features: [
            'Deterministic Rule Engines + Grounded AI Agents',
            'Automated CRM, Billing & Support Routing',
            'Idempotent Queue Jobs & Safe Retries',
            'Structured Escalation Summaries for Staff',
            'Approval Queues for Sensitive Operations',
            'Full Execution Logging & Failure Notifications',
        ],
        useCases: [
            {
                title: 'Support & Lead Triage',
                description:
                    'Classify incoming inquiries, extract key fields, draft doc-grounded replies, and route complex cases cleanly.',
            },
            {
                title: 'Finance & Document Flows',
                description:
                    'Parse attachments, validate line items against business rules, and queue clean approvals automatically.',
            },
            {
                title: 'Cross-System Sync',
                description:
                    'Keep inventory, CRM deals, invoicing, and team notifications synchronized across APIs without manual exports.',
            },
            {
                title: 'Internal Operations Agents',
                description:
                    'Automate recurring summaries, status checks, and data preparation tasks with strict action boundaries.',
            },
        ],
        approach: [
            {
                step: '01',
                title: 'Bottleneck Mapping',
                desc: 'Document manual handoffs, exception cases, and approval rules across the current workflow.',
            },
            {
                step: '02',
                title: 'Guardrail & Rule Design',
                desc: 'Keep deterministic business logic in code while scoping AI agents strictly to unstructured steps.',
            },
            {
                step: '03',
                title: 'Connector & Queue Build',
                desc: 'Implement idempotent API integrations, retries, rate limits, and clear error notifications.',
            },
            {
                step: '04',
                title: 'Staged Rollout & Review',
                desc: 'Run shadow checks with your team before turning on live actions and ongoing monitoring.',
            },
        ],
        technologies: ['Node.js', 'Python', 'FastAPI', 'AI Agents', 'Redis', 'PostgreSQL', 'REST API'],
        relatedProjects: [
            { slug: 'autosupport', desc: 'Support triage assistant with doc grounding and human escalation.' },
            { slug: 'smartsync', desc: 'Normalized telemetry event pipeline with schema validation.' },
            { slug: 'goexplore-resorts', desc: 'Hospitality booking workflow paired with grounded property Q&A.' },
        ],
    },
    'data-cloud-infrastructure': {
        number: '04',
        isCore: true,
        slug: 'data-cloud-infrastructure',
        title: 'Data & Cloud Infrastructure',
        shortTitle: 'Data & Cloud Infrastructure',
        seoTitle: 'Data & Cloud Infrastructure | Codiora Tech',
        metaDescription:
            'Data engineering, analytics pipelines, cloud architecture, DevOps, and scalable infrastructure built by Codiora Tech.',
        tagline: 'Resilient data pipelines and cloud foundations built for dependable scale.',
        summary:
            'Data engineering, analytics pipelines, cloud architecture, DevOps, and scalable infrastructure.',
        description:
            'Software and AI systems depend on clean data pipelines and reliable infrastructure beneath them. We design ETL and analytics workflows, containerized deployments, CI/CD automation, database optimization, and security-hardened cloud environments.',
        visualTheme: 'forest',
        iconKey: 'cloud',
        capabilities: [
            'Data Engineering & ETL Pipelines',
            'Analytics & Reporting Infrastructure',
            'Cloud Architecture Design',
            'DevOps & CI/CD Automation',
            'Docker Containerization',
            'Database Indexing & Optimization',
            'Security & Secret Management',
            'Monitoring, Backups & Recovery',
        ],
        features: [
            'Reproducible Docker & Cloud Environments',
            'Automated ETL & Scheduled Data Workflows',
            'Zero-Downtime CI/CD Release Pipelines',
            'PostgreSQL & Redis Performance Tuning',
            'Hardened CSP, TLS & Least-Privilege Access',
            'Health Probes, Logging & Backup Routines',
        ],
        useCases: [
            {
                title: 'Unified Analytics Pipelines',
                description:
                    'Consolidate operational databases, SaaS webhooks, and event streams into reliable reporting models.',
            },
            {
                title: 'Production Cloud Setup',
                description:
                    'Structure VPC boundaries, secret management, HTTPS headers, and automated deployments on AWS or Vercel.',
            },
            {
                title: 'CI/CD Modernization',
                description:
                    'Eliminate fragile manual server updates with automated build, lint, test, and rollback pipelines.',
            },
            {
                title: 'Database Reliability',
                description:
                    'Optimize slow queries, configure connection pooling, and verify automated backup restoration.',
            },
        ],
        approach: [
            {
                step: '01',
                title: 'Workload & Risk Audit',
                desc: 'Inspect traffic patterns, data volume, secret handling, and existing deployment bottlenecks.',
            },
            {
                step: '02',
                title: 'Target Architecture Blueprint',
                desc: 'Design clean network isolation, container boundaries, storage tiers, and backup schedules.',
            },
            {
                step: '03',
                title: 'Pipeline & Infra Build',
                desc: 'Implement automated builds, schema migrations, observability hooks, and health checks.',
            },
            {
                step: '04',
                title: 'Hardening & Documentation',
                desc: 'Document runbooks, environment variables, and scaling paths cleanly for your internal team.',
            },
        ],
        technologies: ['AWS', 'Docker', 'Vercel', 'PostgreSQL', 'Redis', 'Node.js', 'Python', 'Cloud Architecture'],
        relatedProjects: [
            { slug: 'smartsync', desc: 'MQTT device telemetry ingestion and Dockerized monitoring stack.' },
            { slug: 'neonmarket', desc: 'High-read marketplace backend powered by Redis caching patterns.' },
            { slug: 'instavision-ai', desc: 'Async FastAPI inference queue protected by Redis rate limiting.' },
        ],
    },

    /* ============================================================
       8 SPECIALIZED SUB-SERVICE TRACKS (exact matching slugs)
    ============================================================ */
    'web-saas-development': {
        isCore: false,
        slug: 'web-saas-development',
        title: 'Web & SaaS Development',
        shortTitle: 'Web & SaaS',
        seoTitle: 'Web & SaaS Development | Codiora Tech',
        metaDescription: 'Business platforms, multi-tenant SaaS products, and operational dashboards engineered with React, Next.js, and Node.js.',
        tagline: 'Business platforms, SaaS, dashboards',
        summary: 'Business platforms, SaaS, dashboards.',
        description:
            'From customer-facing web platforms to multi-tenant SaaS applications and internal analytics dashboards, we engineer fast, maintainable browser software structured around clean component systems and reliable backend APIs.',
        capabilities: [
            'Multi-Tenant SaaS Architecture',
            'Custom Business Web Platforms',
            'Executive & Operations Dashboards',
            'Role-Based Access Control (RBAC)',
            'Responsive D2C Storefronts',
            'WCAG-Conscious Accessibility',
        ],
        features: [
            'Static-first & SSR Next.js rendering',
            'Modular TypeScript UI component libraries',
            'URL-synced filtering and clean empty states',
            'Full source code ownership with clean documentation',
        ],
        approach: [
            { step: '01', title: 'UX & Data Scope', desc: 'Map core screens, tenant roles, and API contracts.' },
            { step: '02', title: 'Core Build', desc: 'Develop responsive interfaces and validated backend endpoints.' },
            { step: '03', title: 'QA & Launch', desc: 'Verify accessibility, cross-device layout, and production deployment.' },
        ],
        technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'PostgreSQL'],
        relatedProjects: [
            { slug: 'sseraskin', desc: 'Clinical skincare D2C storefront across desktop and mobile.' },
            { slug: 'fots-furniture', desc: 'Editorial furniture commerce storefront and collection catalog.' },
            { slug: 'keyly-real-estate', desc: 'Multi-criteria property portal with shareable search state.' },
        ],
    },
    'mobile-app-development': {
        isCore: false,
        slug: 'mobile-app-development',
        title: 'Mobile App Development',
        shortTitle: 'Mobile Apps',
        seoTitle: 'Mobile App Development | Codiora Tech',
        metaDescription: 'Android, iOS, and cross-platform mobile applications engineered cleanly with React Native and robust backend APIs.',
        tagline: 'Android, iOS, cross-platform',
        summary: 'Android, iOS, cross-platform.',
        description:
            'We design and build Android, iOS, and cross-platform mobile applications focused on responsive ergonomics, offline-resilient states, secure API communication, and smooth booking or operational workflows.',
        capabilities: [
            'Cross-Platform React Native Apps',
            'iOS & Android Product Delivery',
            'Booking & Scheduling Workflows',
            'Push Notifications & Deep Links',
            'API Sync & Offline Resilience',
            'Accessible Thumb-Friendly UX',
        ],
        features: [
            'Shared TypeScript codebase across iOS and Android',
            'Clear loading, empty, and retry states on mobile networks',
            'Atomic backend locking for reservations and orders',
            'Store-ready builds with clean release documentation',
        ],
        approach: [
            { step: '01', title: 'Flow & Navigation Map', desc: 'Design compact thumb-friendly journeys and offline rules.' },
            { step: '02', title: 'App & API Engineering', desc: 'Build screens connected to typed, validated mobile APIs.' },
            { step: '03', title: 'Device QA & Release', desc: 'Test across screen sizes, network speeds, and submission checks.' },
        ],
        technologies: ['React Native', 'TypeScript', 'Node.js', 'PostgreSQL', 'REST API'],
        relatedProjects: [
            { slug: 'caremade-telehealth', desc: 'Specialist discovery and conflict-free appointment booking app.' },
            { slug: 'travel-discovery-app', desc: 'Regional tourism discovery, hours, pricing, and booking app.' },
            { slug: 'freud-ai-wellness', desc: 'Mobile AI companion with voice notes and topic organization.' },
        ],
    },
    'ai-integration': {
        isCore: false,
        slug: 'ai-integration',
        title: 'AI Integration',
        shortTitle: 'AI Integration',
        seoTitle: 'AI Integration (LLM, RAG & Chatbots) | Codiora Tech',
        metaDescription: 'Integrate LLMs, Retrieval-Augmented Generation (RAG), and grounded AI chatbots directly into your existing web or SaaS products.',
        tagline: 'LLM, RAG, AI chatbot',
        summary: 'LLM, RAG, AI chatbot.',
        description:
            'Add practical intelligence directly into products your team and customers already use. We integrate foundation LLM APIs, curated RAG knowledge search, and scoped AI chatbots with strong privacy, citation, and rate-limit controls.',
        capabilities: [
            'LLM API Integration',
            'RAG Knowledge Base Search',
            'Grounded AI Chatbots',
            'Document Q&A & Summarization',
            'Prompt Injection Protection',
            'Token & Latency Controls',
        ],
        features: [
            'Server-side secret hygiene with zero client key exposure',
            'Source-cited responses with clear unknown-answer fallbacks',
            'Sliding-window rate limiting protecting API budgets',
            'Clean markdown formatting inside responsive chat widgets',
        ],
        approach: [
            { step: '01', title: 'Use-Case Scoping', desc: 'Target high-value queries backed by reliable internal data.' },
            { step: '02', title: 'RAG & Guardrail Build', desc: 'Index vetted documents and enforce concise system prompts.' },
            { step: '03', title: 'Live Hardening', desc: 'Apply origin checks, timeouts, and structured error recovery.' },
        ],
        technologies: ['Python', 'FastAPI', 'Large Language Models', 'RAG Architecture', 'Node.js', 'Redis'],
        relatedProjects: [
            { slug: 'medibot-ai', desc: 'RAG-grounded medical intake assistant with source attribution.' },
            { slug: 'goexplore-resorts', desc: 'Grounded AI property policy Q&A bar inside a booking flow.' },
            { slug: 'instavision-ai', desc: 'Prompt-driven AI web application with async job status.' },
        ],
    },
    'ai-agents': {
        isCore: false,
        slug: 'ai-agents',
        title: 'AI Agents',
        shortTitle: 'AI Agents',
        seoTitle: 'AI Agents & Multi-Agent Systems | Codiora Tech',
        metaDescription: 'Autonomous agents and multi-agent systems engineered with deterministic tools, human oversight, and strict safety boundaries.',
        tagline: 'Autonomous agents, multi-agent systems',
        summary: 'Autonomous agents, multi-agent systems.',
        description:
            'We design task-focused AI agents and coordinated multi-agent workflows that classify incoming work, query approved tools safely, synthesize structured summaries, and escalate sensitive decisions to human reviewers.',
        capabilities: [
            'Autonomous Task Agents',
            'Multi-Agent Orchestration',
            'Tool-Calling & API Guardrails',
            'Structured Handoff Summaries',
            'Human-in-the-Loop Escalation',
            'Execution Tracing & Audits',
        ],
        features: [
            'Scoped tool permissions preventing unsafe side effects',
            'Deterministic validation before every downstream API call',
            'Clear retry budgets preventing runaway execution loops',
            'Full step-level observability for operations teams',
        ],
        approach: [
            { step: '01', title: 'Boundary Definition', desc: 'Separate autonomous steps from human-approved actions.' },
            { step: '02', title: 'Tool & Agent Build', desc: 'Wire typed tools, memory limits, and structured output schemas.' },
            { step: '03', title: 'Evaluation & Rollout', desc: 'Test edge cases and prompt attacks before production access.' },
        ],
        technologies: ['Python', 'FastAPI', 'Node.js', 'AI Agents', 'AI API Integration', 'Redis'],
        relatedProjects: [
            { slug: 'autosupport', desc: 'Triage agent with doc grounding and structured human handoff.' },
            { slug: 'freud-ai-wellness', desc: 'Conversational companion with deterministic escalation logic.' },
            { slug: 'medibot-ai', desc: 'Two-stage intake validation and retrieval orchestration.' },
        ],
    },
    'business-automation': {
        isCore: false,
        slug: 'business-automation',
        title: 'Business Automation',
        shortTitle: 'Business Automation',
        seoTitle: 'Business Automation (CRM, ERP & Workflows) | Codiora Tech',
        metaDescription: 'CRM, ERP, and operational workflow automation tailored to reduce manual data entry and connect back-office tools reliably.',
        tagline: 'CRM, ERP, workflow automation',
        summary: 'CRM, ERP, workflow automation.',
        description:
            'Connect your CRM, ERP, inventory, billing, and customer communication channels into reliable automated flows. We eliminate repetitive manual entry while keeping finance and operational exceptions visible to your team.',
        capabilities: [
            'CRM Pipeline Automation',
            'ERP & Inventory Sync',
            'Order & Invoice Workflows',
            'Approval & Notification Chains',
            'Scheduled Reporting Automation',
            'Exception & Retry Handling',
        ],
        features: [
            'Idempotent webhooks preventing duplicate records',
            'Audit-friendly execution logs for accounting and ops',
            'Role-scoped approval queues for edge cases',
            'Modular adapters supporting future vendor switches',
        ],
        approach: [
            { step: '01', title: 'Process Audit', desc: 'Trace manual steps, data handoffs, and common error points.' },
            { step: '02', title: 'Connector Engineering', desc: 'Build validated API sync jobs and notification triggers.' },
            { step: '03', title: 'Monitoring Setup', desc: 'Add failure alerts and concise operational dashboards.' },
        ],
        technologies: ['Node.js', 'Python', 'PostgreSQL', 'Redis', 'REST API'],
        relatedProjects: [
            { slug: 'autosupport', desc: 'Automated support triage and routing workflow.' },
            { slug: 'smartsync', desc: 'Automated device payload validation and alert routing.' },
            { slug: 'keyly-real-estate', desc: 'Structured property lead capture and inquiry routing.' },
        ],
    },
    'data-engineering': {
        isCore: false,
        slug: 'data-engineering',
        title: 'Data Engineering',
        shortTitle: 'Data Engineering',
        seoTitle: 'Data Engineering (ETL, Pipelines & Analytics) | Codiora Tech',
        metaDescription: 'ETL jobs, structured data pipelines, schema validation, and analytics warehouses built by Codiora Tech.',
        tagline: 'ETL, data pipelines, analytics',
        summary: 'ETL, data pipelines, analytics.',
        description:
            'Turn fragmented raw sources into clean, dependable datasets. We build repeatable ETL pipelines, automated extraction workflows, schema validation layers, and analytics-ready databases powering dashboards and AI systems.',
        capabilities: [
            'ETL & ELT Data Pipelines',
            'Automated Data Extraction',
            'Schema Validation & Cleansing',
            'Analytics Warehouse Modeling',
            'Event & Telemetry Ingestion',
            'Scheduled Sync & Backfills',
        ],
        features: [
            'Quarantine dead-letter logs for malformed incoming records',
            'Idempotent ingestion handling retries and late data cleanly',
            'Indexed PostgreSQL models built for fast BI queries',
            'Clear lineage and monitoring across pipeline stages',
        ],
        approach: [
            { step: '01', title: 'Source & Schema Audit', desc: 'Catalog incoming formats, frequency, and quality gaps.' },
            { step: '02', title: 'Pipeline Build', desc: 'Implement validated extraction, transformation, and loading jobs.' },
            { step: '03', title: 'Reliability & Alerts', desc: 'Add backfill tools, run logs, and freshness alerts.' },
        ],
        technologies: ['Python', 'Node.js', 'PostgreSQL', 'MongoDB', 'Redis', 'Docker'],
        relatedProjects: [
            { slug: 'smartsync', desc: 'Unified JSON telemetry ingestion and time-series storage.' },
            { slug: 'neonmarket', desc: 'High-read marketplace data streaming and cache layers.' },
            { slug: 'explorer-nature', desc: 'Structured multi-day destination and itinerary catalog schema.' },
        ],
    },
    'cloud-devops': {
        isCore: false,
        slug: 'cloud-devops',
        title: 'Cloud & DevOps',
        shortTitle: 'Cloud & DevOps',
        seoTitle: 'Cloud & DevOps (AWS, Docker & CI/CD) | Codiora Tech',
        metaDescription: 'AWS cloud setups, Docker containerization, CI/CD automation, and production deployment engineering by Codiora Tech.',
        tagline: 'AWS, Docker, CI/CD, deployment',
        summary: 'AWS, Docker, CI/CD, deployment.',
        description:
            'Ship updates calmly with repeatable infrastructure. We configure AWS and Vercel deployments, Dockerized stacks, automated CI/CD checks, security headers, logging, and tested backup strategies tailored to your team.',
        capabilities: [
            'AWS & Cloud Deployments',
            'Docker Containerization',
            'CI/CD Pipeline Automation',
            'Security & CSP Hardening',
            'Environment & Secret Hygiene',
            'Health Checks & Backups',
        ],
        features: [
            'Consistent Docker environments from local dev to production',
            'Automated lint, build, and smoke checks before release',
            'Least-privilege IAM and strict environment separation',
            'Clear runbooks enabling fast team onboarding',
        ],
        approach: [
            { step: '01', title: 'Infra Assessment', desc: 'Review hosting, release friction, and security exposure.' },
            { step: '02', title: 'Automation Setup', desc: 'Containerize services and wire repeatable CI/CD pipelines.' },
            { step: '03', title: 'Hardening & Handover', desc: 'Verify backups, headers, alerts, and team access.' },
        ],
        technologies: ['AWS', 'Docker', 'Vercel', 'PostgreSQL', 'Redis', 'Cloud Architecture'],
        relatedProjects: [
            { slug: 'smartsync', desc: 'Containerized worker, broker, and monitoring stack.' },
            { slug: 'instavision-ai', desc: 'Rate-limited FastAPI backend with Redis state caching.' },
            { slug: 'neonmarket', desc: 'Redis-cached production-style web architecture.' },
        ],
    },
    'api-system-integration': {
        isCore: false,
        slug: 'api-system-integration',
        title: 'API & System Integration',
        shortTitle: 'API & Integrations',
        seoTitle: 'API & System Integration | Codiora Tech',
        metaDescription: 'Third-party APIs, payment gateways, webhooks, and custom backend system integrations built cleanly by Codiora Tech.',
        tagline: 'Third-party APIs, payment, integrations',
        summary: 'Third-party APIs, payment, integrations.',
        description:
            'Connect your software cleanly with payment processors, CRMs, couriers, SMS/email providers, authentication suites, and partner APIs. We build typed, well-documented integration layers with signature verification and graceful fallbacks.',
        capabilities: [
            'Third-Party API Connectors',
            'Payment Gateway Integration',
            'Webhook Signature Verification',
            'REST & GraphQL Design',
            'OAuth & SSO Integration',
            'Rate Limiting & Retries',
        ],
        features: [
            'Strict server-side payload validation and schema guards',
            'Idempotency keys preventing duplicate charges or events',
            'Timeout-bounded calls with clear upstream error handling',
            'Documented OpenAPI/contract specs for internal teams',
        ],
        approach: [
            { step: '01', title: 'Contract Mapping', desc: 'Audit third-party rate limits, auth methods, and webhook payloads.' },
            { step: '02', title: 'Adapter Build', desc: 'Isolate vendor logic behind clean, testable backend modules.' },
            { step: '03', title: 'Security & Testing', desc: 'Verify signatures, timeouts, retries, and failure alerts.' },
        ],
        technologies: ['Node.js', 'NestJS', 'Python', 'FastAPI', 'REST API', 'PostgreSQL', 'Redis'],
        relatedProjects: [
            { slug: 'keyly-real-estate', desc: 'Structured REST query API and validated inquiry pipeline.' },
            { slug: 'caremade-telehealth', desc: 'Transactional scheduling API preventing double-bookings.' },
            { slug: 'autosupport', desc: 'Validated orchestration API bridging chat UI and backend tools.' },
        ],
    },
};

export function getCoreServices() {
    return CORE_SERVICE_SLUGS.map((slug) => servicesData[slug]).filter(Boolean);
}

export function getSpecializedServices() {
    return SPECIALIZED_SERVICE_SLUGS.map((slug) => servicesData[slug]).filter(Boolean);
}

export function getAllServices() {
    return Object.values(servicesData);
}
