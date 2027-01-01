/**
 * Single source of truth for Codiora Insights (Blog).
 * Strictly structured around the 10 required business & technology categories.
 * Reading times are dynamically calculated from actual section & FAQ word counts.
 * Zero fabricated metrics, fake credentials, or broken remote URLs.
 */

import { PILLAR_ARTICLES } from './insightsDataCore.js';

export const INSIGHT_CATEGORIES = [
    'All',
    'AI & Business Automation',
    'Custom Software Development',
    'ERP & Business Management',
    'Website & Web Application Development',
    'SaaS & Startup Technology',
    'AI Chatbots & Intelligent Agents',
    'Data Automation & Web Scraping',
    'Industry-Specific Digital Solutions',
    'Business Technology & Digital Transformation',
    'Cloud, DevOps & System Architecture',
];

function calculateReadingTime(article) {
    const sectionText = (article.sections || [])
        .map((s) => {
            const tableText = s.table
                ? [
                      ...(s.table.headers || []),
                      ...(s.table.rows || []).flat(),
                  ].join(' ')
                : '';
            return `${s.heading} ${s.body} ${(s.bullets || []).join(' ')} ${tableText}`;
        })
        .join(' ');

    const faqText = (article.faqs || []).map((f) => `${f.q} ${f.a}`).join(' ');
    const takeawayText = (article.keyTakeaways || []).join(' ');

    const words = `${article.title} ${article.excerpt} ${takeawayText} ${sectionText} ${faqText}`
        .trim()
        .split(/\s+/)
        .filter(Boolean).length;

    const minutes = Math.max(2, Math.ceil(words / 200));
    return `${minutes} min read`;
}

const preservedTechnicalArticles = [
    {
        slug: 'advanced-rag',
        featured: false,
        title: 'Designing Practical RAG Pipelines for Production Software',
        category: 'AI Chatbots & Intelligent Agents',
        author: 'Codiora Tech Engineering',
        datePublished: '2026-10-29',
        dateLabel: 'Oct 29, 2026',
        accent: 'forest',
        image: '/images/blog/production-rag-pipeline-architecture.webp',
        imageAlt: 'End-to-end Retrieval-Augmented Generation (RAG) architecture diagram showing ingestion, vector database indexing, hybrid ranking, and grounded output',
        imageWidth: 1200,
        imageHeight: 750,
        keywords: ['production RAG pipeline', 'hybrid retrieval architecture', 'vector search metadata filtering', 'grounded LLM systems'],
        targetAudience: 'CTOs, AI Product Managers & Lead Engineers',
        primaryKeyword: 'production RAG pipeline architecture',
        excerpt:
            'Moving beyond naive vector search: how hybrid retrieval, metadata filtering, structured prompts, and clear fallback rules make LLM features dependable.',
        metaDesc:
            'Practical engineering guide to Retrieval-Augmented Generation (RAG): document chunking, hybrid search, grounding, and fallback guardrails.',
        keyTakeaways: [
            'Retrieval accuracy is determined primarily during document ingestion, heading-aware chunking, and metadata tagging.',
            'Hybrid lexical plus vector search outperforms pure cosine similarity on exact SKUs, policy numbers, and domain terms.',
            'Production RAG always pairs citations and schema validation with honest low-confidence fallbacks.',
        ],
        relatedService: {
            name: 'AI Engineering',
            url: '/services/ai-machine-learning',
            anchorText: 'Explore AI Engineering',
        },
        relatedPortfolio: [
            { title: 'MediBot AI', slug: 'medibot-ai', note: 'RAG-grounded medical reference prototype' },
            { title: 'AutoSupport', slug: 'autosupport', note: 'Knowledge-grounded customer support assistant' },
        ],
        relatedSlugs: ['ai-chatbots-rag-knowledge-base-guide', 'ai-business-automation-guide', 'scaling-websockets'],
        sections: [
            {
                heading: 'Why Naive Vector Search Falls Short',
                body: 'Many early LLM prototypes split PDFs into fixed-length chunks, embed them, and pull the top few cosine-similarity matches into a prompt. While quick to demo, pure semantic similarity struggles with exact product identifiers, acronyms, policy versions, and tabular details. When retrieval pulls loosely related paragraphs, the language model has weak context and is far more likely to fabricate details.',
            },
            {
                heading: 'Start With Clean Ingestion and Document Metadata',
                body: 'Retrieval quality is usually decided before a single query ever runs. Preserve structural boundaries such as section headings, tables, and lists rather than cutting sentences mid-thought. Attach metadata fields including document source, category, last-updated timestamp, and access scope so queries can filter out stale or unauthorized records before ranking begins.',
                bullets: [
                    'Chunk along logical headings and paragraphs with modest overlap rather than arbitrary character slices.',
                    'Store source titles, section anchors, and access permissions alongside every chunk.',
                    'Build a repeatable re-indexing job so updates to source documents flow cleanly into the index.',
                ],
            },
            {
                heading: 'Combine Lexical and Semantic Retrieval',
                body: 'Hybrid retrieval pairs keyword search (such as PostgreSQL full-text search or BM25) with dense vector embeddings. Keyword matching catches exact SKUs, API flags, and error codes; vector search captures conceptual phrasing. Merging both candidate lists and applying a focused re-ranking step typically yields far cleaner context for downstream generation.',
            },
            {
                heading: 'Design Honest Guardrails and Fallbacks',
                body: 'No language model guarantees zero errors on every input. Production systems should enforce clear scope boundaries, return source references alongside answers, validate structured outputs with schemas, and gracefully hand off to human support or a clean "not found in verified documentation" state when retrieval confidence is low.',
            },
        ],
        faqs: [
            {
                q: 'Should we use PostgreSQL pgvector or a separate dedicated vector database for RAG?',
                a: 'For most SaaS and business knowledge bases up to millions of chunks, PostgreSQL with pgvector keeps metadata filtering, tenant access control, and full-text hybrid search unified inside one reliable database.',
            },
            {
                q: 'How do you measure whether a RAG pipeline is accurate before launch?',
                a: 'We build a domain evaluation set of real customer questions and edge cases, scoring retrieval precision, citation faithfulness, and refusal behavior on out-of-scope prompts.',
            },
        ],
    },
    {
        slug: 'scaling-websockets',
        featured: false,
        title: 'Engineering Architecture Notes for High-Concurrency WebSockets',
        category: 'Cloud, DevOps & System Architecture',
        author: 'Codiora Tech Engineering',
        datePublished: '2026-10-12',
        dateLabel: 'Oct 12, 2026',
        accent: 'sage',
        image: '/images/blog/scaling-websockets-architecture.webp',
        imageAlt: 'High-concurrency client-to-server WebSocket network flow diagram illustrating secure persistent connections and horizontal fan-out routing',
        imageWidth: 1200,
        imageHeight: 750,
        keywords: ['scaling WebSockets architecture', 'Redis Pub/Sub fan-out', 'high-concurrency Node.js', 'real-time web systems'],
        targetAudience: 'CTOs, Backend Architects & SaaS Engineering Teams',
        primaryKeyword: 'scaling WebSockets architecture',
        excerpt:
            'Key architectural patterns for scaling real-time web connections cleanly: decoupling stateful sockets, Redis pub/sub fan-out, backpressure, and connection hygiene.',
        metaDesc:
            'Architectural patterns for scaling real-time WebSocket services with Node.js, Redis pub/sub, backpressure control, and clean Linux limits.',
        keyTakeaways: [
            'Separate lightweight WebSocket gateway processes from heavy database queries and background job workers.',
            'Use Redis Pub/Sub or streams for horizontal room fan-out across multiple gateway instances.',
            'Implement jittered exponential backoff on clients so restarts never trigger synchronized reconnect storms.',
        ],
        relatedService: {
            name: 'Cloud Engineering',
            url: '/services/data-cloud-infrastructure',
            anchorText: 'Explore Cloud Engineering',
        },
        relatedPortfolio: [
            { title: 'NeonMarket', slug: 'neonmarket', note: 'Real-time marketplace state architecture' },
            { title: 'SmartSync', slug: 'smartsync', note: 'Live telemetry & event fan-out dashboard' },
        ],
        relatedSlugs: ['cloud-devops-security-architecture-guide', 'k8s-edge', 'redux-vs-zustand'],
        sections: [
            {
                heading: 'Understanding Stateful Connection Bottlenecks',
                body: 'Unlike short-lived HTTP requests, WebSockets keep persistent TCP connections open for minutes or hours. As concurrent users grow, memory consumption per connection, operating system file descriptor ceilings, and event-loop saturation quickly expose bottlenecks that never appear in small local tests.',
            },
            {
                heading: 'Decouple Connection Handling From Business Logic',
                body: 'Keeping heavy database queries or synchronous processing on the same Node.js process that manages thousands of live sockets causes heartbeat delays and cascading disconnects. A cleaner pattern separates lightweight socket gateway instances from stateless API and background worker processes using Redis Pub/Sub or a message broker for cross-instance fan-out.',
                bullets: [
                    'Keep WebSocket gateway nodes lean and focused on authentication, subscriptions, and fan-out.',
                    'Use Redis Pub/Sub or streams to broadcast room events consistently across horizontally scaled replicas.',
                    'Enforce per-connection message size limits, idle timeouts, and rate limits at the edge.',
                ],
            },
            {
                heading: 'OS Limits, Heartbeats, and Graceful Reconnects',
                body: 'At the infrastructure layer, verify file descriptor limits (nofile), load balancer idle timeouts, and sticky-session behavior during initial handshakes. On the client side, implement jittered exponential backoff for reconnections so a brief deployment restart does not trigger a synchronized thundering herd against your servers.',
            },
            {
                heading: 'Measure Before Optimizing',
                body: 'Always benchmark with realistic message sizes and fan-out ratios rather than empty ping sockets. Track event-loop lag, memory growth per thousand connections, and p95 broadcast latency so scaling decisions stay grounded in real telemetry.',
            },
        ],
        faqs: [
            {
                q: 'When should a real-time web app use Server-Sent Events (SSE) instead of WebSockets?',
                a: 'If updates flow primarily one way from server to browser (such as streaming AI replies, order notifications, or live dashboards), SSE is simpler, firewall-friendly, and scales cleanly over standard HTTP.',
            },
        ],
    },
    {
        slug: 'redux-vs-zustand',
        featured: false,
        title: 'Choosing Pragmatic State Management in Modern React Apps',
        category: 'Website & Web Application Development',
        author: 'Codiora Tech Engineering',
        datePublished: '2026-10-08',
        dateLabel: 'Oct 8, 2026',
        accent: 'stone',
        image: '/images/blog/react-state-management-architecture.webp',
        imageAlt: 'Developer reviewing three React state management panels comparing local component state, centralized flow trees, and scoped global stores',
        imageWidth: 1200,
        imageHeight: 750,
        keywords: ['React state management', 'Zustand vs Redux Toolkit', 'Next.js frontend architecture', 'pragmatic React patterns'],
        targetAudience: 'Product Teams, Frontend Leads & SaaS Founders',
        primaryKeyword: 'React state management architecture',
        excerpt:
            'How separating server state from lightweight client state keeps React and Next.js codebases simpler, smaller, and easier for teams to maintain.',
        metaDesc:
            'Practical comparison of client state patterns in React and Next.js applications, including when to keep state local, use Zustand, or rely on Redux Toolkit.',
        keyTakeaways: [
            'Keep URL filters in query strings, ephemeral UI toggles local, and server responses in dedicated cache layers.',
            'Use lightweight scoped stores such as Zustand for clean cross-component client state without heavy boilerplate.',
            'Choose Redux Toolkit primarily when strict action audit trails or established team conventions require it.',
        ],
        relatedService: {
            name: 'Web Architecture',
            url: '/services/web-saas-development',
            anchorText: 'Explore Web Architecture',
        },
        relatedPortfolio: [
            { title: 'NeonMarket', slug: 'neonmarket', note: 'Scoped state in high-frequency UI tables' },
            { title: 'Keyly Real Estate', slug: 'keyly-real-estate', note: 'URL-synced property filter architecture' },
        ],
        relatedSlugs: ['custom-web-application-architecture-guide', 'saas-mvp-development-roadmap', 'scaling-websockets'],
        sections: [
            {
                heading: 'Most App State Does Not Belong in a Global Store',
                body: 'One of the most common sources of frontend complexity is pushing every piece of data into a single global client store. In practice, modern web applications juggle several distinct categories of state: URL parameters, form inputs, remote server data, and true cross-component UI state such as modals or active workspace filters.',
            },
            {
                heading: 'Where Minimalist Stores Shine',
                body: 'When you do need shared client state across distant components, lightweight stores such as Zustand offer a clean hook-based API without provider wrapping or heavy boilerplate. Selective subscriptions let components listen only to the exact slice they render, helping avoid unnecessary cascading re-renders across large dashboards.',
                bullets: [
                    'Keep ephemeral UI state local to the component or lifted just to the nearest shared parent.',
                    'Store filter, pagination, and view selections in the URL whenever links should be shareable.',
                    'Use small, domain-scoped stores with explicit selectors for truly shared client state.',
                ],
            },
            {
                heading: 'When Structured State Machines Still Make Sense',
                body: 'Redux Toolkit remains a solid choice for teams that rely heavily on strict action audit trails, complex cross-slice middleware, or established organizational conventions. The goal is never chasing trends, but selecting the lightest abstraction that keeps state transitions predictable and easy for new engineers to follow.',
            },
        ],
        faqs: [
            {
                q: 'Why does state management architecture affect product development speed?',
                a: 'Over-engineered global stores add boilerplate to every feature and make debugging slow. Clean state separation lets teams ship new UI modules faster with fewer regressions.',
            },
        ],
    },
    {
        slug: 'k8s-edge',
        featured: false,
        title: 'Right-Sizing Container Infrastructure: Docker Compose to Kubernetes',
        category: 'Cloud, DevOps & System Architecture',
        author: 'Codiora Tech Engineering',
        datePublished: '2026-09-15',
        dateLabel: 'Sep 15, 2026',
        accent: 'forest',
        image: '/images/blog/docker-kubernetes-container-infrastructure.webp',
        imageAlt: 'Kubernetes pod scheduler diagram showing CPU and memory resource requests mapped cleanly across cluster nodes',
        imageWidth: 1200,
        imageHeight: 750,
        keywords: ['Docker vs Kubernetes', 'container right-sizing', 'cloud orchestration for startups', 'DevOps infrastructure'],
        targetAudience: 'CTOs, Startups & Cloud Operations Leaders',
        primaryKeyword: 'Docker vs Kubernetes right sizing',
        excerpt:
            'How to choose the right container orchestration footprint for your team, avoiding premature Kubernetes complexity while keeping deployments reproducible.',
        metaDesc:
            'Practical cloud engineering guide on containerizing web and AI workloads cleanly and knowing when to stay lean vs. adopt Kubernetes.',
        keyTakeaways: [
            'Containerize early with multi-stage Dockerfiles so local, staging, and production environments stay identical.',
            'Stay on managed container platforms or lean Docker Compose until service count or GPU scheduling genuinely justifies Kubernetes.',
            'Keep services stateless and persistence in managed databases so future platform transitions stay painless.',
        ],
        relatedService: {
            name: 'Cloud Engineering',
            url: '/services/data-cloud-infrastructure',
            anchorText: 'Explore Cloud Engineering',
        },
        relatedPortfolio: [
            { title: 'SmartSync', slug: 'smartsync', note: 'Containerized worker & API architecture' },
            { title: 'InstaVision AI', slug: 'instavision-ai', note: 'Queued FastAPI container workloads' },
        ],
        relatedSlugs: ['cloud-devops-security-architecture-guide', 'scaling-websockets', 'saas-mvp-development-roadmap'],
        sections: [
            {
                heading: 'Containerization First, Orchestration Second',
                body: 'Packaging your web frontend, API backend, and background workers into reproducible multi-stage Docker images immediately eliminates environment drift between laptops, staging, and production. That benefit does not automatically require running a full multi-node Kubernetes cluster on day one.',
            },
            {
                heading: 'Matching Infrastructure to Team and Traffic Reality',
                body: 'Managed platforms such as Vercel for Next.js frontends paired with managed containers (AWS ECS, Cloud Run, or lean Docker hosts) give smaller product teams rapid deployments, automated TLS, and low operational overhead. Lightweight Kubernetes distributions such as K3s or managed EKS/GKE become worthwhile once you manage many independent services, specialized GPU/worker pools, or strict multi-region scheduling requirements.',
                bullets: [
                    'Standardize health-check endpoints, structured JSON logs, and environment variable schemas early.',
                    'Automate image builds and smoke checks in GitHub Actions before adding cluster complexity.',
                    'Treat backups, least-privilege IAM, and clear rollback procedures as non-negotiable basics.',
                ],
            },
            {
                heading: 'Designing Portable Workloads',
                body: 'When services stay stateless, store persistent data in managed PostgreSQL or Redis, and avoid provider-specific glue in core business logic, migrating between hosting tiers later becomes an orderly engineering step rather than a rewrite.',
            },
        ],
        faqs: [
            {
                q: 'Do early-stage startups need Kubernetes to scale safely?',
                a: 'Almost never at launch. Managed containers paired with horizontal scaling and managed PostgreSQL handle substantial production traffic with far lower engineering overhead.',
            },
        ],
    },
    {
        slug: 'async-culture',
        featured: false,
        title: 'Why Written Engineering Specs Improve Remote Software Delivery',
        category: 'Business Technology & Digital Transformation',
        author: 'Codiora Tech Engineering',
        datePublished: '2026-09-02',
        dateLabel: 'Sep 2, 2026',
        accent: 'sage',
        image: '/images/blog/written-engineering-specs-remote-delivery.webp',
        imageAlt: 'Engineer typing at a keyboard with structured context, goal, and signal specification overlays illustrating clear technical documentation',
        imageWidth: 1200,
        imageHeight: 750,
        keywords: ['written engineering specs', 'remote software delivery', 'async engineering culture', 'technical RFC workflow'],
        targetAudience: 'International Founders, Product Owners & Engineering Leaders',
        primaryKeyword: 'remote software delivery written specs',
        excerpt:
            'How concise technical RFCs, clear PR descriptions, and structured asynchronous updates protect deep engineering focus and keep international clients aligned.',
        metaDesc:
            'How written architecture notes, structured pull requests, and async updates improve clarity and software delivery across international time zones.',
        keyTakeaways: [
            'Short one-page technical specs surface schema, security, and edge-case ambiguities before expensive coding begins.',
            'Written changelogs and live staging links let international clients review progress smoothly across US, UK, UAE, and APAC time zones.',
            'Protecting uninterrupted engineering blocks delivers faster milestones and fewer regressions than daily status meetings.',
        ],
        relatedService: {
            name: 'Development Process',
            url: '/process',
            anchorText: 'See Our Development Process',
        },
        relatedPortfolio: [
            { title: 'GoExplore Resorts', slug: 'goexplore-resorts', note: 'Structured multi-module platform delivery' },
            { title: 'Keyly Real Estate', slug: 'keyly-real-estate', note: 'Clear milestone-based web engineering' },
        ],
        relatedSlugs: ['digital-transformation-roadmap-smes', 'custom-software-vs-off-the-shelf', 'saas-mvp-development-roadmap'],
        sections: [
            {
                heading: 'The Hidden Cost of Constant Status Meetings',
                body: 'Complex software engineering requires uninterrupted blocks of focus to reason through data models, edge cases, and subtle bugs. When calendars fill with routine verbal status check-ins, teams lose deep work hours while decisions evaporate the moment the call ends.',
            },
            {
                heading: 'Writing Forces Architectural Clarity',
                body: 'Drafting a short one-page technical spec before building a non-trivial feature exposes ambiguities early. Writing down API contracts, failure modes, and security assumptions gives teammates and clients something concrete to review asynchronously, even across different time zones.',
                bullets: [
                    'Keep specs concise: problem statement, proposed approach, trade-offs, and verification plan.',
                    'Write pull request descriptions that explain why a change was made and how it was tested.',
                    'Reserve live calls for high-bandwidth design alignment, demos, and unblocking thorny problems.',
                ],
            },
            {
                heading: 'Transparency Clients Can Actually Use',
                body: 'Clear written changelogs, visible issue boards, and regular staging walkthroughs give stakeholders an accurate view of progress without interrupting engineers mid-sprint. Good communication is not about more meetings; it is about clearer artifacts.',
            },
        ],
        faqs: [
            {
                q: 'How does Codiora Tech collaborate smoothly with clients in the US, UK, UAE, or Australia?',
                a: 'We pair overlapping scheduled alignment windows with written milestone specs, shared staging previews, and concise weekly recaps so decisions stay documented and momentum never stalls.',
            },
        ],
    },
];

const rawArticles = [...PILLAR_ARTICLES, ...preservedTechnicalArticles];

export const insightsList = rawArticles.map((article) => ({
    ...article,
    readTime: calculateReadingTime(article),
}));

export const insightsBySlug = insightsList.reduce((acc, article) => {
    acc[article.slug] = article;
    return acc;
}, {});

export function getRelatedInsights(slugs = []) {
    return slugs.map((slug) => insightsBySlug[slug]).filter(Boolean);
}
