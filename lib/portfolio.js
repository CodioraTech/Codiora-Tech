/**
 * Single source of truth for verified repository portfolio & showcase builds.
 * Every project uses real local imagery from `public/images/portfolio/` and
 * transparent project status labels, with zero fabricated client metrics,
 * revenue figures, user counts, or unsupported performance statistics.
 */

export const PORTFOLIO_CATEGORIES = [
    'All',
    'Software Development',
    'AI Engineering',
    'AI Automation',
    'Mobile Apps',
    'Cloud & Systems',
];

export const portfolioProjects = [
    {
        id: 'fots-furniture',
        slug: 'fots-furniture',
        title: 'FOTS Furniture',
        category: 'Software Development',
        projectType: 'E-Commerce Platform',
        featured: false,
        imagePosition: 'top',
        tagline: 'Editorial luxury furniture storefront and signature collection catalog.',
        shortDescription:
            'A minimalist interior and furniture e-commerce web platform featuring editorial collection previews, responsive product storytelling, and streamlined cart navigation.',
        overview:
            'FOTS Furniture is a modern commerce web showcase built to present handcrafted furniture lines with generous whitespace, serif-led editorial hierarchy, and frictionless collection discovery across desktop and mobile devices.',
        objective:
            'Combine warm visual storytelling with clean e-commerce architecture so shoppers can browse signature collections, inspect wood and material craftsmanship, and move smoothly into checkout.',
        solution:
            'Structured a modular Next.js storefront with interactive collection preview rows, lazy-loaded photography grids, a lightweight client cart store, and structured product taxonomy.',
        features: [
            'Editorial hero composition with circular quick-shop action controls',
            'Interactive Signature Collections switcher with live visual previews',
            'Responsive multi-column lookbook and craftsmanship showcase grid',
            'Customer story carousel and streamlined cart navigation bar',
        ],
        architecture:
            'Next.js and React storefront styled with Tailwind CSS, paired with typed product catalog APIs, image optimization pipelines, and clean state separation for cart and filters.',
        challenges:
            'Preserving editorial typography and rich studio photography without slowing down initial mobile paint or creating layout shifts.',
        implementation:
            'Pre-sized media containers, optimized WebP imagery, responsive typographic scales, and accessible keyboard navigation across interactive collection rows.',
        technologies: ['Next.js', 'React', 'Tailwind CSS', 'TypeScript', 'Node.js'],
        image: '/images/portfolio/fots-furniture.webp',
        relatedService: {
            title: 'Software Development',
            url: '/services/software-development',
            desc: 'Explore how we build fast, editorial web applications and custom commerce platforms.',
        },
        relatedSlugs: ['naturae-skincare', 'keyly-real-estate'],
    },
    {
        id: 'keyly-real-estate',
        slug: 'keyly-real-estate',
        title: 'Keyly Real Estate',
        category: 'Software Development',
        projectType: 'Real Estate Portal',
        featured: false,
        imagePosition: 'top',
        tagline: 'Property discovery portal with multi-criteria search and signature developments.',
        shortDescription:
            'A structured real estate web platform featuring interactive property search filters, handpicked luxury listing cards, and signature project galleries.',
        overview:
            'Keyly Real Estate is a property discovery and listing showcase designed for high-value residential markets, organizing complex property attributes like bedrooms, area, location, and pricing into a crisp, scannable web interface.',
        objective:
            'Make filtering residential listings across multiple criteria effortless while maintaining strong visual contrast for architectural photography and direct consultation inquiries.',
        solution:
            'Engineered a clean search-bar filter strip directly on the hero canvas connected to structured property listing cards, bedroom/bath metadata badges, and dedicated signature development showcases.',
        features: [
            'Multi-parameter property filter bar (type, bedrooms, location, price range)',
            'Structured listing cards with square footage, room counts, and location pills',
            'Signature development showcase with interactive card detail previews',
            'Direct consultation booking flow for prospective buyers and investors',
        ],
        architecture:
            'Next.js frontend with URL-synced filter state backed by a Node.js API and PostgreSQL schema indexed for fast multi-attribute property search queries.',
        challenges:
            'Keeping dense listing filters intuitive on compact mobile screens while maintaining fast filter responses across large property catalogs.',
        implementation:
            'Built composable filter controls with URL query persistence, responsive card grids, and clean loading skeletons for search transitions.',
        technologies: ['Next.js', 'React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Tailwind CSS'],
        image: '/images/portfolio/keyly-real-estate.webp',
        relatedService: {
            title: 'Software Development',
            url: '/services/software-development',
            desc: 'See how we architect searchable listing portals, SaaS platforms, and custom web backends.',
        },
        relatedSlugs: ['goexplore-resorts', 'fots-furniture'],
    },
    {
        id: 'naturae-skincare',
        slug: 'naturae-skincare',
        title: 'Naturae Skincare',
        category: 'Software Development',
        projectType: 'D2C Storefront',
        featured: true,
        imagePosition: 'center',
        tagline: 'Clean-beauty botanical skincare storefront and editorial journal platform.',
        shortDescription:
            'A modern direct-to-consumer skincare web platform combining product discovery, ingredient transparency highlights, customer stories, and an editorial routine journal.',
        overview:
            'Naturae Skincare is a clean-beauty commerce showcase designed around soft natural tones, editorial serif headings, clear ingredient value pillars, and structured storytelling from hero discovery to routine education.',
        objective:
            'Present a botanical skincare catalog and educational journal in one cohesive, calm storefront that builds customer clarity around clean ingredients and daily routines.',
        solution:
            'Designed and structured a responsive storefront pairing full-bleed editorial photography with quick product search, feature comparison lists, verified-style story modules, and an integrated routine journal.',
        features: [
            'Editorial hero banner with quick product search and guided catalog CTA',
            'Ingredient transparency & formulation differentiators showcase',
            'Structured essentials catalog with responsive product browsing',
            'Integrated skincare journal section for routines and product education',
        ],
        architecture:
            'Next.js storefront with Tailwind CSS design tokens, headless CMS-ready content models for products and journal articles, and optimized responsive media.',
        challenges:
            'Balancing soft muted editorial aesthetics with legible typography contrast and clean mobile navigation ergonomics.',
        implementation:
            'Defined disciplined color contrast pairs, reusable editorial card components, and lightweight responsive image sets across desktop and mobile.',
        technologies: ['Next.js', 'React', 'Tailwind CSS', 'Framer Motion', 'Node.js'],
        image: '/images/portfolio/naturae-skincare.webp',
        gallery: [
            {
                src: '/images/portfolio/naturae-skincare-screens.webp',
                alt: 'Naturae Skincare full multi-section desktop layout including hero, differentiators, stories, and journal',
                caption: 'Full editorial desktop storefront layout: hero, ingredient pillars, customer stories, and The Glow Journal.',
            },
        ],
        relatedService: {
            title: 'Software Development',
            url: '/services/software-development',
            desc: 'Discover how we build high-converting, accessible brand storefronts and web platforms.',
        },
        relatedSlugs: ['fots-furniture', 'globe-trekker'],
    },
    {
        id: 'goexplore-resorts',
        slug: 'goexplore-resorts',
        title: 'GoExplore Resorts',
        category: 'Software Development',
        projectType: 'Hospitality & Booking',
        featured: false,
        imagePosition: 'top',
        tagline: 'Hospitality resort reservation portal with room filters and AI property Q&A.',
        shortDescription:
            'A full-featured hospitality booking interface featuring resort media galleries, date and price room filters, nearby activity cards, and AI-assisted property Q&A search.',
        overview:
            'GoExplore Resorts is a hospitality web platform concept engineered to organize complex resort details including room categories, check-in policies, accessibility notes, payment options, and local activities into a transparent booking flow.',
        objective:
            'Reduce traveler friction when comparing suites and reading property policies by pairing structured room filters with an instant AI-powered property question search.',
        solution:
            'Built a structured property detail architecture with interactive check-in/check-out and price-range room filters, amenity tags, categorized policies, and a grounded Q&A prompt bar.',
        features: [
            'Interactive room selector with date, guest count, amenity, and price range filters',
            'AI-powered property question search for parking, policies, and amenities',
            'Photo mosaic gallery and curated nearby activities carousel',
            'Structured accessibility, check-in/check-out, and payment methods breakdown',
        ],
        architecture:
            'Next.js and React booking UI connected to structured availability APIs, PostgreSQL room inventory models, and an indexed property Q&A retrieval endpoint.',
        challenges:
            'Presenting rich hospitality metadata such as suite options, rules, and nearby excursions without creating a cluttered page hierarchy.',
        implementation:
            'Separated booking filters, room comparison cards, and operational policy grids into clean modular bands with consistent visual spacing.',
        technologies: ['Next.js', 'React', 'TypeScript', 'Node.js', 'PostgreSQL', 'AI API Integration'],
        image: '/images/portfolio/goexplore-resorts.webp',
        relatedService: {
            title: 'Software Development',
            url: '/services/software-development',
            desc: 'Learn how we engineer booking platforms, reservation workflows, and intelligent search.',
        },
        relatedSlugs: ['globe-trekker', 'travel-discovery-app'],
    },
    {
        id: 'instavision-ai',
        slug: 'instavision-ai',
        title: 'InstaVision AI',
        category: 'AI Engineering',
        projectType: 'Generative AI Studio',
        featured: false,
        imagePosition: 'center',
        tagline: 'Generative AI image creation studio designed for desktop and mobile web.',
        shortDescription:
            'An applied AI web application interface for prompt-driven image generation, featuring clean onboarding, instant gallery exploration, and responsive mobile creation flows.',
        overview:
            'InstaVision AI is an AI product interface showcase exploring how generative image tools can feel approachable, calm, and responsive across both desktop studios and mobile browsers.',
        objective:
            'Design a clean, distraction-free AI creation landing and workspace flow that communicates capabilities immediately and transitions users smoothly from prompt ideation to gallery review.',
        solution:
            'Crafted a soft luminous green-and-forest editorial interface pairing clear visual hierarchy, responsive desktop/mobile layouts, and an asynchronous generation pipeline architecture.',
        features: [
            'Responsive desktop and mobile creation workflow with unified navigation',
            'Prompt-to-image workflow architecture with job status polling',
            'Masonry visual gallery and community inspiration showcase',
            'Clear tier structure and usage-quota aware API design',
        ],
        architecture:
            'Next.js and React frontend communicating with a Python FastAPI generation queue, Redis rate limiting and job state cache, and object storage for generated media.',
        challenges:
            'Handling variable image-generation latency cleanly in the UI while protecting GPU inference endpoints against abuse.',
        implementation:
            'Designed asynchronous job states, responsive image aspect placeholders, and API rate-limit guardrails.',
        technologies: ['Next.js', 'React', 'Python', 'FastAPI', 'AI API Integration', 'Redis'],
        image: '/images/portfolio/instavision-ai.webp',
        relatedService: {
            title: 'AI Engineering',
            url: '/services/ai-engineering',
            desc: 'Explore how we design and ship production AI-powered web applications and APIs.',
        },
        relatedSlugs: ['freud-ai-wellness', 'medibot-ai'],
    },
    {
        id: 'globe-trekker',
        slug: 'globe-trekker',
        title: 'Globe Trekker',
        category: 'Software Development',
        projectType: 'Travel & Editorial',
        featured: false,
        imagePosition: 'center',
        tagline: 'Editorial adventure travel discovery and destination guide web platform.',
        shortDescription:
            'A responsive travel and expedition web showcase featuring bold display typography, mountain photography depth layering, curated destination guides, and trip-planning CTAs.',
        overview:
            'Globe Trekker is an editorial web design and frontend engineering showcase focused on expressive typography, crisp visual hierarchy, and cohesive desktop-to-mobile responsiveness for adventure travel brands.',
        objective:
            'Create a memorable, high-impact destination discovery experience that preserves typographic drama and clean usability across both wide desktop displays and mobile phones.',
        solution:
            'Implemented a layered hero layout combining oversized display lettering with cutout landscape depth, responsive mobile drawer navigation, and direct itinerary planning pathways.',
        features: [
            'Layered editorial typography and high-resolution landscape framing',
            'Cohesive desktop and mobile responsive hero composition',
            'Curated destinations, travel guides, and community navigation structure',
            'Fast static-first delivery with lightweight interactive motion',
        ],
        architecture:
            'Next.js static generation with Tailwind CSS responsive utilities, optimized WebP visual assets, and modular navigation components.',
        challenges:
            'Maintaining visual balance of oversized editorial headlines across narrow mobile screens without triggering horizontal overflow.',
        implementation:
            'Applied fluid viewport typography clamps, carefully cropped responsive imagery, and clean mobile menu controls.',
        technologies: ['Next.js', 'React', 'Tailwind CSS', 'Framer Motion'],
        image: '/images/portfolio/globe-trekker.webp',
        relatedService: {
            title: 'Software Development',
            url: '/services/software-development',
            desc: 'See how we craft refined, high-performance responsive web applications.',
        },
        relatedSlugs: ['explorer-nature', 'goexplore-resorts'],
    },
    {
        id: 'travel-discovery-app',
        slug: 'travel-discovery-app',
        title: 'Travel Discovery Mobile App',
        category: 'Mobile Apps',
        projectType: 'Travel Mobile App',
        featured: false,
        imagePosition: 'center',
        tagline: 'Destination discovery and local spot booking mobile experience.',
        shortDescription:
            'A cross-platform mobile travel application concept featuring visual destination onboarding, recommended spot grids, opening hours and entry fee cards, and instant booking flows.',
        overview:
            'Travel Discovery Mobile App is a mobile UI and product engineering showcase designed for regional tourism discovery, surfacing beaches, viewpoints, ratings, practical visiting hours, and streamlined ticket booking in a clean thumb-friendly layout.',
        objective:
            'Give travelers quick access to curated local destinations with essential on-the-ground details including exact address, opening hours, entry pricing, and saved favorites.',
        solution:
            'Structured a three-tier mobile flow spanning visual onboarding, searchable recommended destination grids, and rich detail cards with one-tap booking and favorites.',
        features: [
            'Visual onboarding screen and searchable destination discovery feed',
            'Curated recommended destinations grid with rating pills',
            'Destination detail view with location address, opening hours, and gate pricing',
            'Favorite bookmarking and streamlined mobile booking button',
        ],
        architecture:
            'Cross-platform React Native / Flutter mobile architecture backed by a REST API for destination catalogs, search indexing, and booking records.',
        challenges:
            'Keeping rich destination photography, practical logistics text, and clear booking CTAs comfortable on compact mobile screens.',
        implementation:
            'Used card-overlay badges, clear typographic hierarchy for logistics details, and thumb-reachable primary actions.',
        technologies: ['React Native', 'TypeScript', 'Node.js', 'REST API', 'PostgreSQL'],
        image: '/images/portfolio/travel-discovery-app.webp',
        relatedService: {
            title: 'Software Development',
            url: '/services/software-development',
            desc: 'Explore our mobile and full-stack product development capabilities.',
        },
        relatedSlugs: ['caremade-telehealth', 'goexplore-resorts'],
    },
    {
        id: 'caremade-telehealth',
        slug: 'caremade-telehealth',
        title: 'CareMade Telehealth App',
        category: 'Mobile Apps',
        projectType: 'Healthcare Mobile App',
        featured: true,
        imagePosition: 'center',
        tagline: 'Doctor discovery, symptom tagging, and appointment scheduling mobile app.',
        shortDescription:
            'A healthcare mobile application showcase enabling patients to browse medical specialists, pick real-time appointment slots, tag quick symptoms, and book consultations effortlessly.',
        overview:
            'CareMade Telehealth App is a healthcare product design and mobile architecture showcase built to simplify outpatient appointment scheduling with calm visual clarity, accessible typography, and intuitive slot selection.',
        objective:
            'Streamline the journey from finding an available specialist to confirming an appointment slot and sharing preliminary symptoms ahead of the consultation.',
        solution:
            'Designed a clean mobile flow combining specialty category shortcuts (Check-up, Cardiology, Dental, Neurology), interactive date and time-slot selectors, and quick-tap symptom chips.',
        features: [
            'Specialty quick-filter tabs across GP, Cardiology, Neurology, and Dental',
            'Interactive calendar day strip and selectable appointment time slots',
            'Quick-select symptom tags alongside free-text symptom notes',
            'Clean patient home dashboard with bottom tab navigation',
        ],
        architecture:
            'Mobile frontend paired with a secure Node.js or Python FastAPI scheduling service, relational PostgreSQL appointment locking, and role-based access control.',
        challenges:
            'Preventing double-booked time slots while keeping the scheduling flow fast and reassuring for patients on mobile devices.',
        implementation:
            'Modeled atomic slot reservation APIs, clear visual selection states, and accessible touch targets across every booking step.',
        technologies: ['React Native', 'TypeScript', 'Node.js', 'PostgreSQL', 'REST API'],
        image: '/images/portfolio/caremade-telehealth.webp',
        relatedService: {
            title: 'Software Development',
            url: '/services/software-development',
            desc: 'See how we engineer reliable healthcare web and mobile software workflows.',
        },
        relatedSlugs: ['freud-ai-wellness', 'medibot-ai'],
    },
    {
        id: 'freud-ai-wellness',
        slug: 'freud-ai-wellness',
        title: 'Freud AI Companion',
        category: 'AI Engineering',
        projectType: 'AI Wellness Assistant',
        featured: true,
        imagePosition: 'center',
        tagline: 'Conversational AI mental wellness mobile app and multi-topic dashboard.',
        shortDescription:
            'An AI companion application and web dashboard concept combining empathetic guided chat, voice message playback, structured wellness topics, and direct specialist contact referrals.',
        overview:
            'Freud AI Companion is a conversational AI product showcase exploring warm, approachable UX for mental wellness journaling, topic-organized chat histories, audio interaction support, and transparent escalation cards connecting users to licensed professionals.',
        objective:
            'Design a supportive conversational assistant interface that organizes multi-session topics cleanly while making professional clinician handoffs immediate and prominent.',
        solution:
            'Paired a mobile conversational interface supporting text and voice notes with a synchronized topic-management dashboard and structured specialist referral action chips.',
        features: [
            'Multi-topic conversation organizer across mobile and tablet/web dashboards',
            'Guided AI chat stream with inline clinician contact and location referral cards',
            'Voice note recording and waveform playback controls inside chat threads',
            'Clear session archiving, search, and privacy-focused data boundaries',
        ],
        architecture:
            'Cross-platform mobile and web React interfaces backed by an LLM orchestration API, speech-to-text transcription pipeline, and encrypted conversation storage.',
        challenges:
            'Enforcing strict safety guardrails and reliable professional escalation triggers inside sensitive wellness conversations.',
        implementation:
            'Structured deterministic crisis-escalation pathways, scoped prompt boundaries, and clean human-specialist contact cards.',
        technologies: ['React Native', 'Next.js', 'Python', 'FastAPI', 'Large Language Models', 'PostgreSQL'],
        image: '/images/portfolio/freud-ai-wellness.webp',
        relatedService: {
            title: 'AI Engineering',
            url: '/services/ai-engineering',
            desc: 'Explore how we architect safe, grounded AI assistants and conversational software.',
        },
        relatedSlugs: ['medibot-ai', 'caremade-telehealth'],
    },
    {
        id: 'medibot-ai',
        slug: 'medibot-ai',
        title: 'MediBot AI',
        category: 'AI Engineering',
        projectType: 'Healthcare AI System',
        featured: false,
        imagePosition: 'top',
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
        relatedSlugs: ['freud-ai-wellness', 'autosupport'],
    },
    {
        id: 'explorer-nature',
        slug: 'explorer-nature',
        title: 'Explorer Nature',
        category: 'Software Development',
        projectType: 'Travel Web Platform',
        featured: false,
        imagePosition: 'top',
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
        relatedSlugs: ['globe-trekker', 'goexplore-resorts'],
    },
    {
        id: 'autosupport',
        slug: 'autosupport',
        title: 'AutoSupport',
        category: 'AI Automation',
        projectType: 'Support Automation',
        featured: false,
        imagePosition: 'top',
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
        projectType: 'Digital Marketplace',
        featured: false,
        imagePosition: 'top',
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
        relatedSlugs: ['fots-furniture', 'smartsync'],
    },
    {
        id: 'smartsync',
        slug: 'smartsync',
        title: 'SmartSync',
        category: 'Cloud & Systems',
        projectType: 'IoT Telemetry Platform',
        featured: false,
        imagePosition: 'top',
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
        projectType: 'Interactive 3D Web',
        featured: false,
        imagePosition: 'top',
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
        relatedSlugs: ['globe-trekker', 'fots-furniture'],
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
