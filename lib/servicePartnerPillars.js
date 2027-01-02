import { getWhyPartnerMedia } from '@/lib/serviceDetailMedia';

/**
 * Unique, service-specific "Choose Codiora Tech as your <Service> Partner"
 * carousel slides so every core and specialized service explains concretely
 * why clients choose Codiora Tech for that exact discipline.
 * All image paths are verified local assets inside `public/images/`.
 */

export const SERVICE_PARTNER_PILLARS = {
    'custom-software-development': [
        {
            title: 'Built Directly by Product Engineers',
            image: '/images/why/why.webp',
            alt: 'Engineers collaborating directly with clients on software specs',
            points: [
                'Work straight with the engineers shaping your architecture, with zero account-manager translation gaps.',
                'Written technical specs and milestone staging demos keep scope predictable from discovery through release.',
                'Clean TypeScript, React, Next.js, Node.js, and PostgreSQL foundations your internal team can extend comfortably.',
            ],
        },
        {
            title: 'Zero Vendor Lock-In & Clean Ownership',
            image: '/images/blog/custom-web-application-development.webp',
            alt: 'Modular web application interface transitioning to clean modern architecture',
            points: [
                'Modular component boundaries and versioned APIs prevent costly future rewrites as features expand.',
                'Every database schema, environment checklist, and automated build check is documented clearly.',
                '100% source code, Git repository, and cloud configuration ownership transfers cleanly to you.',
            ],
        },
        {
            title: 'Production Security & Responsive Polish',
            image: '/images/services/web-architecture-frontend-engineering-v2.webp',
            imageFit: 'cover',
            imageBg: '#f2f2f2',
            alt: 'Architectural blueprint concept sketch representing structured design and engineering',
            points: [
                'Server-side validation, hardened HTTP headers, and role-scoped authorization built in before launch.',
                'Responsive layouts tested across mobile phones, tablets, laptops, and desktop monitors.',
                'Accessibility-conscious contrast and semantic HTML baked into every reusable UI component.',
            ],
        },
    ],
    'applied-ai-engineering': [
        {
            title: 'Honest Model Strategy, Not Hype',
            image: '/images/services/applied-ai-engineering.webp',
            imageFit: 'cover',
            imageBg: '#030d23',
            alt: 'Engineer operating a tablet alongside an illuminated robotic arm representing applied AI engineering',
            points: [
                'We advise candidly when prompt engineering or RAG beats expensive custom model training.',
                'Pilot prototypes are validated against real company queries and edge cases before full rollout.',
                'Clear separation between deterministic business rules and probabilistic AI outputs keeps results reliable.',
            ],
        },
        {
            title: 'Source-Grounded Answers & Guardrails',
            image: '/images/blog/industry-digital-platforms.webp',
            alt: 'Intelligent digital systems and data dashboards',
            points: [
                'RAG pipelines cite vetted domain documents and refuse politely whenever verified context is missing.',
                'Strict prompt-injection separation keeps system instructions isolated from untrusted user messages.',
                'Escalation triggers route sensitive, legal, or uncertain cases cleanly to human specialists.',
            ],
        },
        {
            title: 'Cost-Controlled, Server-Side AI APIs',
            image: '/images/services/devops-cloud-operations-v2.webp',
            imageFit: 'cover',
            imageBg: '#020612',
            alt: 'Engineer typing beneath holographic DevOps workflow and deployment overlays',
            points: [
                'LLM credentials remain strictly server-side with zero exposure inside client browser bundles.',
                'Redis sliding-window rate limits, token caps, and request timeouts guard against cost spikes.',
                'Containerized Python FastAPI inference services integrate seamlessly into your existing web stack.',
            ],
        },
    ],
    'business-automation': [
        {
            title: 'Automate Real Bottlenecks Safely',
            image: '/images/blog/ai-business-process-automation.webp',
            alt: 'Connected CRM, invoice, and AI workflow automation workspace',
            points: [
                'We map repetitive handoffs across CRMs, ERPs, support inboxes, and spreadsheets before building.',
                'Deterministic validations run financial and state logic in code, leaving only unstructured steps to AI.',
                'Idempotent webhook and queue handlers prevent duplicate records or missed updates during retries.',
            ],
        },
        {
            title: 'Human-in-the-Loop Operational Control',
            image: '/images/blog/erp-pos-cloud-retail-systems.webp',
            alt: 'Unified retail ERP, POS, and operational workflow diagram',
            points: [
                'High-impact actions such as refunds, outbound notices, or approvals wait inside clear staff review queues.',
                'Escalated items include concise structured summaries so operators act fast without re-reading threads.',
                'Audit-friendly run logs capture every trigger, decision, and downstream API response transparently.',
            ],
        },
        {
            title: 'Built to Evolve With Your Tool Stack',
            image: '/images/why/why.webp',
            alt: 'Operations team and engineers reviewing automated workflow design',
            points: [
                'Modular connector adapters let you swap CRM, email, or payment vendors without tearing down core logic.',
                'Staged shadow runs verify accuracy on real workflows before switching live automation on.',
                'Clear failure alerts notify your team immediately whenever a third-party endpoint changes or stalls.',
            ],
        },
    ],
    'data-cloud-infrastructure': [
        {
            title: 'Repeatable Releases, Zero Guesswork',
            image: '/images/services/devops-cloud-operations-v2.webp',
            imageFit: 'cover',
            imageBg: '#020612',
            alt: 'Engineer typing beneath holographic DevOps workflow and deployment overlays',
            points: [
                'Dockerized environments eliminate drift between local machines, staging previews, and production.',
                'Automated CI/CD pipelines verify builds, lint checks, and smoke tests before every release.',
                'Clear rollback procedures keep production updates calm even during busy traffic windows.',
            ],
        },
        {
            title: 'Clean, Query-Fast Data Foundations',
            image: '/images/services/data-cloud-infrastructure.webp',
            imageFit: 'contain',
            imageBg: '#FFFFFF',
            alt: 'Cloud big data, fog layer, IoT/M2M, and cybersecurity architecture diagram',
            points: [
                'Schema-validated ETL pipelines quarantine malformed records cleanly instead of corrupting dashboards.',
                'Composite PostgreSQL indexes and Redis caching keep heavy reporting and catalog reads responsive.',
                'Tested backup and restoration routines ensure operational data stays recoverable.',
            ],
        },
        {
            title: 'Security Hygiene Built Into Infra',
            image: '/images/blog/custom-web-application-development.webp',
            alt: 'Security-hardened web and cloud deployment workflow',
            points: [
                'Least-privilege credentials, encrypted TLS transport, and strict CSP headers configured cleanly.',
                'Zero hard-coded secrets across repositories, with documented environment variable checklists.',
                'Concise operational runbooks allow your own team to manage hosting confidently after handover.',
            ],
        },
    ],
    'enterprise-apps': [
        {
            title: 'Multi-Tenant Boundaries Done Right',
            image: '/images/blog/erp-pos-cloud-retail-systems.webp',
            alt: 'Multi-store enterprise SaaS and ERP platform architecture',
            points: [
                'Clean tenant isolation, organization workspaces, and role-based access control from day one.',
                'Server-side authorization enforced on every API route and database query.',
                'Structured audit logs give enterprise buyers visibility into key account and data actions.',
            ],
        },
        {
            title: 'Dashboards Built for Real Decisions',
            image: '/images/blog/industry-digital-platforms.webp',
            alt: 'Executive analytics and industry dashboard layouts',
            points: [
                'Fast filterable tables, clean empty states, and URL-synced search views keep ops teams productive.',
                'PostgreSQL indexing and Redis caching keep reporting snappy as historical datasets grow.',
                'Accessible keyboard navigation and crisp mobile responsiveness across tablet and desktop.',
            ],
        },
        {
            title: 'Handover Ready for Internal Teams',
            image: '/images/why/why.webp',
            alt: 'Engineering handover and architecture walkthrough session',
            points: [
                'Well-typed modular codebase structured so your engineers can onboard and add modules rapidly.',
                'Clean billing webhook adapters and integration contracts separated from core UI components.',
                '100% repository and infrastructure ownership transferred with full documentation.',
            ],
        },
    ],
    'web-architecture': [
        {
            title: 'Fast, Static-First Rendering',
            image: '/images/blog/custom-web-application-development.webp',
            alt: 'High-speed modern web application layout upgrade',
            points: [
                'Next.js and React rendering strategies tuned per page for fast initial paint and clean SEO indexing.',
                'Optimized WebP/AVIF imagery with pre-reserved aspect ratios eliminating Cumulative Layout Shift.',
                'Code-split interactive modules keep JavaScript bundles lean across mobile networks.',
            ],
        },
        {
            title: 'Reusable Design Systems in Code',
            image: '/images/services/product-design-uiux-systems.webp',
            imageFit: 'contain',
            imageBg: '#FFFFFF',
            alt: 'UX and UI design systems diagram covering research, wireframes, typography, layouts, and styleguides',
            points: [
                'Semantic design tokens and composable React components accelerate future landing and product pages.',
                'Consistent typography, spacing, and focus-ring states verified across 320px to 1920px viewports.',
                'WCAG-conscious color contrast and landmark semantics built right into the component kit.',
            ],
        },
        {
            title: 'Clean API-First Integrations',
            image: '/images/services/web-architecture-frontend-engineering-v2.webp',
            imageFit: 'cover',
            imageBg: '#f2f2f2',
            alt: 'Architectural blueprint concept sketch representing structured design and engineering',
            points: [
                'Typed REST and GraphQL clients separate UI presentation cleanly from backend data changes.',
                'Graceful loading skeletons, retry paths, and clear inline validation messages on every form.',
                'Maintainable repository structure with zero hidden framework lock-in.',
            ],
        },
    ],
    'web-scraping': [
        {
            title: 'Authorized, Resilient Data Pipelines',
            image: '/images/blog/ai-business-process-automation.webp',
            alt: 'Automated ETL and data integration workflow',
            points: [
                'We prioritize official APIs, authorized feeds, and compliant ingestion patterns built to last.',
                'Scheduled background workers run idempotently so reruns never create duplicate database rows.',
                'Schema validation catches structural shifts early and isolates bad rows inside dead-letter logs.',
            ],
        },
        {
            title: 'Clean, Deduplicated Records',
            image: '/images/services/enterprise-data-automation-integration.webp',
            imageFit: 'contain',
            imageBg: '#FFFFFF',
            alt: 'Enterprise data automation and integration isometric illustration with servers and analytics teams',
            points: [
                'Automated normalization standardizes dates, currencies, phones, and categories before loading.',
                'Deduplication rules merge overlapping records safely while keeping source provenance intact.',
                'Structured outputs push cleanly into PostgreSQL, MongoDB, CRMs, or BI reporting tables.',
            ],
        },
        {
            title: 'Observable Pipeline Operations',
            image: '/images/services/devops-cloud-operations-v2.webp',
            imageFit: 'cover',
            imageBg: '#020612',
            alt: 'Engineer typing beneath holographic DevOps workflow and deployment overlays',
            points: [
                'Run logs track freshness, record counts, and retry outcomes so silent failures are eliminated.',
                'Dockerized worker packaging keeps execution reproducible across dev, staging, and cloud hosts.',
                'Clear backfill scripts allow rapid recovery whenever upstream feeds update retroactively.',
            ],
        },
    ],
    'devops-cloud': [
        {
            title: 'Calm, Automated Deployments',
            image: '/images/services/devops-cloud-operations-v2.webp',
            imageFit: 'cover',
            imageBg: '#020612',
            alt: 'Engineer typing beneath holographic DevOps workflow and deployment overlays',
            points: [
                'GitHub Actions and container builds verify linting, compilation, and smoke checks before shipping.',
                'Staging previews mirror production configs so regressions surface well before users see them.',
                'Documented rollback steps remove stress from critical production updates.',
            ],
        },
        {
            title: 'Right-Sized Cloud Architecture',
            image: '/images/services/data-cloud-infrastructure.webp',
            imageFit: 'contain',
            imageBg: '#FFFFFF',
            alt: 'Cloud big data, fog layer, IoT/M2M, and cybersecurity architecture diagram',
            points: [
                'Practical AWS, Vercel, and Linux setups matched to real workload needs without over-engineering.',
                'Lean multi-stage Docker images speed up deployments and reduce unnecessary hosting overhead.',
                'Structured environment separation isolates development, staging, and production cleanly.',
            ],
        },
        {
            title: 'Hardened Ops & Clear Visibility',
            image: '/images/why/why.webp',
            alt: 'Engineers reviewing monitoring dashboards and runbooks',
            points: [
                'Least-privilege secrets, TLS enforcement, health probes, and automated backup checks in place.',
                'Concise logging surfaces latency and error spikes quickly without exposing sensitive PII.',
                'Full ownership of cloud accounts, IaC files, and runbooks stays with your team.',
            ],
        },
    ],
    'mobile-innovation': [
        {
            title: 'Shared APIs, Lower Maintenance',
            image: '/images/services/mobile-application-engineering.webp',
            imageFit: 'contain',
            imageBg: '#030d23',
            alt: 'Cross-platform mobile application engineering showing iOS UI, Android UI, and Flutter build pipeline',
            points: [
                'Cross-platform engineering shares domain logic, types, and backend APIs cleanly across iOS and Android.',
                'Lean paginated endpoints keep mobile feeds responsive even on slower cellular connections.',
                'Consistent authentication and sync contracts tie mobile apps straight to your web platform.',
            ],
        },
        {
            title: 'Thumb-Friendly Mobile Ergonomics',
            image: '/images/services/product-design-uiux-systems.webp',
            imageFit: 'contain',
            imageBg: '#FFFFFF',
            alt: 'UX and UI design systems diagram covering research, wireframes, typography, layouts, and styleguides',
            points: [
                'Accessible touch targets, clear bottom navigation, and crisp typography tuned for daily mobile use.',
                'Thoughtful loading skeletons, offline placeholders, and clear retry actions prevent blank screens.',
                'Atomic booking and form flows prevent accidental duplicate submissions on spotty connections.',
            ],
        },
        {
            title: 'Smooth Cross-Device Releases',
            image: '/images/why/why.webp',
            alt: 'Team reviewing mobile builds across phone viewports',
            points: [
                'Responsive layouts checked across compact Android screens, modern iPhones, and tablets.',
                'Clean repository layout and build docs streamline ongoing store updates for your team.',
                'Zero hard-coded private API keys inside client-side mobile bundles.',
            ],
        },
    ],
    'immersive-ui-ux': [
        {
            title: 'Design That Translates Cleanly to Code',
            image: '/images/services/product-design-uiux-systems.webp',
            imageFit: 'contain',
            imageBg: '#FFFFFF',
            alt: 'UX and UI design systems diagram covering research, wireframes, typography, layouts, and styleguides',
            points: [
                'Our designers work directly beside frontend engineers so spacing, grids, and states match in production.',
                'Tokenized colors, typography scales, and reusable cards prevent visual drift as your product grows.',
                'Clarity-first layouts simplify complex SaaS, AI, and commerce workflows for real users.',
            ],
        },
        {
            title: 'Accessibility & Contrast Built In',
            image: '/images/blog/custom-web-application-development.webp',
            alt: 'Clean high-contrast modern web interface upgrade',
            points: [
                'Practical WCAG color contrast, readable line measures, and clear keyboard focus indicators.',
                'Thoughtful hover, loading, empty, and error states designed alongside every happy path.',
                'Motion choreography respects prefers-reduced-motion so experiences feel calm for everyone.',
            ],
        },
        {
            title: 'Mobile-First Visual Rhythm',
            image: '/images/services/mobile-application-engineering.webp',
            imageFit: 'contain',
            imageBg: '#030d23',
            alt: 'Cross-platform mobile application engineering showing iOS UI, Android UI, and Flutter build pipeline',
            points: [
                'Every layout is composed purposefully for phones and tablets rather than shrinking desktop grids.',
                'Generous whitespace and restrained decoration keep attention sharply on your core message.',
                'Iterative prototype reviews lock direction early before full frontend implementation starts.',
            ],
        },
    ],
    'growth-marketing': [
        {
            title: 'SEO Engineered Into the Codebase',
            image: '/images/blog/industry-digital-platforms.webp',
            alt: 'Technical SEO architecture and organic analytics overview',
            points: [
                'Clean URL hierarchy, automated XML sitemaps, robots rules, and conflict-free canonical tags.',
                'Verified Schema.org JSON-LD (Organization, Service, Article, BreadcrumbList) with zero fabricated ratings.',
                'Semantic heading levels and descriptive image alt text applied consistently across templates.',
            ],
        },
        {
            title: 'Core Web Vitals & Speed Discipline',
            image: '/images/blog/custom-web-application-development.webp',
            alt: 'Performance-optimized web page rendering cleanly',
            points: [
                'Modern WebP/AVIF asset pipelines, deferred scripts, and font loading tuned for fast LCP.',
                'Pre-sized media containers eliminate layout shifts across both desktop and mobile viewports.',
                'Playwright and Lighthouse audits catch regressions early before new pages go live.',
            ],
        },
        {
            title: 'Clearer Paths From Search to Inquiry',
            image: '/images/why/why.webp',
            alt: 'Team reviewing search visibility and conversion usability',
            points: [
                'Intent-matched internal linking connects educational insights cleanly to relevant service pages.',
                'Streamlined contact forms and clear CTAs remove friction without distracting popups.',
                'Honest, consent-gated analytics readiness keeps tracking clean and privacy-conscious.',
            ],
        },
    ],
};

export function getServicePartnerPillars(slug) {
    const base = SERVICE_PARTNER_PILLARS[slug] || SERVICE_PARTNER_PILLARS['custom-software-development'];
    return base.map((pillar) => {
        const media = getWhyPartnerMedia(slug, pillar.title);
        if (!media) return pillar;
        return {
            ...pillar,
            image: media.src,
            imageFit: media.fit,
            imageBg: media.bg,
        };
    });
}
