/**
 * Unified Services Data — Codiora Tech
 * Four core flagship pillars + preserved specialized tracks so all existing routes remain valid.
 */

export const CORE_SERVICE_SLUGS = [
    'software-development',
    'ai-engineering',
    'ai-automation',
    'cloud-engineering',
];

export const servicesData = {
    'software-development': {
        number: '01',
        isCore: true,
        slug: 'software-development',
        title: 'Software Development',
        shortTitle: 'Software Development',
        seoTitle: 'Custom Software Development | Codiora Tech',
        metaDescription:
            'Custom software development, full-stack web applications, SaaS platforms, API engineering, and enterprise backend systems built by Codiora Tech.',
        tagline: 'Reliable, maintainable software engineered around your business domain.',
        summary:
            'Custom software solutions, full-stack web applications, SaaS platforms, enterprise applications, backend systems, and API development.',
        description:
            'Off-the-shelf software often forces growing teams to bend their operations around rigid limitations. We architect and build custom software platforms, web applications, and API backends tailored to how your business actually operates, designed from day one for clarity, maintainability, and long-term evolution.',
        visualTheme: 'forest',
        iconKey: 'code',
        capabilities: [
            'Custom Software Development',
            'Full-Stack Web Applications',
            'SaaS Platform Engineering',
            'Enterprise Software Systems',
            'REST & GraphQL API Development',
            'Backend & Database Architecture',
            'Software Modernization',
            'Third-Party System Integration',
            'Ongoing Maintenance & Optimization',
        ],
        features: [
            'Custom Software & Internal Operational Tools',
            'Full-Stack Web & Multi-Tenant SaaS Platforms',
            'Clean API Design & Third-Party Integrations',
            'Relational & Document Database Architecture',
            'Legacy Codebase Audits & Modernization',
            'Automated Testing & Performance Optimization',
        ],
        businessProblems: [
            {
                problem: 'Fragmented tools and manual spreadsheet workflows',
                resolution:
                    'Consolidate disconnected tools into a unified web application with role-based permissions, clean data models, and auditability.',
            },
            {
                problem: 'Legacy platforms slowing down product releases',
                resolution:
                    'Incrementally modernize brittle codebases, decouple tightly bound modules, and establish automated CI testing without risky rewrites.',
            },
            {
                problem: 'Scaling early prototypes into production SaaS',
                resolution:
                    'Introduce clean tenant isolation, structured API contracts, reliable billing hooks, and maintainable frontend architecture.',
            },
        ],
        useCases: [
            {
                title: 'B2B SaaS Platforms',
                description:
                    'Multi-tenant web platforms with organization workspaces, role-based access control, billing integrations, and analytics dashboards.',
            },
            {
                title: 'Internal Operations Portals',
                description:
                    'Custom ERP-adjacent portals, inventory trackers, approval workflows, and reporting dashboards tailored to operational teams.',
            },
            {
                title: 'API & Integration Backends',
                description:
                    'Versioned backend services connecting payment providers, CRMs, authentication systems, and external partner ecosystems.',
            },
            {
                title: 'Application Modernization',
                description:
                    'Structured refactoring, frontend migration to React/Next.js, database indexing, and dependency upgrades for existing products.',
            },
        ],
        approach: [
            {
                step: '01',
                title: 'Domain & Requirement Mapping',
                desc: 'We break down user roles, core workflows, data relationships, and constraints before choosing libraries or patterns.',
            },
            {
                step: '02',
                title: 'System & Schema Architecture',
                desc: 'We define clear API contracts, database schemas, authentication boundaries, and modular component hierarchies.',
            },
            {
                step: '03',
                title: 'Iterative Delivery Sprints',
                desc: 'Features are built in reviewable increments with version control, code reviews, and staging previews you can test early.',
            },
            {
                step: '04',
                title: 'Hardening & Long-Term Handover',
                desc: 'We verify performance, accessibility, and security, delivering clean repositories and clear technical documentation.',
            },
        ],
        technologies: [
            'Next.js',
            'React',
            'TypeScript',
            'Tailwind CSS',
            'Node.js',
            'NestJS',
            'Express.js',
            'Python',
            'FastAPI',
            'PostgreSQL',
            'MongoDB',
            'MySQL',
            'Redis',
        ],
        benefits: [
            'Clean, Maintainable Codebase',
            'Full Source Code & IP Ownership',
            'Modular API-First Architecture',
            'Built for Long-Term Product Evolution',
        ],
        relatedProjects: [
            {
                title: 'Naturae Skincare',
                slug: 'naturae-skincare',
                desc: 'Direct-to-consumer skincare storefront with editorial routines and responsive catalog.',
            },
            {
                title: 'Keyly Real Estate',
                slug: 'keyly-real-estate',
                desc: 'Property discovery portal with multi-criteria search and signature listing cards.',
            },
            {
                title: 'GoExplore Resorts',
                slug: 'goexplore-resorts',
                desc: 'Hospitality booking platform with room availability filters and property Q&A.',
            },
        ],
        subServices: [
            {
                id: 'custom-web-applications',
                name: 'Custom Web Applications',
                desc: 'Tailored full-stack web platforms built around your exact domain logic and user workflows.',
                details: {
                    whatWeDo:
                        'We design and build custom web applications using React, Next.js, Node.js, and Python. From customer-facing products to internal business portals, we focus on clean architecture, responsive UI, and predictable maintainability.',
                    technologies: ['React', 'Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'Tailwind CSS', 'Redis'],
                    process: [
                        { title: 'Discovery', desc: 'Clarifying business goals, user flows, and technical boundaries.' },
                        { title: 'Architecture', desc: 'Designing database schemas, API contracts, and UI structure.' },
                        { title: 'Implementation', desc: 'Iterative development with regular staging builds and reviews.' },
                        { title: 'Release & Support', desc: 'Production deployment, monitoring setup, and documentation.' },
                    ],
                },
            },
            {
                id: 'saas-development',
                name: 'SaaS Product Development',
                desc: 'Multi-tenant software architectures with authentication, role permissions, and billing workflows.',
                details: {
                    whatWeDo:
                        'We help founders and product teams architect and build SaaS applications with clear tenant boundaries, role-based access control, subscription billing integration, and modular APIs designed to grow cleanly.',
                    technologies: ['Next.js', 'TypeScript', 'NestJS', 'PostgreSQL', 'Redis', 'Docker', 'AWS'],
                    process: [
                        { title: 'Product Scoping', desc: 'Prioritizing the core release scope and technical risks.' },
                        { title: 'Multi-Tenant Design', desc: 'Establishing secure data separation and access policies.' },
                        { title: 'Core Platform Build', desc: 'Shipping dashboards, billing webhooks, and admin tooling.' },
                        { title: 'QA & Launch', desc: 'End-to-end testing, security checks, and cloud rollout.' },
                    ],
                },
            },
            {
                id: 'api-backend-engineering',
                name: 'API & Backend Engineering',
                desc: 'Structured REST and GraphQL services, database modeling, and third-party system integrations.',
                details: {
                    whatWeDo:
                        'We engineer dependable backend services and integration layers in Node.js, NestJS, Express.js, and Python FastAPI, complete with validation, authentication, rate limiting, and clear API documentation.',
                    technologies: ['Node.js', 'NestJS', 'Express.js', 'Python', 'FastAPI', 'PostgreSQL', 'MongoDB'],
                    process: [
                        { title: 'Interface Design', desc: 'Specifying endpoints, schemas, and error semantics.' },
                        { title: 'Data Modeling', desc: 'Designing indexed schemas and transactional workflows.' },
                        { title: 'Security & Testing', desc: 'Implementing auth, validation, rate limiting, and tests.' },
                        { title: 'Deployment', desc: 'Containerized rollout with logging and health checks.' },
                    ],
                },
            },
        ],
    },

    'ai-engineering': {
        number: '02',
        isCore: true,
        slug: 'ai-engineering',
        title: 'AI Engineering',
        shortTitle: 'AI Engineering',
        seoTitle: 'AI Engineering & LLM Applications | Codiora Tech',
        metaDescription:
            'AI-powered applications, LLM integration, Retrieval-Augmented Generation (RAG), intelligent search, and practical ML systems built by Codiora Tech.',
        tagline: 'Practical AI systems engineered with grounding, evaluation, and real software discipline.',
        summary:
            'AI-powered applications, LLM integration, Retrieval-Augmented Generation (RAG), intelligent assistants, and machine learning integration.',
        description:
            'Integrating AI into production software requires far more than wrapping a prompt around an API. We engineer complete AI application architectures combining retrieval pipelines, structured outputs, evaluation workflows, latency control, and fallback guardrails so intelligent features remain dependable for real users.',
        visualTheme: 'surface',
        iconKey: 'cpu',
        capabilities: [
            'AI-Powered Web & SaaS Applications',
            'LLM API Integration & Orchestration',
            'Retrieval-Augmented Generation (RAG)',
            'AI Application Architecture',
            'Domain-Specific AI Assistants',
            'Semantic & Hybrid Intelligent Search',
            'Machine Learning Model Integration',
            'Data-Driven Intelligent Systems',
            'Model Evaluation & Deployment Pipelines',
        ],
        features: [
            'LLM Integration (OpenAI, Gemini, Anthropic & Open Weights)',
            'Hybrid Retrieval-Augmented Generation (RAG) Pipelines',
            'Structured Output Validation & Prompt Guardrails',
            'Semantic Search & Document Indexing Architectures',
            'Custom ML Model Serving via Python & FastAPI',
            'Cost, Latency, and Output Quality Monitoring',
        ],
        modelStrategyComparison: {
            heading: 'Integrating Existing Models vs. Building Custom ML Systems',
            intro:
                'Not every AI product requires training a model from scratch. Choosing the right technical path saves months of engineering time and unnecessary infrastructure cost.',
            options: [
                {
                    label: 'Foundation Model Integration & RAG',
                    whenToUse:
                        'Ideal for conversational assistants, document Q&A, summarization, extraction, classification, and reasoning over proprietary knowledge bases.',
                    approach:
                        'Combines hosted or open-weight LLMs with retrieval pipelines, strict system prompts, schema-validated tool calls, and evaluation datasets to deliver rapid iteration without GPU training overhead.',
                },
                {
                    label: 'Custom Machine Learning & Fine-Tuning',
                    whenToUse:
                        'Appropriate when you have structured domain datasets requiring specialized forecasting, anomaly detection, computer vision, or strict domain-specific scoring models.',
                    approach:
                        'Involves dataset preparation, feature engineering, model selection or fine-tuning, offline validation, and containerized Python inference APIs integrated cleanly into your application backend.',
                },
            ],
        },
        useCases: [
            {
                title: 'Knowledge-Grounded AI Assistants',
                description:
                    'Domain assistants that answer questions strictly from verified internal documentation, policies, or product manuals with source citations.',
            },
            {
                title: 'Intelligent Semantic Search',
                description:
                    'Hybrid keyword and vector search systems that help teams and customers locate relevant records, clauses, or products quickly.',
            },
            {
                title: 'AI Features Inside SaaS Products',
                description:
                    'Contextual drafting, structured data extraction, smart categorization, and triage features embedded natively inside existing software workflows.',
            },
            {
                title: 'Predictive & Analytical ML Services',
                description:
                    'Python-based machine learning microservices exposing scoring, recommendation, or classification endpoints to web and backend systems.',
            },
        ],
        approach: [
            {
                step: '01',
                title: 'Feasibility & Data Assessment',
                desc: 'We determine whether deterministic code, LLM integration, RAG, or classical ML best fits the problem and inspect data readiness.',
            },
            {
                step: '02',
                title: 'Retrieval & Guardrail Architecture',
                desc: 'We structure document chunking, hybrid retrieval, input/output schemas, rate limits, and prompt-injection defenses.',
            },
            {
                step: '03',
                title: 'Evaluation & Iteration',
                desc: 'We test responses against representative edge cases to identify failure modes, latency bottlenecks, and token cost drivers.',
            },
            {
                step: '04',
                title: 'Production Integration',
                desc: 'We connect AI services into your UI and backend with clear fallbacks, observability, and human escalation paths.',
            },
        ],
        technologies: [
            'Python',
            'FastAPI',
            'Large Language Models',
            'AI API Integration',
            'RAG Architecture',
            'PostgreSQL (pgvector)',
            'Redis',
            'Node.js',
            'TypeScript',
            'Docker',
        ],
        benefits: [
            'Grounded, Evaluable AI Outputs',
            'Right-Sized Architecture Without Overengineering',
            'Built-In Guardrails & Fallback Handling',
            'Clear Cost & Latency Visibility',
        ],
        relatedProjects: [
            {
                title: 'Freud AI Companion',
                slug: 'freud-ai-wellness',
                desc: 'Conversational AI wellness assistant with multi-topic sessions and referral workflows.',
            },
            {
                title: 'InstaVision AI',
                slug: 'instavision-ai',
                desc: 'Generative AI image studio engineered for responsive desktop and mobile workflows.',
            },
            {
                title: 'MediBot AI',
                slug: 'medibot-ai',
                desc: 'RAG-grounded medical information and structured preliminary intake assistant.',
            },
        ],
        subServices: [
            {
                id: 'llm-rag-systems',
                name: 'LLM Integration & RAG Systems',
                desc: 'Retrieval-augmented architectures grounded in your verified documents and structured data.',
                details: {
                    whatWeDo:
                        'We engineer retrieval pipelines combining ingestion, chunking, metadata filtering, hybrid search, and structured LLM generation so your assistant cites real context rather than guessing.',
                    technologies: ['Python', 'FastAPI', 'PostgreSQL', 'Redis', 'Next.js', 'TypeScript'],
                    process: [
                        { title: 'Data Audit', desc: 'Inspecting source formats, access rules, and freshness needs.' },
                        { title: 'Ingestion Pipeline', desc: 'Building repeatable document parsing and indexing workflows.' },
                        { title: 'Retrieval Tuning', desc: 'Combining lexical and semantic search with structured prompts.' },
                        { title: 'Verification', desc: 'Testing edge cases, fallback paths, and access controls.' },
                    ],
                },
            },
            {
                id: 'ai-application-architecture',
                name: 'AI-Powered Application Development',
                desc: 'End-to-end interfaces and backends built around intelligent workflows.',
                details: {
                    whatWeDo:
                        'We build production web applications that integrate AI capabilities seamlessly, with streaming responses, clean conversation state, rate limits, and usage logging.',
                    technologies: ['Next.js', 'React', 'Node.js', 'Python', 'FastAPI', 'PostgreSQL'],
                    process: [
                        { title: 'UX & Workflow Design', desc: 'Designing clear interfaces for AI-assisted tasks.' },
                        { title: 'Backend Orchestration', desc: 'Implementing secure API routes, queuing, and retries.' },
                        { title: 'Safety & Limits', desc: 'Adding input validation, abuse controls, and quotas.' },
                        { title: 'Launch', desc: 'Production deployment with observability and fallback states.' },
                    ],
                },
            },
        ],
    },

    'ai-automation': {
        number: '03',
        isCore: true,
        slug: 'ai-automation',
        title: 'AI & Business Automation',
        shortTitle: 'AI Automation',
        seoTitle: 'AI Automation & Business Workflows | Codiora Tech',
        metaDescription:
            'AI workflow automation, intelligent agents, document processing, support triage, and human-in-the-loop operational pipelines by Codiora Tech.',
        tagline: 'Reduce repetitive manual work with reliable, human-in-the-loop automation systems.',
        summary:
            'AI agents, workflow automation, intelligent document processing, business process automation, and operational data automation.',
        description:
            'Teams lose hours every week copying information between inboxes, spreadsheets, CRMs, and internal portals. We build practical automation workflows and intelligent AI agents that handle repetitive coordination, extract structured data from documents, and route decisions with clear human approval steps wherever judgment matters.',
        visualTheme: 'sage',
        iconKey: 'workflow',
        capabilities: [
            'AI Workflow Automation',
            'Intelligent Task Agents',
            'Document & Invoice Processing',
            'Customer Support Triage Automation',
            'Business Data Automation',
            'Internal Operations Automation',
            'API-Based Workflow Integration',
            'Human-in-the-Loop Approval Flows',
        ],
        features: [
            'Multi-Step API & Event-Driven Workflow Pipelines',
            'Intelligent Document Parsing & Structured Extraction',
            'Support Inbox Triage & Escalation Routing',
            'Human-in-the-Loop Review Queues & Audit Logs',
            'CRM, ERP, Email & Messaging Integrations',
            'Deterministic Validation & Retry Handling',
        ],
        useCases: [
            {
                title: 'Document & Form Processing',
                description:
                    'Extract structured fields from PDFs, emails, and intake forms, validate schema rules, and push clean records into internal databases or CRMs.',
            },
            {
                title: 'Customer Support Triage',
                description:
                    'Draft context-grounded responses for common inquiries, classify incoming requests, and escalate complex cases with full summaries to human agents.',
            },
            {
                title: 'Internal Operations Sync',
                description:
                    'Automate status updates, onboarding checklists, ticket routing, and cross-system data reconciliation across existing business tools.',
            },
            {
                title: 'Human-in-the-Loop Review Workflows',
                description:
                    'Combine AI classification and drafting with explicit approval checkpoints, audit trails, and safe fallbacks for sensitive business actions.',
            },
        ],
        approach: [
            {
                step: '01',
                title: 'Workflow Mapping',
                desc: 'We trace the exact manual steps, edge cases, systems involved, and decision points where human oversight is required.',
            },
            {
                step: '02',
                title: 'Deterministic + AI Design',
                desc: 'We keep strict rules deterministic in code and apply AI selectively where unstructured text or reasoning adds genuine value.',
            },
            {
                step: '03',
                title: 'Human-in-the-Loop Controls',
                desc: 'We design review states, confidence checks, retries, and clear exception alerts so automations fail safely.',
            },
            {
                step: '04',
                title: 'Monitoring & Refinement',
                desc: 'We instrument logs and runbooks so your team can audit executions and extend workflows as operations change.',
            },
        ],
        technologies: [
            'Python',
            'Node.js',
            'FastAPI',
            'AI Agents',
            'AI API Integration',
            'PostgreSQL',
            'Redis',
            'Docker',
            'REST APIs',
            'Webhooks',
        ],
        benefits: [
            'Less Repetitive Manual Coordination',
            'Cleaner Cross-System Data Consistency',
            'Safe Human-in-the-Loop Oversight',
            'Observable & Auditable Execution Logs',
        ],
        relatedProjects: [
            {
                title: 'AutoSupport',
                slug: 'autosupport',
                desc: 'Context-aware customer support triage assistant with human escalation routing.',
            },
            {
                title: 'Freud AI Companion',
                slug: 'freud-ai-wellness',
                desc: 'Structured conversational workflows with specialist routing and voice playback.',
            },
            {
                title: 'MediBot AI',
                slug: 'medibot-ai',
                desc: 'Structured symptom intake and retrieval-grounded information triage prototype.',
            },
        ],
        subServices: [
            {
                id: 'intelligent-chatbots',
                name: 'Intelligent Knowledge-Base Assistants',
                desc: 'Context-aware conversational assistants grounded in verified product and support documentation.',
                details: {
                    whatWeDo:
                        'We design and integrate conversational assistants trained on your structured knowledge base with strict scope rules, citation support, rate limiting, and clean handoff to human support when questions fall outside verified knowledge.',
                    technologies: ['Python', 'FastAPI', 'Node.js', 'Next.js', 'PostgreSQL', 'Redis'],
                    process: [
                        { title: 'Knowledge Audit', desc: 'Organizing and cleaning verified FAQs, docs, and policies.' },
                        { title: 'Retrieval Setup', desc: 'Configuring indexed search and context grounding.' },
                        { title: 'Guardrails & Testing', desc: 'Testing scope boundaries, injection resistance, and fallbacks.' },
                        { title: 'Channel Deployment', desc: 'Integrating into web apps, helpdesks, or messaging tools.' },
                    ],
                },
            },
            {
                id: 'workflow-automation',
                name: 'Workflow & Agentic Automation',
                desc: 'Connect APIs, inboxes, CRMs, and AI reasoning steps into auditable operational pipelines.',
                details: {
                    whatWeDo:
                        'We build custom automation backends that monitor webhooks, parse unstructured inputs, trigger API calls, update internal systems, and pause for human review whenever business rules require approval.',
                    technologies: ['Python', 'Node.js', 'FastAPI', 'PostgreSQL', 'Redis', 'Docker', 'AWS'],
                    process: [
                        { title: 'Process Audit', desc: 'Documenting manual steps, exceptions, and approval points.' },
                        { title: 'Pipeline Engineering', desc: 'Building queued workers, API connectors, and validation.' },
                        { title: 'Safety Testing', desc: 'Testing retries, idempotency, and error notifications.' },
                        { title: 'Rollout & Handover', desc: 'Deploying with runbooks and operational logging.' },
                    ],
                },
            },
        ],
    },

    'cloud-engineering': {
        number: '04',
        isCore: true,
        slug: 'cloud-engineering',
        title: 'Cloud Engineering',
        shortTitle: 'Cloud Engineering',
        seoTitle: 'Cloud Engineering & Backend Infrastructure | Codiora Tech',
        metaDescription:
            'Cloud architecture, application deployment, Docker containerization, CI/CD pipelines, database optimization, monitoring, and security by Codiora Tech.',
        tagline: 'Resilient cloud infrastructure engineered for clarity, security, and dependable scale.',
        summary:
            'Cloud infrastructure, backend architecture, deployment automation, database optimization, monitoring, security, and scalable systems.',
        description:
            'Great software still struggles when deployments are fragile, databases are unindexed, or failures go unnoticed. We architect clean cloud environments, automated CI/CD pipelines, containerized workloads, and practical observability so your engineering team can ship confidently and keep production systems stable.',
        visualTheme: 'slate',
        iconKey: 'cloud',
        capabilities: [
            'Cloud Architecture Design',
            'Production Application Deployment',
            'Backend Infrastructure Engineering',
            'Database Administration & Optimization',
            'CI/CD Pipeline Automation',
            'Docker Containerization',
            'Performance & Cost Optimization',
            'Monitoring, Logging & Alerting',
            'Infrastructure Security Hardening',
            'Scalability & Reliability Planning',
        ],
        features: [
            'AWS & Vercel Production Architecture',
            'Docker Containerization & Reproducible Builds',
            'Automated GitHub Actions CI/CD Workflows',
            'PostgreSQL, MongoDB & Redis Tuning & Backups',
            'Structured Logging, Health Checks & Alerting',
            'Least-Privilege Secrets & Network Hardening',
        ],
        useCases: [
            {
                title: 'Production Deployment Foundations',
                description:
                    'Move away from manual server uploads to repeatable, version-controlled deployments with staging environments and clean rollback paths.',
            },
            {
                title: 'Database Reliability & Optimization',
                description:
                    'Schema indexing, connection pooling, automated backup routines, and Redis caching layers to eliminate avoidable bottlenecks.',
            },
            {
                title: 'Containerized Microservices & Workers',
                description:
                    'Package web backends, Python AI services, and scheduled background workers into lean Docker containers with clear health probes.',
            },
            {
                title: 'Security & Observability Audits',
                description:
                    'Review secret handling, HTTP security headers, rate limiting, and error monitoring across existing cloud applications.',
            },
        ],
        approach: [
            {
                step: '01',
                title: 'Infrastructure & Bottleneck Audit',
                desc: 'We review current hosting, deployment scripts, database queries, security posture, and operational costs.',
            },
            {
                step: '02',
                title: 'Target Architecture & Security Plan',
                desc: 'We design a clean, right-sized cloud topology avoiding unnecessary complexity while supporting future traffic growth.',
            },
            {
                step: '03',
                title: 'Containerization & CI/CD Setup',
                desc: 'We automate build checks, tests, environment promotion, and safe production releases.',
            },
            {
                step: '04',
                title: 'Observability & Documentation',
                desc: 'We configure actionable alerts, backup verification, and clear operational runbooks for your team.',
            },
        ],
        technologies: [
            'Docker',
            'AWS',
            'Vercel',
            'PostgreSQL',
            'Redis',
            'Linux',
            'GitHub Actions',
            'Node.js',
            'Python',
        ],
        benefits: [
            'Repeatable, Low-Risk Deployments',
            'Clear Observability & Backup Discipline',
            'Security-First Environment Hygiene',
            'Right-Sized Cloud Architecture',
        ],
        relatedProjects: [
            {
                title: 'SmartSync',
                slug: 'smartsync',
                desc: 'Real-time device telemetry and MQTT synchronization cloud architecture.',
            },
            {
                title: 'NeonMarket',
                slug: 'neonmarket',
                desc: 'Low-latency marketplace web interface with Redis-backed event streaming.',
            },
            {
                title: 'InstaVision AI',
                slug: 'instavision-ai',
                desc: 'Asynchronous FastAPI queue, Redis rate limits, and cloud media storage architecture.',
            },
        ],
        subServices: [
            {
                id: 'cloud-architecture',
                name: 'Cloud Architecture & Deployment',
                desc: 'Designing clean, secure cloud foundations on AWS, Vercel, and container platforms.',
                details: {
                    whatWeDo:
                        'We structure production environments with clear environment separation, HTTPS/CSP hardening, managed database configuration, and repeatable deployment workflows.',
                    technologies: ['AWS', 'Vercel', 'Docker', 'PostgreSQL', 'Redis', 'GitHub Actions'],
                    process: [
                        { title: 'Assessment', desc: 'Mapping workloads, traffic patterns, and compliance needs.' },
                        { title: 'Topology Design', desc: 'Defining compute, storage, networking, and secret boundaries.' },
                        { title: 'Implementation', desc: 'Configuring staging and production environments cleanly.' },
                        { title: 'Verification', desc: 'Validating failover, backups, and deployment rollbacks.' },
                    ],
                },
            },
            {
                id: 'ci-cd-containerization',
                name: 'CI/CD & Containerization',
                desc: 'Automated build, lint, test, and deployment pipelines powered by Docker and GitHub Actions.',
                details: {
                    whatWeDo:
                        'We standardize local and production runtimes with Docker and build automated CI/CD workflows that validate every change before release.',
                    technologies: ['Docker', 'GitHub Actions', 'Linux', 'AWS', 'Vercel'],
                    process: [
                        { title: 'Pipeline Audit', desc: 'Identifying manual release bottlenecks and failure points.' },
                        { title: 'Container Setup', desc: 'Authoring lean multi-stage Dockerfiles and compose configs.' },
                        { title: 'Automated Gates', desc: 'Wiring lint, build, and automated test stages into CI.' },
                        { title: 'Release Automation', desc: 'Enabling repeatable staging previews and controlled releases.' },
                    ],
                },
            },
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
            'Multi-tenant SaaS platforms, operational dashboards, and custom enterprise web applications engineered with Next.js, TypeScript, and PostgreSQL.',
        tagline: 'Structured multi-tenant software platforms built for organizational clarity.',
        summary:
            'Custom web applications, multi-tenant SaaS platforms, and internal analytics portals designed for maintainability and clear access control.',
        description:
            'Part of our Software Development practice, we architect full-stack enterprise web applications and SaaS platforms with clean tenant boundaries, role-based access control, and structured relational data models.',
        visualTheme: 'forest',
        iconKey: 'code',
        capabilities: [
            'Multi-Tenant SaaS Architecture',
            'Role-Based Access Control (RBAC)',
            'Operational & Analytics Dashboards',
            'Subscription Billing Integrations',
        ],
        features: [
            'Multi-Tenant Data Isolation Patterns',
            'Custom Business Portals & Dashboards',
            'Secure Authentication & Permissions',
            'CI/CD & Cloud-Ready Deployment',
        ],
        benefits: [
            'Maintainable Modular Codebase',
            'Clean API & Database Contracts',
            'Security-Minded Access Boundaries',
            'Full Source Code Ownership',
        ],
        technologies: ['Next.js', 'React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Redis', 'Docker'],
        relatedProjects: [
            { title: 'Keyly Real Estate', slug: 'keyly-real-estate', desc: 'Multi-attribute property search portal and listing architecture.' },
            { title: 'NeonMarket', slug: 'neonmarket', desc: 'Real-time digital marketplace web interface and order-book architecture.' },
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
                name: 'Multi-Tenant SaaS Platforms',
                desc: 'Foundational SaaS systems with organization workspaces, permissions, and billing.',
                details: {
                    whatWeDo:
                        'We build SaaS applications with clean tenant scoping, role-based access control, billing webhook handling, and automated CI/CD workflows.',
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
        tagline: 'Fast, accessible, SEO-sound web foundations engineered for longevity.',
        summary:
            'Modern Next.js and React web systems, progressive web capabilities, and well-documented REST/GraphQL APIs.',
        description:
            'Part of our Software Development practice, we engineer fast, accessible web architectures using React, Next.js, and TypeScript, balancing clean UX, strong Core Web Vitals, and maintainable backend integrations.',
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
            'API-First Backend Integration',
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
                        'We build multi-user web portals with structured role access, content management workflows, and dependable relational backends.',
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
                        { title: 'Mobile Polish', desc: 'Refining touch ergonomics and app-like navigation.' },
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
                        'We architect secure, documented APIs and connect third-party services such as payment gateways, CRMs, email providers, and analytics tools.',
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
            'Part of our AI & Business Automation practice, we engineer dependable data collection and synchronization pipelines using official APIs, authorized feeds, and structured ETL workflows that transform scattered public or internal sources into clean, deduplicated datasets ready for analysis.',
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
            { title: 'SmartSync', slug: 'smartsync', desc: 'Real-time event ingestion, schema normalization, and telemetry pipeline.' },
            { title: 'Keyly Real Estate', slug: 'keyly-real-estate', desc: 'Structured property catalog indexing and multi-criteria listing sync.' },
            { title: 'Explorer Nature', slug: 'explorer-nature', desc: 'Structured destination catalog and automated itinerary data architecture.' },
        ],
        subServices: [
            {
                id: 'lead-generation',
                name: 'CRM & Directory Data Pipelines',
                desc: 'Structured ingestion, enrichment, and deduplication workflows for business records.',
                details: {
                    whatWeDo:
                        'We build compliant API-driven data ingestion and enrichment workflows that normalize records, remove duplicates, validate formatting, and sync clean entries directly into your database or CRM.',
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
            'Part of our Cloud Engineering practice, bridging software development and production operations with Docker, CI/CD, and cloud infrastructure.',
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
            { title: 'NeonMarket', slug: 'neonmarket', desc: 'Real-time marketplace backend and Redis event architecture.' },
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
                        { title: 'Post-Cutover Checks', desc: 'Monitoring logs, latency, and database health.' },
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
                        { title: 'Environment Secrets', desc: 'Configuring least-privilege deployment credentials.' },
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
            'Cross-platform mobile experiences and companion apps engineered alongside modern web and API backends by Codiora Tech.',
        tagline: 'Responsive mobile experiences backed by clean, shared APIs.',
        summary:
            'Cross-platform mobile interfaces and companion applications connected cleanly to your core backend and web platform.',
        description:
            'When your product extends beyond the browser, we help design and build responsive mobile web apps and cross-platform mobile applications connected to a unified backend API.',
        visualTheme: 'surface',
        iconKey: 'code',
        capabilities: [
            'Cross-Platform Mobile Architecture',
            'Shared API & Backend Integration',
            'Responsive Mobile-First Web Apps',
            'Authentication & Push Workflows',
        ],
        features: [
            'Unified Backend & API Design',
            'Cross-Platform Code Sharing',
            'Clean Mobile UX & Navigation',
            'Testing Across Device Viewports',
        ],
        benefits: [
            'Consistent Multi-Device Experience',
            'Shared Business Logic',
            'Maintainable Release Workflow',
            'Clean API Integration',
        ],
        technologies: ['React', 'Next.js', 'TypeScript', 'Node.js', 'REST APIs', 'PostgreSQL'],
        relatedProjects: [
            { title: 'CareMade Telehealth App', slug: 'caremade-telehealth', desc: 'Doctor discovery, symptom tagging, and real-time slot booking mobile app.' },
            { title: 'Travel Discovery Mobile App', slug: 'travel-discovery-app', desc: 'Destination discovery, logistics details, and mobile booking experience.' },
            { title: 'Freud AI Companion', slug: 'freud-ai-wellness', desc: 'Conversational AI mental wellness mobile app with voice notes.' },
        ],
        subServices: [
            {
                id: 'ios-development',
                name: 'iOS Companion Experiences',
                desc: 'Cross-platform mobile interfaces tailored cleanly for iOS usability patterns.',
                details: {
                    whatWeDo:
                        'We engineer cross-platform mobile interfaces and backend APIs designed with clean typography, responsive ergonomics, and smooth integration with web portals.',
                    technologies: ['React', 'TypeScript', 'Node.js', 'REST APIs'],
                    process: [
                        { title: 'Flow Design', desc: 'Mapping core mobile tasks and navigation hierarchy.' },
                        { title: 'API Alignment', desc: 'Structuring lean mobile-friendly endpoints.' },
                        { title: 'Implementation', desc: 'Building clean screens and offline-aware states.' },
                        { title: 'QA Testing', desc: 'Verifying layouts, auth, and edge cases.' },
                    ],
                },
            },
            {
                id: 'android-development',
                name: 'Android Companion Experiences',
                desc: 'Dependable cross-platform applications tested across varied Android screen sizes.',
                details: {
                    whatWeDo:
                        'We build responsive cross-platform applications and lightweight APIs optimized for diverse Android devices and varying network conditions.',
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
                name: 'Cross-Platform App Architecture',
                desc: 'Shared frontend patterns and unified APIs across web and mobile touchpoints.',
                details: {
                    whatWeDo:
                        'We help product teams reduce duplication by sharing API contracts, domain models, and design tokens across web and cross-platform mobile clients.',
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
        tagline: 'Clarity-first product interfaces and reusable design systems.',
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
            { title: 'Naturae Skincare', slug: 'naturae-skincare', desc: 'Clean-beauty storefront and routine journal with cohesive design tokens.' },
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
            { title: 'Globe Trekker', slug: 'globe-trekker', desc: 'Fast static-first adventure travel platform with clean Core Web Vitals.' },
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
                desc: 'Reducing layout shift, improving page speed, and clarifying call-to-action flows.',
                details: {
                    whatWeDo:
                        'We remove render-blocking assets, optimize images and fonts, and refine form usability and page hierarchy so visitors can take action smoothly.',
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
    return CORE_SERVICE_SLUGS.map((slug) => servicesData[slug]);
}

export function getAllServices() {
    return Object.values(servicesData);
}
