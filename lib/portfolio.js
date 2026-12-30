/**
 * Single source of truth for verified repository portfolio & showcase builds.
 * Every project uses real local imagery from `public/images/portfolio/` and
 * transparent project status labels — zero fabricated clients, revenue numbers,
 * user counts, or unsupported performance statistics.
 */

export const PORTFOLIO_CATEGORIES = [
    'All',
    'Software Development',
    'AI Engineering',
    'AI Automation',
    'Cloud & Systems',
];

export const portfolioProjects = [
    {
        id: 'medibot-ai',
        slug: 'medibot-ai',
        title: 'MediBot AI',
        category: 'AI Engineering',
        projectType: 'Internal Prototype',
        featured: true,
        tagline: 'RAG-grounded medical information and preliminary intake assistant.',
        shortDescription:
            'An internal AI engineering prototype demonstrating structured symptom intake, retrieval-augmented responses from curated medical reference documents, and clear non-diagnostic safety disclaimers.',
        overview:
            'MediBot AI was built as an internal AI engineering showcase to explore how Retrieval-Augmented Generation (RAG) and structured intake flows can support preliminary health information workflows while enforcing strict source grounding and clear human-clinician escalation boundaries.',
        objective:
            'Demonstrate a structured conversational interface that parses user-entered symptoms, retrieves relevant passages from curated reference material, avoids ungrounded speculation, and guides users toward qualified healthcare professionals.',
        solution:
            'We structured a two-stage Python FastAPI service separating intake validation from document retrieval. Retrieved passages are ranked and injected into constrained prompt templates that enforce clear citation formatting and explicit fallback messages whenever information is outside the verified reference corpus.',
        features: [
            'Structured multi-step symptom intake form and conversational interface',
            'Retrieval-Augmented Generation pipeline with source attribution',
            'Strict scope guardrails and non-diagnostic safety notices',
            'Clean API separation between frontend UI, orchestration service, and vector index',
        ],
        architecture:
            'Next.js and React frontend communicating with a Python FastAPI backend over typed JSON endpoints, backed by a vector-indexed document store and containerized deployment configuration.',
        challenges:
            'Preventing overly confident responses on ambiguous queries and keeping retrieval context focused without introducing slow multi-hop latency.',
        implementation:
            'Implemented explicit query normalization, conservative context window limits, deterministic refusal rules for out-of-scope prompts, and modular service containers in Docker.',
        technologies: ['Next.js', 'React', 'Python', 'FastAPI', 'RAG Architecture', 'Docker'],
        image: '/images/portfolio/medibot-ai.webp',
        relatedService: {
            title: 'AI Engineering',
            url: '/services/ai-engineering',
            desc: 'Learn how we architect grounded LLM applications and RAG systems.',
        },
        relatedSlugs: ['autosupport', 'explorer-nature'],
    },
    {
        id: 'explorer-nature',
        slug: 'explorer-nature',
        title: 'Explorer Nature',
        category: 'Software Development',
        projectType: 'Concept Showcase',
        featured: true,
        tagline: 'Experiential travel discovery and itinerary booking web platform.',
        shortDescription:
            'A full-stack travel platform showcase featuring curated regional destinations across Bangladesh and South Asia, structured itinerary browsing, and responsive booking flows.',
        overview:
            'Explorer Nature is a software development showcase built to demonstrate modern destination discovery, structured multi-day itinerary layouts, and clean booking UX for regional eco-tourism across Cox’s Bazar, Bandarban, and neighboring South and Southeast Asian destinations.',
        objective:
            'Design a fast, editorial travel discovery experience that balances rich destination photography with clear itinerary filtering, pricing breakdowns, and mobile-first inquiry and booking ergonomics.',
        solution:
            'We architected a modular Next.js web application backed by a Node.js API and structured destination catalog schema. Pages use optimized image rendering, clean filterable itinerary cards, and straightforward multi-step booking forms.',
        features: [
            'Filterable destination and regional itinerary catalog',
            'Responsive editorial destination detail pages with optimized media',
            'Structured trip inquiry and booking workflow',
            'Clean database schema for tours, dates, and availability states',
        ],
        architecture:
            'Next.js frontend styled with Tailwind CSS connected to Node.js API routes and a document/relational catalog layer for destinations, schedules, and traveler inquiries.',
        challenges:
            'Keeping image-rich destination pages lightweight on mobile networks while organizing multi-day itinerary details clearly.',
        implementation:
            'Applied responsive image sizing, lazy loading below the fold, modular itinerary data models, and accessible keyboard-friendly filter controls.',
        technologies: ['Next.js', 'React', 'Tailwind CSS', 'Node.js', 'MongoDB'],
        image: '/images/portfolio/explorer-nature.webp',
        relatedService: {
            title: 'Software Development',
            url: '/services/software-development',
            desc: 'Explore our custom full-stack web application and platform engineering services.',
        },
        relatedSlugs: ['neonmarket', 'orbital-agency'],
    },
    {
        id: 'autosupport',
        slug: 'autosupport',
        title: 'AutoSupport',
        category: 'AI Automation',
        projectType: 'Internal Prototype',
        featured: true,
        tagline: 'Knowledge-grounded support triage and human-escalation assistant.',
        shortDescription:
            'An AI automation prototype that classifies incoming support requests, drafts grounded replies from product documentation, and routes complex issues cleanly to human teams.',
        overview:
            'AutoSupport explores practical customer support automation with human-in-the-loop safeguards. Rather than attempting fully unsupervised replies for every inquiry, the system focuses on instant triage, documentation retrieval, and structured handoff summaries.',
        objective:
            'Reduce repetitive first-response drafting for common product questions while ensuring billing, account-sensitive, or ambiguous tickets are routed reliably to human support staff.',
        solution:
            'Built a Node.js and Python orchestration layer backed by Redis rate limiting and a curated knowledge index. Incoming inquiries are categorized by intent, answered from verified docs when appropriate, or packaged into a structured escalation ticket with conversation context.',
        features: [
            'Intent classification and priority tagging for incoming tickets',
            'Documentation-grounded draft responses with scope boundaries',
            'Explicit human-handoff triggers for sensitive or uncertain cases',
            'Per-session rate limiting and request payload validation',
        ],
        architecture:
            'Event-driven web widget and backend API using Node.js, Redis for sliding-window rate limiting and session state, and structured LLM API orchestration.',
        challenges:
            'Balancing helpful conversational context across multiple turns against prompt injection risks and runaway token usage.',
        implementation:
            'Enforced strict conversation history caps, input validation, separated system instructions, and clean error fallbacks when upstream LLM APIs are unavailable.',
        technologies: ['Node.js', 'Python', 'AI Agents', 'AI API Integration', 'Redis', 'PostgreSQL'],
        image: '/images/portfolio/autosupport.webp',
        relatedService: {
            title: 'AI & Business Automation',
            url: '/services/ai-automation',
            desc: 'See how we design human-in-the-loop workflow automation and support agents.',
        },
        relatedSlugs: ['medibot-ai', 'smartsync'],
    },
    {
        id: 'neonmarket',
        slug: 'neonmarket',
        title: 'NeonMarket',
        category: 'Software Development',
        projectType: 'Concept Showcase',
        featured: true,
        tagline: 'Real-time digital marketplace and order-book interface architecture.',
        shortDescription:
            'A frontend and backend web architecture showcase exploring responsive market tables, real-time state synchronization, and clean transaction workflows.',
        overview:
            'NeonMarket is a software architecture concept demonstrating how complex data-dense trading and marketplace interfaces can stay legible, responsive, and structured across desktop and mobile viewports.',
        objective:
            'Architect a clean marketplace interface capable of displaying live order updates, asset filters, and multi-step wallet/checkout interactions without overwhelming the user or stalling browser rendering.',
        solution:
            'Built a modular Next.js and TypeScript component architecture using scoped state slices to isolate high-frequency UI updates, paired with a Redis-backed backend event stream design.',
        features: [
            'Modular market overview and filterable asset listing tables',
            'Isolated state subscriptions to prevent unnecessary full-page re-renders',
            'Responsive dark-surface data cards and clear hierarchy',
            'Structured API layer with caching and input validation',
        ],
        architecture:
            'Next.js, React, and TypeScript frontend paired with Node.js APIs, Redis pub/sub caching patterns, and PostgreSQL persistence modeling.',
        challenges:
            'Maintaining smooth UI responsiveness and accessible keyboard navigation in dense, real-time data interfaces.',
        implementation:
            'Decoupled streaming data panels from static navigation chrome, used memoized row rendering, and designed clean loading and error states.',
        technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Redis', 'PostgreSQL'],
        image: '/images/portfolio/neonmarket.webp',
        relatedService: {
            title: 'Software Development',
            url: '/services/software-development',
            desc: 'Discover how we build clean, high-responsiveness web applications and SaaS interfaces.',
        },
        relatedSlugs: ['explorer-nature', 'smartsync'],
    },
    {
        id: 'smartsync',
        slug: 'smartsync',
        title: 'SmartSync',
        category: 'Cloud & Systems',
        projectType: 'Architecture Prototype',
        featured: false,
        tagline: 'Unified device telemetry ingestion and real-time status dashboard.',
        shortDescription:
            'A cloud systems prototype demonstrating normalized JSON telemetry schemas, MQTT message ingestion, and a unified monitoring dashboard for connected devices.',
        overview:
            'SmartSync investigates how heterogeneous connected devices and telemetry feeds can be normalized into one clean event schema and monitored through a single operational web dashboard.',
        objective:
            'Simplify fragmented device event payloads into a consistent schema with dependable message routing, historical time-series storage, and clear alerting states.',
        solution:
            'Designed a broker-oriented ingestion pipeline using MQTT and Node.js workers that validate incoming device messages against a unified JSON schema before persisting metrics and broadcasting status changes to the web UI.',
        features: [
            'Unified JSON telemetry contract across heterogeneous device categories',
            'Broker-based event ingestion with schema validation',
            'Real-time device status cards and anomaly alert views',
            'Containerized worker and API architecture for predictable deployment',
        ],
        architecture:
            'Node.js ingestion workers connected to an MQTT broker, PostgreSQL time-series storage, Redis state cache, and a React monitoring dashboard packaged with Docker.',
        challenges:
            'Handling intermittent device connectivity, out-of-order telemetry events, and schema validation without dropping critical alerts.',
        implementation:
            'Introduced idempotent event IDs, dead-letter logging for malformed payloads, heartbeat timeouts, and containerized local development stacks.',
        technologies: ['Node.js', 'PostgreSQL', 'Redis', 'Docker', 'React', 'Cloud Architecture'],
        image: '/images/portfolio/smartsync.webp',
        relatedService: {
            title: 'Cloud Engineering',
            url: '/services/cloud-engineering',
            desc: 'Explore our cloud architecture, containerization, and backend reliability services.',
        },
        relatedSlugs: ['neonmarket', 'autosupport'],
    },
    {
        id: 'orbital-agency',
        slug: 'orbital-agency',
        title: 'Orbital Agency',
        category: 'Software Development',
        projectType: 'Interactive Concept',
        featured: false,
        tagline: 'Interactive WebGL & 3D web composition experiment.',
        shortDescription:
            'An interactive frontend labs concept exploring lightweight Three.js and React Three Fiber compositions with reduced-motion and mobile fallbacks.',
        overview:
            'Orbital Agency was built as an internal frontend engineering experiment to evaluate interactive 3D web scenes using Three.js and React Three Fiber while keeping bundle size, accessibility, and mobile fallbacks under tight discipline.',
        objective:
            'Explore how subtle 3D geometry and interactive motion can elevate brand storytelling without blocking initial page render or degrading usability on lower-powered mobile devices.',
        solution:
            'Separated the 3D scene into a dynamically imported client-only chunk (`ssr: false`) gated on viewport width and `prefers-reduced-motion`, providing a crisp static visual composition immediately on load.',
        features: [
            'Client-side lazy loading of Three.js scenes to protect initial paint',
            'Procedural geometry keeping asset payload lightweight',
            'Automatic fallback for mobile viewports and reduced-motion preferences',
            'Smooth interactive camera parallax on desktop pointers',
        ],
        architecture:
            'Next.js and React with dynamic code splitting for Three.js and React Three Fiber, paired with Tailwind CSS layout framing.',
        challenges:
            'Preventing WebGL initialization from impacting Largest Contentful Paint (LCP) or causing layout shift.',
        implementation:
            'Reserved fixed aspect containers, deferred canvas mount until browser idle time, and minimized draw calls through shared materials.',
        technologies: ['React', 'Next.js', 'Three.js', 'Framer Motion', 'Tailwind CSS'],
        image: '/images/portfolio/orbital-agency.webp',
        relatedService: {
            title: 'Software Development',
            url: '/services/software-development',
            desc: 'See how we balance refined frontend interactions with production performance.',
        },
        relatedSlugs: ['explorer-nature', 'neonmarket'],
    },
];

export const portfolioBySlug = portfolioProjects.reduce((acc, project) => {
    acc[project.slug] = project;
    return acc;
}, {});

export function getFeaturedProjects() {
    return portfolioProjects.filter((p) => p.featured);
}

export function getRelatedProjects(slugs = []) {
    return slugs.map((s) => portfolioBySlug[s]).filter(Boolean);
}
