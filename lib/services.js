/**
 * Unified Services Data: Codiora Tech
 * Four core flagship practices + seven preserved specialized service tracks.
 */

export const CORE_SERVICE_SLUGS = [
    'custom-software-development',
    'applied-ai-engineering',
    'business-automation',
    'data-cloud-infrastructure',
];

export const SPECIALIZED_SERVICE_SLUGS = [
    'enterprise-apps',
    'web-architecture',
    'web-scraping',
    'devops-cloud',
    'mobile-innovation',
    'immersive-ui-ux',
    'growth-marketing',
];

export const servicesData = {
    'custom-software-development': {
        number: '01',
        isCore: true,
        slug: 'custom-software-development',
        title: 'Custom Software Development',
        shortTitle: 'Custom Software',
        seoTitle: 'Custom Software Development | Codiora Tech',
        metaDescription:
            'Custom software, SaaS platforms, web applications, enterprise systems, and API development built by Codiora Tech.',
        tagline: 'Dependable software products engineered around your business domain.',
        summary:
            'Custom software, SaaS platforms, web applications, enterprise systems, and API development.',
        description:
            'Off the shelf software often forces growing teams to bend their operations around rigid limitations. We architect and build custom software, multi tenant SaaS platforms, web applications, enterprise systems, and clean APIs designed for maintainability and long term scale.',
        visualTheme: 'forest',
        iconKey: 'code',
        heroImage: '/images/services/custom-software-development-v2.webp',
        heroImageAlt: 'Two software engineers collaborating over code on dual monitors',
        heroImageFit: 'cover',
        heroImageBg: '#131416',
        capabilities: [
            'Custom Software Development',
            'SaaS Platform Engineering',
            'Full Stack Web Applications',
            'Enterprise Business Systems',
            'REST & GraphQL API Development',
            'Database & Schema Architecture',
            'Legacy System Modernization',
            'Third Party System Integration',
        ],
        features: [
            'Custom Software & Internal Operational Tools',
            'Multi Tenant SaaS Platforms & Dashboards',
            'Versioned Backend APIs & Integration Layers',
            'Relational & Document Database Design',
            'Codebase Audits & Incremental Modernization',
            'Automated QA, Accessibility & Performance Tuning',
        ],
        overviewHeading: 'Modern Engineering Built Around Your Workflows',
        overviewPoints: [
            {
                lead: 'End to end delivery',
                body: 'from domain modeling and UI engineering to backend APIs, relational databases, and cloud handover tailored directly to your requirements.',
            },
            {
                lead: 'Modular architecture',
                body: 'cleanly separates presentation, business rules, and data layers so future features ship faster without rewriting foundational code.',
            },
            {
                lead: 'Seamless integration',
                body: 'connects payment gateways, CRMs, identity providers, and legacy databases through validated, versioned REST or GraphQL contracts.',
            },
            {
                lead: 'Production readiness',
                body: 'bakes in automated build checks, input validation, WCAG conscious accessibility, and clean repository documentation from day one.',
            },
        ],
        deliverablesList: [
            {
                title: 'Tailored Product Builds',
                desc: 'Web platforms and internal tools crafted specifically around your team workflows.',
            },
            {
                title: 'Clean System Architecture',
                desc: 'Decoupled services and typed schemas structured to evolve without brittle rewrites.',
            },
            {
                title: 'API & Data Integration',
                desc: 'Reliable third party integrations linking billing, CRMs, and partner ecosystems.',
            },
            {
                title: 'Maintainable Codebases',
                desc: 'Readable TypeScript and modular React components ready for your internal team.',
            },
            {
                title: 'Full Code & IP Ownership',
                desc: 'Complete Git repository, infrastructure configs, and runbooks handed over cleanly.',
            },
        ],
        valueCards: [
            {
                title: 'Full Stack Web & SaaS',
                desc: 'Multi tenant platforms, customer portals, and dashboards built on React, Next.js, Node.js, and PostgreSQL.',
                image: '/images/services/web-architecture-frontend-engineering-v2.webp',
                fit: 'cover',
                bg: '#f2f2f2',
                href: '/services/web-architecture',
            },
            {
                title: 'Enterprise Applications',
                desc: 'Role scoped operational tools, ERP adjacent workflows, and clean relational reporting systems.',
                image: '/images/services/enterprise-web-saas-applications.webp',
                fit: 'contain',
                bg: '#2068b4',
                href: '/services/enterprise-apps',
            },
            {
                title: 'Performance & Modernization',
                desc: 'Audit legacy bottlenecks, refactor tight dependencies, and speed up core user journeys.',
                image: '/images/services/custom-software-development-v2.webp',
                fit: 'cover',
                bg: '#131416',
                href: '/contact?service=Custom%20Software%20Development',
            },
        ],
        useCases: [
            {
                title: 'B2B SaaS Platforms',
                description:
                    'Multi tenant platforms with organization workspaces, RBAC, subscription hooks, and executive reporting.',
            },
            {
                title: 'Enterprise Operations Portals',
                description:
                    'Tailored ERP adjacent portals, inventory trackers, approval flows, and multi branch dashboards.',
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
        technologies: [
            'Next.js',
            'React',
            'TypeScript',
            'JavaScript',
            'Tailwind CSS',
            'Node.js',
            'Express.js',
            'NestJS',
            'Python',
            'FastAPI',
            'PostgreSQL',
            'MongoDB',
            'MySQL',
            'MariaDB',
            'Redis',
            'REST API',
            'GraphQL',
            'Docker',
        ],
        relatedProjects: [
            { slug: 'fots-furniture', desc: 'Editorial luxury furniture commerce storefront and collection catalog.' },
            { slug: 'sseraskin', desc: 'Clinical skincare e-commerce storefront designed across desktop and mobile.' },
            { slug: 'keyly-real-estate', desc: 'Multi criteria property discovery portal with URL synced search state.' },
        ],
    },
    'applied-ai-engineering': {
        number: '02',
        isCore: true,
        slug: 'applied-ai-engineering',
        title: 'Applied AI Engineering',
        shortTitle: 'Applied AI',
        seoTitle: 'Applied AI Engineering | Codiora Tech',
        metaDescription:
            'LLM applications, RAG systems, predictive models, intelligent assistants, and AI powered products built by Codiora Tech.',
        tagline: 'Practical, grounded AI products designed around real data and guardrails.',
        summary:
            'LLM applications, RAG systems, predictive models, intelligent assistants, and AI powered products.',
        description:
            'Not every AI initiative requires training a custom model from scratch. We help organizations pick the right engineering path, combining foundation model APIs, Retrieval Augmented Generation (RAG), predictive pipelines, and disciplined evaluation harnesses to build trustworthy AI powered products.',
        visualTheme: 'forest',
        iconKey: 'cpu',
        heroImage: '/images/services/applied-ai-engineering.webp',
        heroImageAlt: 'Engineer operating a tablet alongside an illuminated robotic arm representing applied AI engineering',
        heroImageFit: 'cover',
        heroImageBg: '#030d23',
        capabilities: [
            'LLM Powered Applications',
            'Retrieval Augmented Generation (RAG)',
            'Predictive Analytics & ML Integration',
            'Intelligent Domain Assistants',
            'Semantic Search & Knowledge Indexing',
            'Prompt & Guardrail Engineering',
            'Model Evaluation & Safety Testing',
            'FastAPI Inference Services',
        ],
        features: [
            'Source Grounded RAG Knowledge Assistants',
            'Structured Output Parsing & Tool Calling',
            'Predictive Scoring & Classification Models',
            'Rate Limited Backend LLM Orchestration',
            'Human Review & Refusal Boundaries',
            'Containerized Model Serving APIs',
        ],
        overviewHeading: 'Grounded AI Architecture Built for Real Production Traffic',
        overviewPoints: [
            {
                lead: 'Right sized model strategy',
                body: 'helps you decide clearly between fast LLM API integration, RAG retrieval pipelines, or custom predictive ML based on real data availability.',
            },
            {
                lead: 'Source grounded responses',
                body: 'anchor every answer to curated domain documents with explicit citation formatting and clear refusal rules whenever facts are missing.',
            },
            {
                lead: 'Security & budget controls',
                body: 'keep API keys strictly server side behind input validation, prompt injection separation, timeouts, and Redis sliding window rate limits.',
            },
            {
                lead: 'Observable AI pipelines',
                body: 'track latency, fallback rates, and retrieval relevance so assistant quality stays dependable after launch.',
            },
        ],
        deliverablesList: [
            {
                title: 'LLM & RAG Assistants',
                desc: 'Knowledge grounded chat interfaces wired cleanly to your internal docs and catalogs.',
            },
            {
                title: 'Semantic Search Engines',
                desc: 'Hybrid keyword and vector search returning precise, permission scoped answers.',
            },
            {
                title: 'Safety & Prompt Guardrails',
                desc: 'Deterministic checks, citation rules, and clean fallback messaging for edge cases.',
            },
            {
                title: 'FastAPI Inference Backends',
                desc: 'Timeout bounded, containerized services decoupling AI workloads from web UIs.',
            },
            {
                title: 'Evaluation & Cost Controls',
                desc: 'Token caps, rate limits, and repeatable test prompts protecting quality and budgets.',
            },
        ],
        valueCards: [
            {
                title: 'AI Chatbots & RAG',
                desc: 'Conversational assistants answering strictly from verified product docs, policies, and knowledge bases.',
                image: '/images/services/business-automation-v2.webp',
                fit: 'cover',
                bg: '#030509',
                href: '/contact?service=Applied%20AI%20Engineering',
            },
            {
                title: 'Intelligent Product Features',
                desc: 'Add smart extraction, summarization, and semantic search straight into your existing SaaS product.',
                image: '/images/services/applied-ai-engineering.webp',
                fit: 'cover',
                bg: '#030d23',
                href: '/case-studies/instavision-ai',
            },
            {
                title: 'Safety & Evaluation Setup',
                desc: 'Prevent hallucinations and prompt abuse with structured output contracts and rate limiting.',
                image: '/images/services/enterprise-data-automation-integration.webp',
                fit: 'contain',
                bg: '#FFFFFF',
                href: '/case-studies/medibot-ai',
            },
        ],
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
                    'Combine natural language intent search with exact structured filters across large catalogs.',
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
                desc: 'Structure chunking, indexing, citation contracts, and strict out of scope refusal rules.',
            },
            {
                step: '03',
                title: 'API Integration & Testing',
                desc: 'Wrap inference behind timeout bounded, rate limited APIs and validate against real test prompts.',
            },
            {
                step: '04',
                title: 'Monitoring & Iteration',
                desc: 'Track latency, fallback rates, and token budgets so reliability stays predictable in production.',
            },
        ],
        technologies: ['Python', 'FastAPI', 'Large Language Models', 'RAG Architecture', 'PostgreSQL', 'Redis', 'Docker'],
        relatedProjects: [
            { slug: 'instavision-ai', desc: 'Prompt driven generative AI studio with async FastAPI queues.' },
            { slug: 'medibot-ai', desc: 'RAG grounded medical intake assistant with strict source attribution.' },
            { slug: 'freud-ai-wellness', desc: 'Conversational AI assistant with topic organization and safety escalation.' },
        ],
    },
    'business-automation': {
        number: '03',
        isCore: true,
        slug: 'business-automation',
        title: 'Business Automation',
        shortTitle: 'Business Automation',
        seoTitle: 'Business Automation & AI Workflows | Codiora Tech',
        metaDescription:
            'AI agents, workflow automation, business operations, system integrations, and automated workflows built by Codiora Tech.',
        tagline: 'Replace repetitive manual bottlenecks with reliable automated workflows.',
        summary:
            'AI agents, workflow automation, business operations, system integrations, and automated workflows.',
        description:
            'Growing teams lose hours every week copying records between CRMs, spreadsheets, email threads, and back office tools. We engineer dependable automation workflows combining deterministic APIs, AI task agents, and human in the loop checkpoints.',
        visualTheme: 'forest',
        iconKey: 'workflow',
        heroImage: '/images/services/business-automation-v2.webp',
        heroImageAlt: 'AI business automation assistant holographic display over a laptop',
        heroImageFit: 'cover',
        heroImageBg: '#030509',
        capabilities: [
            'AI Agents & Task Orchestration',
            'End to End Workflow Automation',
            'CRM & ERP Process Sync',
            'Document & Invoice Processing',
            'Customer Support Triage',
            'Webhook & API Automation',
            'Human in the Loop Approvals',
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
        overviewHeading: 'Eliminate Manual Handoffs Without Sacrificing Control',
        overviewPoints: [
            {
                lead: 'Deterministic rules first',
                body: 'keep calculations, permissions, and state updates in tested code while scoping AI strictly to unstructured sorting, extraction, and drafting.',
            },
            {
                lead: 'Connected back office tools',
                body: 'sync CRMs, ERPs, inventory records, ticketing inboxes, and notification channels through resilient webhook and API pipelines.',
            },
            {
                lead: 'Human in the loop checkpoints',
                body: 'route sensitive billing, refund, or policy exceptions into clear review queues with concise summaries before taking action.',
            },
            {
                lead: 'Safe retries & audit logs',
                body: 'prevent duplicate records with idempotency keys, structured run history, and instant alerts when upstream APIs stall.',
            },
        ],
        deliverablesList: [
            {
                title: 'AI Support Triage',
                desc: 'Classify incoming messages, draft doc backed replies, and escalate cleanly to staff.',
            },
            {
                title: 'CRM & ERP Data Sync',
                desc: 'Keep deals, orders, invoices, and stock aligned automatically across platforms.',
            },
            {
                title: 'Document Extraction Flows',
                desc: 'Turn incoming invoices, forms, and PDFs into validated structured database entries.',
            },
            {
                title: 'Approval & Exception Queues',
                desc: 'Give operations teams clear visibility and one click sign off on edge cases.',
            },
            {
                title: 'Observable Worker Jobs',
                desc: 'Background queues with retry handling, logs, and transparent failure alerts.',
            },
        ],
        valueCards: [
            {
                title: 'Operational Workflow Sync',
                desc: 'Connect spreadsheets, CRMs, ERPs, and payment hooks into one reliable event driven backbone.',
                image: '/images/services/enterprise-data-automation-integration.webp',
                fit: 'contain',
                bg: '#FFFFFF',
                href: '/services/web-scraping',
            },
            {
                title: 'Support & Inbox Agents',
                desc: 'Cut repetitive drafting with grounded triage assistants and structured human escalation.',
                image: '/images/services/business-automation-v2.webp',
                fit: 'cover',
                bg: '#030509',
                href: '/case-studies/autosupport',
            },
            {
                title: 'Scheduled Data Pipelines',
                desc: 'Run clean ETL, catalog syncs, and automated operational summaries with zero manual exports.',
                image: '/images/services/web-architecture-frontend-engineering-v2.webp',
                fit: 'cover',
                bg: '#f2f2f2',
                href: '/case-studies/smartsync',
            },
        ],
        useCases: [
            {
                title: 'Support & Lead Triage',
                description:
                    'Classify incoming inquiries, extract key fields, draft doc grounded replies, and route complex cases cleanly.',
            },
            {
                title: 'Finance & Document Flows',
                description:
                    'Parse attachments, validate line items against business rules, and queue clean approvals automatically.',
            },
            {
                title: 'Cross System Sync',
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
        shortTitle: 'Data & Cloud',
        seoTitle: 'Data & Cloud Infrastructure | Codiora Tech',
        metaDescription:
            'Data engineering, analytics pipelines, cloud architecture, DevOps, and scalable infrastructure built by Codiora Tech.',
        tagline: 'Resilient data pipelines and cloud foundations built for dependable scale.',
        summary:
            'Data engineering, analytics pipelines, cloud architecture, DevOps, and scalable infrastructure.',
        description:
            'Software and AI systems depend on clean data pipelines and reliable infrastructure beneath them. We design ETL and analytics workflows, containerized deployments, CI/CD automation, database optimization, and security hardened cloud environments.',
        visualTheme: 'forest',
        iconKey: 'cloud',
        heroImage: '/images/services/data-cloud-infrastructure.webp',
        heroImageAlt: 'Cloud big data, fog layer, IoT/M2M, and cybersecurity architecture diagram',
        heroImageFit: 'contain',
        heroImageBg: '#FFFFFF',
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
            'Zero Downtime CI/CD Release Pipelines',
            'PostgreSQL & Redis Performance Tuning',
            'Hardened CSP, TLS & Least Privilege Access',
            'Health Probes, Logging & Backup Routines',
        ],
        overviewHeading: 'Cloud Foundations Engineered for Uptime, Security & Clarity',
        overviewPoints: [
            {
                lead: 'Reproducible environments',
                body: 'use Docker packaging and versioned configs so local development, staging previews, and production behave identically.',
            },
            {
                lead: 'Automated release pipelines',
                body: 'replace risky manual deployments with CI/CD checks covering builds, linting, smoke tests, and clean rollbacks.',
            },
            {
                lead: 'Data pipeline reliability',
                body: 'keeps ETL and analytics feeds validated, indexed, and monitored so downstream dashboards and AI tools stay trustworthy.',
            },
            {
                lead: 'Security & secret hygiene',
                body: 'enforces least privilege credentials, TLS, strict CSP headers, rate limits, and tested backup restoration routines.',
            },
        ],
        deliverablesList: [
            {
                title: 'Docker & Cloud Setup',
                desc: 'Clean containerized deployments configured for AWS, Vercel, and Linux hosting.',
            },
            {
                title: 'CI/CD Pipeline Automation',
                desc: 'Automated build, lint, test, and staging release gates on every pull request.',
            },
            {
                title: 'ETL & Analytics Pipelines',
                desc: 'Schema validated data ingestion jobs feeding dashboards and reporting warehouses.',
            },
            {
                title: 'Database Optimization',
                desc: 'Query profiling, composite indexing, connection pooling, and automated backups.',
            },
            {
                title: 'Security & Runbooks',
                desc: 'Hardened headers, secret separation, health checks, and clear ops documentation.',
            },
        ],
        valueCards: [
            {
                title: 'DevOps & CI/CD',
                desc: 'Automate testing, builds, and repeatable staging/production releases across your repositories.',
                image: '/images/services/devops-cloud-operations-v2.webp',
                fit: 'cover',
                bg: '#020612',
                href: '/services/devops-cloud',
            },
            {
                title: 'Data & Telemetry Pipelines',
                desc: 'Normalize raw operational feeds into validated, query fast PostgreSQL and Redis stores.',
                image: '/images/services/enterprise-data-automation-integration.webp',
                fit: 'contain',
                bg: '#FFFFFF',
                href: '/case-studies/smartsync',
            },
            {
                title: 'Security & Hardening',
                desc: 'Tighten CSP policies, API rate limits, secret hygiene, and backup recovery checks.',
                image: '/images/services/data-cloud-infrastructure.webp',
                fit: 'contain',
                bg: '#FFFFFF',
                href: '/contact?service=Data%20%26%20Cloud%20Infrastructure',
            },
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
            { slug: 'neonmarket', desc: 'High read marketplace backend powered by Redis caching patterns.' },
            { slug: 'instavision-ai', desc: 'Async FastAPI inference queue protected by Redis rate limiting.' },
        ],
    },

// =========================================================================
    // Preserved Specialized / Legacy Service Slugs (Honest, Redesigned, Active)
    // =========================================================================
    'enterprise-apps': {
        number: '01B',
        isCore: false,
        slug: 'enterprise-apps',
        title: 'Enterprise Web & SaaS Applications',
        shortTitle: 'Enterprise Apps',
        seoTitle: 'Enterprise Web & SaaS Applications | Codiora Tech',
        metaDescription:
            'Multi tenant SaaS platforms, operational dashboards, and custom enterprise web applications engineered with Next.js, TypeScript, and PostgreSQL.',
        tagline: 'Structured multi tenant software platforms built for organizational clarity.',
        summary:
            'Custom web applications, multi tenant SaaS platforms, and internal analytics portals designed for maintainability and clear access control.',
        description:
            'Part of our Custom Software Development practice, we architect full stack enterprise web applications and SaaS platforms with clean tenant boundaries, role based access control, and structured relational data models.',
        visualTheme: 'forest',
        iconKey: 'code',
        capabilities: [
            'Multi Tenant SaaS Architecture',
            'Role Based Access Control (RBAC)',
            'Operational & Analytics Dashboards',
            'Subscription Billing Integrations',
        ],
        features: [
            'Multi Tenant Data Isolation Patterns',
            'Custom Business Portals & Dashboards',
            'Secure Authentication & Permissions',
            'CI/CD & Cloud Ready Deployment',
        ],
        benefits: [
            'Maintainable Modular Codebase',
            'Clean API & Database Contracts',
            'Security Minded Access Boundaries',
            'Full Source Code Ownership',
        ],
        technologies: ['Next.js', 'React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Redis', 'Docker'],
        relatedProjects: [
            { title: 'Keyly Real Estate', slug: 'keyly-real-estate', desc: 'Multi attribute property search portal and listing architecture.' },
            { title: 'NeonMarket', slug: 'neonmarket', desc: 'Real time digital marketplace web interface and order book architecture.' },
            { title: 'GoExplore Resorts', slug: 'goexplore-resorts', desc: 'Hospitality room booking portal with inventory filtering and Q&A.' },
        ],
        subServices: [
            {
                id: 'custom-dashboards',
                name: 'Operational & Analytics Dashboards',
                desc: 'Interactive web portals that turn operational datasets into clear decisions.',
                details: {
                    whatWeDo:
                        'We design and engineer fast, accessible dashboards using React, Next.js, and relational backends so operational teams can filter, inspect, and act on live business data.',
                    technologies: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'PostgreSQL', 'Docker'],
                    process: [
                        { title: 'Data & UX Mapping', desc: 'Defining key workflows, metrics, and user permissions.' },
                        { title: 'Schema & API Layer', desc: 'Structuring efficient queries and caching.' },
                        { title: 'Interface Build', desc: 'Developing responsive tables, filters, and views.' },
                        { title: 'Optimization', desc: 'Testing query performance and accessibility.' },
                    ],
                },
            },
            {
                id: 'saas-platforms',
                name: 'Multi Tenant SaaS Platforms',
                desc: 'Foundational SaaS systems with organization workspaces, permissions, and billing.',
                details: {
                    whatWeDo:
                        'We build SaaS applications with clean tenant scoping, role based access control, billing webhook handling, and automated CI/CD workflows.',
                    technologies: ['Next.js', 'Node.js', 'TypeScript', 'PostgreSQL', 'Redis', 'Docker', 'AWS'],
                    process: [
                        { title: 'Architecture Design', desc: 'Establishing tenant isolation and auth boundaries.' },
                        { title: 'Core Workflows', desc: 'Implementing workspaces, invitations, and billing.' },
                        { title: 'Security Review', desc: 'Validating authorization checks and rate limiting.' },
                        { title: 'Deployment', desc: 'Setting up containerized staging and production environments.' },
                    ],
                },
            },
        ],
    },

    'web-architecture': {
        number: '01C',
        isCore: false,
        slug: 'web-architecture',
        title: 'Web Architecture & Frontend Engineering',
        shortTitle: 'Web Architecture',
        seoTitle: 'Modern Web Architecture & Engineering | Codiora Tech',
        metaDescription:
            'Modern web applications and API architectures built with Next.js, React, TypeScript, and clean backend services by Codiora Tech.',
        tagline: 'Fast, accessible, SEO sound web foundations engineered for longevity.',
        summary:
            'Modern Next.js and React web systems, progressive web capabilities, and well documented REST/GraphQL APIs.',
        description:
            'Part of our Custom Software Development practice, we engineer fast, accessible web architectures using React, Next.js, and TypeScript, balancing clean UX, strong Core Web Vitals, and maintainable backend integrations.',
        visualTheme: 'surface',
        iconKey: 'code',
        capabilities: [
            'Next.js & React Engineering',
            'Accessible Component Systems',
            'REST & GraphQL API Design',
            'Technical SEO & Performance',
        ],
        features: [
            'Modern Component & Design System Architecture',
            'API First Backend Integration',
            'Performance & Core Web Vitals Focus',
            'Clean Semantic HTML & SEO Metadata',
        ],
        benefits: [
            'Fast Page Rendering',
            'Maintainable Frontend Architecture',
            'Accessible User Interfaces',
            'Clean Search Engine Indexing',
        ],
        technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'PostgreSQL', 'Redis'],
        relatedProjects: [
            { title: 'Naturae Skincare', slug: 'naturae-skincare', desc: 'Editorial D2C skincare storefront with clean Next.js design tokens.' },
            { title: 'Globe Trekker', slug: 'globe-trekker', desc: 'Responsive adventure travel discovery platform with editorial typography.' },
            { title: 'Orbital Agency', slug: 'orbital-agency', desc: 'Interactive WebGL & React Three Fiber frontend architecture showcase.' },
        ],
        subServices: [
            {
                id: 'custom-web-applications',
                name: 'Custom Web Applications',
                desc: 'Tailored web platforms engineered around specific business workflows.',
                details: {
                    whatWeDo:
                        'We design and develop bespoke web applications using React, Next.js, Node.js, and PostgreSQL/MongoDB with clean separation between UI, API, and persistence layers.',
                    technologies: ['React', 'Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'MongoDB', 'Tailwind CSS'],
                    process: [
                        { title: 'Discovery', desc: 'Analyzing requirements, users, and integration touchpoints.' },
                        { title: 'Architecture', desc: 'Defining routing, data fetching, and API schemas.' },
                        { title: 'Development', desc: 'Building modular, tested frontend and backend layers.' },
                        { title: 'Deployment', desc: 'Automated production release and documentation.' },
                    ],
                },
            },
            {
                id: 'saas-platforms-legacy',
                name: 'SaaS Web Portals',
                desc: 'Scalable web portals for subscription software and content platforms.',
                details: {
                    whatWeDo:
                        'We build multi user web portals with structured role access, content management workflows, and dependable relational backends.',
                    technologies: ['Next.js', 'Node.js', 'PostgreSQL', 'Redis', 'Docker'],
                    process: [
                        { title: 'Scoping', desc: 'Defining core portal workflows and permissions.' },
                        { title: 'Data Design', desc: 'Modeling clean schemas and access policies.' },
                        { title: 'Build', desc: 'Implementing responsive UI and API routes.' },
                        { title: 'Launch', desc: 'QA verification and cloud rollout.' },
                    ],
                },
            },
            {
                id: 'pwa-development',
                name: 'Progressive Web Apps (PWA)',
                desc: 'Responsive, resilient web experiences with manifest configuration and smart caching.',
                details: {
                    whatWeDo:
                        'We enhance web applications with web manifests, responsive mobile layouts, and reliable caching strategies so users get fast, consistent experiences across devices.',
                    technologies: ['Next.js', 'React', 'Web Manifest', 'Service Workers', 'Tailwind CSS'],
                    process: [
                        { title: 'Audit', desc: 'Reviewing mobile UX, performance, and offline requirements.' },
                        { title: 'Caching Strategy', desc: 'Implementing safe asset and route caching.' },
                        { title: 'Mobile Polish', desc: 'Refining touch ergonomics and app like navigation.' },
                        { title: 'Verification', desc: 'Testing across mobile viewports and network conditions.' },
                    ],
                },
            },
            {
                id: 'api-development',
                name: 'API Development & Integration',
                desc: 'Clean, validated REST and GraphQL APIs connecting your digital systems.',
                details: {
                    whatWeDo:
                        'We architect secure, documented APIs and connect third party services such as payment gateways, CRMs, email providers, and analytics tools.',
                    technologies: ['Node.js', 'NestJS', 'Express.js', 'Python', 'FastAPI', 'PostgreSQL', 'OpenAPI'],
                    process: [
                        { title: 'Contract Design', desc: 'Defining request/response schemas and error handling.' },
                        { title: 'Security Setup', desc: 'Implementing authentication, validation, and rate limits.' },
                        { title: 'Implementation', desc: 'Writing clean controllers, services, and tests.' },
                        { title: 'Documentation', desc: 'Delivering clear API specs for internal or partner teams.' },
                    ],
                },
            },
        ],
    },

    'web-scraping': {
        number: '03B',
        isCore: false,
        slug: 'web-scraping',
        title: 'Enterprise Data Automation & Integration',
        shortTitle: 'Data Automation',
        seoTitle: 'Enterprise Data Automation & Pipelines | Codiora Tech',
        metaDescription:
            'Structured data ingestion pipelines, API aggregation, deduplication, and automated business data workflows engineered by Codiora Tech.',
        tagline: 'Clean, compliant automated data pipelines built for reliable business intelligence.',
        summary:
            'Structured data ingestion, API aggregation, cleaning, deduplication, and scheduled delivery into your databases and operational tools.',
        description:
            'Part of our Business Automation practice, we engineer dependable data collection and synchronization pipelines using official APIs, authorized feeds, and structured ETL workflows that transform scattered public or internal sources into clean, deduplicated datasets ready for analysis.',
        visualTheme: 'sage',
        iconKey: 'workflow',
        capabilities: [
            'Authorized API & Feed Aggregation',
            'Automated ETL & Data Cleaning',
            'Deduplication & Schema Validation',
            'Scheduled Sync & Monitoring',
        ],
        features: [
            'Structured ETL & Normalization Pipelines',
            'Automated Deduplication & Schema Checks',
            'Scheduled Background Worker Queues',
            'Direct PostgreSQL, MongoDB & CRM Sync',
        ],
        benefits: [
            'Consistent Structured Data',
            'Reduced Manual Data Entry',
            'Repeatable Scheduled Runs',
            'Observable Pipeline Health',
        ],
        technologies: ['Python', 'FastAPI', 'Node.js', 'PostgreSQL', 'MongoDB', 'Redis', 'Docker'],
        relatedProjects: [
            { title: 'SmartSync', slug: 'smartsync', desc: 'Real time event ingestion, schema normalization, and telemetry pipeline.' },
            { title: 'Keyly Real Estate', slug: 'keyly-real-estate', desc: 'Structured property catalog indexing and multi criteria listing sync.' },
            { title: 'Explorer Nature', slug: 'explorer-nature', desc: 'Structured destination catalog and automated itinerary data architecture.' },
        ],
        subServices: [
            {
                id: 'lead-generation',
                name: 'CRM & Directory Data Pipelines',
                desc: 'Structured ingestion, enrichment, and deduplication workflows for business records.',
                details: {
                    whatWeDo:
                        'We build compliant API driven data ingestion and enrichment workflows that normalize records, remove duplicates, validate formatting, and sync clean entries directly into your database or CRM.',
                    technologies: ['Python', 'Node.js', 'PostgreSQL', 'MongoDB', 'REST APIs'],
                    process: [
                        { title: 'Source Scoping', desc: 'Identifying authorized data sources and target fields.' },
                        { title: 'Pipeline Build', desc: 'Developing resilient connectors and validation rules.' },
                        { title: 'Cleaning & Deduplication', desc: 'Normalizing records and handling conflicts safely.' },
                        { title: 'Destination Sync', desc: 'Scheduling reliable updates into your CRM or database.' },
                    ],
                },
            },
            {
                id: 'market-intelligence',
                name: 'Catalog & Market Data Sync',
                desc: 'Scheduled data synchronization pipelines for catalog monitoring and reporting.',
                details: {
                    whatWeDo:
                        'We engineer scheduled ETL workers that aggregate authorized catalog feeds and public API datasets, track structured changes over time, and surface alerts for operational teams.',
                    technologies: ['Python', 'FastAPI', 'Redis', 'PostgreSQL', 'Docker'],
                    process: [
                        { title: 'Schema Design', desc: 'Modeling historical snapshots and change diffs.' },
                        { title: 'Worker Engineering', desc: 'Implementing idempotent scheduled ingestion jobs.' },
                        { title: 'Alert Rules', desc: 'Configuring notifications for meaningful data changes.' },
                        { title: 'Monitoring', desc: 'Tracking run health, retries, and data quality.' },
                    ],
                },
            },
        ],
    },

    'devops-cloud': {
        number: '04B',
        isCore: false,
        slug: 'devops-cloud',
        title: 'DevOps & Cloud Operations',
        shortTitle: 'DevOps & Cloud',
        seoTitle: 'DevOps & Cloud Operations | Codiora Tech',
        metaDescription:
            'CI/CD pipelines, Docker containerization, cloud deployment, monitoring, and infrastructure engineering by Codiora Tech.',
        tagline: 'Automated delivery pipelines and dependable cloud operations.',
        summary:
            'Part of our Data & Cloud Infrastructure practice, bridging software development and production operations with Docker, CI/CD, and cloud infrastructure.',
        description:
            'We help teams establish repeatable deployments, containerized environments, and clear monitoring across AWS, Vercel, and Linux cloud infrastructure.',
        visualTheme: 'slate',
        iconKey: 'cloud',
        capabilities: [
            'CI/CD Pipeline Automation',
            'Docker Containerization',
            'Cloud Architecture & Migration',
            'Logging & Performance Monitoring',
        ],
        features: [
            'Automated Build & Test Pipelines',
            'Containerized Application Packaging',
            'Backup & Recovery Planning',
            'Security & Environment Hygiene',
        ],
        benefits: [
            'Predictable Release Cadence',
            'Faster Issue Diagnosis',
            'Reduced Manual Ops Toil',
            'Stronger Production Security',
        ],
        technologies: ['Docker', 'AWS', 'Vercel', 'GitHub Actions', 'PostgreSQL', 'Redis', 'Linux'],
        relatedProjects: [
            { title: 'SmartSync', slug: 'smartsync', desc: 'Containerized MQTT telemetry ingestion and monitoring architecture.' },
            { title: 'NeonMarket', slug: 'neonmarket', desc: 'Real time marketplace backend and Redis event architecture.' },
            { title: 'InstaVision AI', slug: 'instavision-ai', desc: 'Queued Python FastAPI workers with Redis caching and rate limits.' },
        ],
        subServices: [
            {
                id: 'cloud-migration',
                name: 'Cloud Migration & Modernization',
                desc: 'Carefully staged transitions from legacy hosting to modern cloud infrastructure.',
                details: {
                    whatWeDo:
                        'We plan and execute incremental migrations of web apps and databases onto modern cloud infrastructure with clear rollback checkpoints and data verification.',
                    technologies: ['AWS', 'Docker', 'PostgreSQL', 'Vercel', 'Linux'],
                    process: [
                        { title: 'Assessment', desc: 'Auditing current services, dependencies, and data volume.' },
                        { title: 'Migration Plan', desc: 'Defining staging validation and cutover steps.' },
                        { title: 'Execution', desc: 'Migrating data, configuring DNS/TLS, and verifying traffic.' },
                        { title: 'Post Cutover Checks', desc: 'Monitoring logs, latency, and database health.' },
                    ],
                },
            },
            {
                id: 'ci-cd-pipelines',
                name: 'CI/CD Pipeline Setup',
                desc: 'Automated linting, testing, and deployment pipelines for engineering teams.',
                details: {
                    whatWeDo:
                        'We configure GitHub Actions and container workflows so every pull request is checked automatically and releases follow repeatable steps.',
                    technologies: ['GitHub Actions', 'Docker', 'AWS', 'Vercel'],
                    process: [
                        { title: 'Workflow Design', desc: 'Aligning branching strategy with staging and release gates.' },
                        { title: 'Build & Test Automation', desc: 'Running lint, build, and automated checks on every PR.' },
                        { title: 'Environment Secrets', desc: 'Configuring least privilege deployment credentials.' },
                        { title: 'Release Monitoring', desc: 'Adding clear build logs and rollback documentation.' },
                    ],
                },
            },
        ],
    },

    'mobile-innovation': {
        number: '05',
        isCore: false,
        slug: 'mobile-innovation',
        title: 'Mobile Application Engineering',
        shortTitle: 'Mobile Engineering',
        seoTitle: 'Mobile Application Engineering | Codiora Tech',
        metaDescription:
            'Cross platform mobile experiences and companion apps engineered alongside modern web and API backends by Codiora Tech.',
        tagline: 'Responsive mobile experiences backed by clean, shared APIs.',
        summary:
            'Cross platform mobile interfaces and companion applications connected cleanly to your core backend and web platform.',
        description:
            'When your product extends beyond the browser, we help design and build responsive mobile web apps and cross platform mobile applications connected to a unified backend API.',
        visualTheme: 'surface',
        iconKey: 'code',
        capabilities: [
            'Cross Platform Mobile Architecture',
            'Shared API & Backend Integration',
            'Responsive Mobile First Web Apps',
            'Authentication & Push Workflows',
        ],
        features: [
            'Unified Backend & API Design',
            'Cross Platform Code Sharing',
            'Clean Mobile UX & Navigation',
            'Testing Across Device Viewports',
        ],
        benefits: [
            'Consistent Multi Device Experience',
            'Shared Business Logic',
            'Maintainable Release Workflow',
            'Clean API Integration',
        ],
        technologies: ['React', 'Next.js', 'TypeScript', 'Node.js', 'REST APIs', 'PostgreSQL'],
        relatedProjects: [
            { title: 'CareMade Telehealth App', slug: 'caremade-telehealth', desc: 'Doctor discovery, symptom tagging, and real time slot booking mobile app.' },
            { title: 'Travel Discovery Mobile App', slug: 'travel-discovery-app', desc: 'Destination discovery, logistics details, and mobile booking experience.' },
            { title: 'Freud AI Companion', slug: 'freud-ai-wellness', desc: 'Conversational AI mental wellness mobile app with voice notes.' },
        ],
        subServices: [
            {
                id: 'ios-development',
                name: 'iOS Companion Experiences',
                desc: 'Cross platform mobile interfaces tailored cleanly for iOS usability patterns.',
                details: {
                    whatWeDo:
                        'We engineer cross platform mobile interfaces and backend APIs designed with clean typography, responsive ergonomics, and smooth integration with web portals.',
                    technologies: ['React', 'TypeScript', 'Node.js', 'REST APIs'],
                    process: [
                        { title: 'Flow Design', desc: 'Mapping core mobile tasks and navigation hierarchy.' },
                        { title: 'API Alignment', desc: 'Structuring lean mobile friendly endpoints.' },
                        { title: 'Implementation', desc: 'Building clean screens and offline aware states.' },
                        { title: 'QA Testing', desc: 'Verifying layouts, auth, and edge cases.' },
                    ],
                },
            },
            {
                id: 'android-development',
                name: 'Android Companion Experiences',
                desc: 'Dependable cross platform applications tested across varied Android screen sizes.',
                details: {
                    whatWeDo:
                        'We build responsive cross platform applications and lightweight APIs optimized for diverse Android devices and varying network conditions.',
                    technologies: ['React', 'TypeScript', 'Node.js', 'REST APIs'],
                    process: [
                        { title: 'Device Scoping', desc: 'Planning responsive layouts and data efficiency.' },
                        { title: 'UI Build', desc: 'Implementing accessible touch interfaces.' },
                        { title: 'Optimization', desc: 'Reducing payload sizes and redundant requests.' },
                        { title: 'Release Prep', desc: 'Testing builds and preparing store assets.' },
                    ],
                },
            },
            {
                id: 'cross-platform',
                name: 'Cross Platform App Architecture',
                desc: 'Shared frontend patterns and unified APIs across web and mobile touchpoints.',
                details: {
                    whatWeDo:
                        'We help product teams reduce duplication by sharing API contracts, domain models, and design tokens across web and cross platform mobile clients.',
                    technologies: ['React', 'TypeScript', 'Node.js', 'PostgreSQL'],
                    process: [
                        { title: 'Shared Architecture', desc: 'Defining reusable types, APIs, and design tokens.' },
                        { title: 'Client Build', desc: 'Developing responsive interfaces for each platform.' },
                        { title: 'Integration Testing', desc: 'Verifying auth, sync, and error handling.' },
                        { title: 'Handover', desc: 'Documenting build and deployment pipelines.' },
                    ],
                },
            },
        ],
    },

    'immersive-ui-ux': {
        number: '06',
        isCore: false,
        slug: 'immersive-ui-ux',
        title: 'Product Design & UI/UX Systems',
        shortTitle: 'UI/UX Systems',
        seoTitle: 'Product Design & UI/UX Systems | Codiora Tech',
        metaDescription:
            'Minimalist interface design, reusable design systems, accessible workflows, and responsive product UI built by Codiora Tech.',
        tagline: 'Clarity first product interfaces and reusable design systems.',
        summary:
            'User flows, wireframes, design systems, accessible UI architecture, and refined interactive web experiences.',
        description:
            'Thoughtful design reduces friction and builds user confidence. We design clean, accessible interfaces and reusable component systems that translate directly into maintainable frontend code.',
        visualTheme: 'surface',
        iconKey: 'design',
        capabilities: [
            'Information Architecture & User Flows',
            'Wireframing & Interface Design',
            'Reusable Component Design Systems',
            'WCAG Accessibility Alignment',
        ],
        features: [
            'Clear Visual Hierarchy & Typography',
            'Responsive Mobile & Desktop Layouts',
            'Tokenized Component Systems',
            'Accessible Keyboard & Contrast Standards',
        ],
        benefits: [
            'Faster Engineering Implementation',
            'Consistent Product Experience',
            'Accessible Across Devices',
            'Reduced Interface Complexity',
        ],
        technologies: ['Tailwind CSS', 'React', 'Next.js', 'Framer Motion', 'Accessibility (WCAG)'],
        relatedProjects: [
            { title: 'FOTS Furniture', slug: 'fots-furniture', desc: 'Minimalist luxury furniture storefront with editorial layout hierarchy.' },
            { title: 'Naturae Skincare', slug: 'naturae-skincare', desc: 'Clean beauty storefront and routine journal with cohesive design tokens.' },
            { title: 'Orbital Agency', slug: 'orbital-agency', desc: 'Interactive 3D web composition and modern motion showcase.' },
        ],
        subServices: [
            {
                id: 'user-research',
                name: 'UX Audits & User Flow Mapping',
                desc: 'Identifying friction points across existing workflows and mapping clearer journeys.',
                details: {
                    whatWeDo:
                        'We review existing product flows, navigation structures, and form ergonomics to simplify complex tasks and clarify user actions.',
                    technologies: ['User Flow Mapping', 'Information Architecture', 'Accessibility Auditing'],
                    process: [
                        { title: 'Heuristic Review', desc: 'Auditing existing screens for clarity and friction.' },
                        { title: 'Journey Mapping', desc: 'Simplifying steps from entry to goal completion.' },
                        { title: 'Recommendations', desc: 'Prioritizing structural and visual improvements.' },
                        { title: 'Validation', desc: 'Reviewing updated flows with stakeholders.' },
                    ],
                },
            },
            {
                id: 'wireframing',
                name: 'Wireframing & Design Systems',
                desc: 'Reusable layout grids, tokens, and component specs ready for engineering.',
                details: {
                    whatWeDo:
                        'We build structured wireframes and component libraries with consistent spacing, typography, states, and accessibility behavior.',
                    technologies: ['Design Tokens', 'Tailwind CSS', 'React', 'Framer Motion'],
                    process: [
                        { title: 'Structure', desc: 'Defining layout grids and information hierarchy.' },
                        { title: 'Component Specs', desc: 'Designing buttons, forms, cards, and navigation states.' },
                        { title: 'Prototype Review', desc: 'Refining interactions across desktop and mobile.' },
                        { title: 'Code Alignment', desc: 'Translating tokens directly into reusable React components.' },
                    ],
                },
            },
        ],
    },

    'growth-marketing': {
        number: '07',
        isCore: false,
        slug: 'growth-marketing',
        title: 'Technical SEO & Web Performance',
        shortTitle: 'Technical SEO',
        seoTitle: 'Technical SEO & Web Performance | Codiora Tech',
        metaDescription:
            'Technical SEO architecture, structured data, Core Web Vitals optimization, and clean search visibility engineering by Codiora Tech.',
        tagline: 'Search visibility engineered directly into your site architecture.',
        summary:
            'Clean semantic markup, canonical hygiene, XML sitemaps, structured data, and Core Web Vitals performance optimization.',
        description:
            'Technical search performance starts in the codebase. We implement clean URL structures, metadata hygiene, valid structured data, fast asset loading, and clear internal linking so search engines and visitors can navigate your site effortlessly.',
        visualTheme: 'sage',
        iconKey: 'workflow',
        capabilities: [
            'Technical SEO Architecture',
            'Structured Data (JSON-LD)',
            'Core Web Vitals Optimization',
            'Sitemap & Canonical Hygiene',
        ],
        features: [
            'Clean Metadata & Open Graph Setup',
            'Valid Schema.org Structured Data',
            'Image & Font Loading Optimization',
            'Automated Sitemap Validation',
        ],
        benefits: [
            'Clean Search Engine Crawlability',
            'Faster Page Load Experience',
            'Zero Duplicate Canonical Conflicts',
            'Maintainable SEO Foundations',
        ],
        technologies: ['Next.js', 'Schema.org JSON-LD', 'Lighthouse', 'Playwright', 'Semantic HTML'],
        relatedProjects: [
            { title: 'Naturae Skincare', slug: 'naturae-skincare', desc: 'Editorial product pages and journal architecture tuned for organic search.' },
            { title: 'Explorer Nature', slug: 'explorer-nature', desc: 'Structured destination pages engineered for clean organic discovery.' },
            { title: 'Globe Trekker', slug: 'globe-trekker', desc: 'Fast static first adventure travel platform with clean Core Web Vitals.' },
        ],
        subServices: [
            {
                id: 'technical-seo',
                name: 'Technical SEO Architecture',
                desc: 'Fixing crawlability, canonicals, sitemaps, headings, and structured metadata.',
                details: {
                    whatWeDo:
                        'We audit and engineer clean routing, robots rules, XML sitemaps, canonical URLs, semantic headings, and accurate JSON-LD structured data.',
                    technologies: ['Next.js', 'Schema.org', 'XML Sitemaps', 'Semantic HTML'],
                    process: [
                        { title: 'Crawl Audit', desc: 'Checking broken links, redirects, and duplicate metadata.' },
                        { title: 'Metadata Architecture', desc: 'Standardizing titles, descriptions, and canonicals.' },
                        { title: 'Structured Data', desc: 'Implementing verified Organization, Service, and Article schemas.' },
                        { title: 'Validation', desc: 'Automating sitemap and route integrity checks.' },
                    ],
                },
            },
            {
                id: 'cro',
                name: 'Performance & Conversion Ergonomics',
                desc: 'Reducing layout shift, improving page speed, and clarifying call to action flows.',
                details: {
                    whatWeDo:
                        'We remove render blocking assets, optimize images and fonts, and refine form usability and page hierarchy so visitors can take action smoothly.',
                    technologies: ['Next.js Image', 'Core Web Vitals', 'Accessibility', 'Playwright'],
                    process: [
                        { title: 'Performance Profiling', desc: 'Measuring asset weight, LCP, and layout stability.' },
                        { title: 'UX Friction Review', desc: 'Simplifying navigation and inquiry form steps.' },
                        { title: 'Implementation', desc: 'Applying asset optimization and clean UI refinements.' },
                        { title: 'Verification', desc: 'Testing across desktop and mobile viewports.' },
                    ],
                },
            },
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
