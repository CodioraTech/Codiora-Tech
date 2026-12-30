/**
 * Single source of truth for Codiora Tech Insights / Engineering Articles.
 * Reading times are dynamically calculated from actual section word counts.
 * Zero fabricated author credentials, unverified benchmarks, or broken external URLs.
 */

export const INSIGHT_CATEGORIES = [
    'All',
    'Software Engineering',
    'Artificial Intelligence',
    'AI Agents',
    'Business Automation',
    'Web Development',
    'Cloud Engineering',
];

function calculateReadingTime(sections) {
    const words = sections
        .map((s) => `${s.heading} ${s.body} ${(s.bullets || []).join(' ')}`)
        .join(' ')
        .trim()
        .split(/\s+/)
        .filter(Boolean).length;
    const minutes = Math.max(1, Math.ceil(words / 200));
    return `${minutes} min read`;
}

const rawArticles = [
    {
        slug: 'advanced-rag',
        title: 'Designing Practical RAG Pipelines for Production Software',
        category: 'Artificial Intelligence',
        author: 'Codiora Tech Engineering',
        datePublished: '2025-09-29',
        dateLabel: 'Sep 29, 2025',
        accent: 'forest',
        image: '/images/editorial/blog-rag-ai.jpg',
        excerpt:
            'Moving beyond naive vector search: how hybrid retrieval, metadata filtering, structured prompts, and clear fallback rules make LLM features dependable.',
        metaDesc:
            'Practical engineering guide to Retrieval-Augmented Generation (RAG): document chunking, hybrid search, grounding, and fallback guardrails.',
        relatedService: {
            name: 'AI Engineering',
            url: '/services/ai-engineering',
            anchorText: 'Explore our AI Engineering capabilities',
        },
        relatedSlugs: ['scaling-websockets', 'async-culture'],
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
    },
    {
        slug: 'scaling-websockets',
        title: 'Engineering Architecture Notes for High-Concurrency WebSockets',
        category: 'Cloud Engineering',
        author: 'Codiora Tech Engineering',
        datePublished: '2025-10-12',
        dateLabel: 'Oct 12, 2025',
        accent: 'sage',
        image: '/images/editorial/blog-cloud-systems.jpg',
        excerpt:
            'Key architectural patterns for scaling real-time web connections cleanly: decoupling stateful sockets, Redis pub/sub fan-out, backpressure, and connection hygiene.',
        metaDesc:
            'Architectural patterns for scaling real-time WebSocket services with Node.js, Redis pub/sub, backpressure control, and clean Linux limits.',
        relatedService: {
            name: 'Cloud Engineering',
            url: '/services/cloud-engineering',
            anchorText: 'Explore our Cloud Engineering services',
        },
        relatedSlugs: ['k8s-edge', 'redux-vs-zustand'],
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
                body: 'At the infrastructure layer, verify file descriptor limits (`nofile`), load balancer idle timeouts, and sticky-session behavior during initial handshakes. On the client side, implement jittered exponential backoff for reconnections so a brief deployment restart does not trigger a synchronized thundering herd against your servers.',
            },
            {
                heading: 'Measure Before Optimizing',
                body: 'Always benchmark with realistic message sizes and fan-out ratios rather than empty ping sockets. Track event-loop lag, memory growth per thousand connections, and p95 broadcast latency so scaling decisions stay grounded in real telemetry.',
            },
        ],
    },
    {
        slug: 'redux-vs-zustand',
        title: 'Choosing Pragmatic State Management in Modern React Apps',
        category: 'Web Development',
        author: 'Codiora Tech Engineering',
        datePublished: '2025-10-08',
        dateLabel: 'Oct 08, 2025',
        accent: 'stone',
        image: '/images/editorial/blog-modern-react.jpg',
        excerpt:
            'How separating server state from lightweight client state keeps React and Next.js codebases simpler, smaller, and easier for teams to maintain.',
        metaDesc:
            'Practical comparison of client state patterns in React and Next.js applications, including when to keep state local, use Zustand, or rely on Redux Toolkit.',
        relatedService: {
            name: 'Software Development',
            url: '/services/software-development',
            anchorText: 'Explore our Software Development services',
        },
        relatedSlugs: ['scaling-websockets', 'async-culture'],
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
    },
    {
        slug: 'k8s-edge',
        title: 'Right-Sizing Container Infrastructure: Docker Compose to Kubernetes',
        category: 'Cloud Engineering',
        author: 'Codiora Tech Engineering',
        datePublished: '2025-09-15',
        dateLabel: 'Sep 15, 2025',
        accent: 'forest',
        image: '/images/editorial/blog-cloud-systems.jpg',
        excerpt:
            'How to choose the right container orchestration footprint for your team, avoiding premature Kubernetes complexity while keeping deployments reproducible.',
        metaDesc:
            'Practical cloud engineering guide on containerizing web and AI workloads cleanly and knowing when to stay lean vs. adopt Kubernetes.',
        relatedService: {
            name: 'Cloud Engineering',
            url: '/services/cloud-engineering',
            anchorText: 'Explore our Cloud Engineering services',
        },
        relatedSlugs: ['scaling-websockets', 'advanced-rag'],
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
    },
    {
        slug: 'async-culture',
        title: 'Why Written Engineering Specs Improve Remote Software Delivery',
        category: 'Software Engineering',
        author: 'Codiora Tech Engineering',
        datePublished: '2025-09-02',
        dateLabel: 'Sep 02, 2025',
        accent: 'sage',
        image: '/images/editorial/why-team.jpg',
        excerpt:
            'How concise technical RFCs, clear PR descriptions, and structured asynchronous updates protect deep engineering focus and keep stakeholders aligned.',
        metaDesc:
            'How written architecture notes, structured pull requests, and async updates improve clarity and software delivery across time zones.',
        relatedService: {
            name: 'Development Process',
            url: '/process',
            anchorText: 'See our full Development Process',
        },
        relatedSlugs: ['redux-vs-zustand', 'advanced-rag'],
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
    },
];

export const insightsList = rawArticles.map((article) => ({
    ...article,
    readTime: calculateReadingTime(article.sections),
}));

export const insightsBySlug = insightsList.reduce((acc, article) => {
    acc[article.slug] = article;
    return acc;
}, {});

export function getRelatedInsights(slugs = []) {
    return slugs.map((slug) => insightsBySlug[slug]).filter(Boolean);
}
