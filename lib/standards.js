/**
 * Single source of truth for Codiora Tech Engineering Standards.
 * First 3 cards highlight core disciplines on the Homepage; all 6 appear
 * with full verification checklists on /standards.
 */

export const ENGINEERING_STANDARDS = [
    {
        step: '01',
        slug: 'software-engineering',
        statement:
            'Every platform starts with clean data models, modular architecture, and readable TypeScript or JavaScript, so your systems remain fast, maintainable, and ready to scale long after launch.',
        owner: 'Software Engineering',
        role: 'Full-Stack & SaaS Architecture',
        iconKey: 'code',
        rating: 5,
        checklist: [
            'Normalized database schemas with clear relational boundaries and migrations',
            'Modular React, Next.js, Node.js, and Python FastAPI codebases with zero dead code',
            'Peer-reviewed pull requests with consistent linting and formatting gates',
            'Clean API contracts with explicit request validation and predictable error codes',
        ],
    },
    {
        step: '02',
        slug: 'applied-ai-automation',
        statement:
            'We integrate LLMs, RAG retrieval pipelines, and workflow agents where they genuinely remove bottlenecks, backed by strict schema validation, clear fallbacks, and transparent human oversight.',
        owner: 'Applied AI & Automation',
        role: 'Intelligent Systems & Workflows',
        iconKey: 'cpu',
        rating: 5,
        checklist: [
            'Retrieval-Augmented Generation grounded strictly in verified client knowledge',
            'Structured JSON output validation, prompt-injection guards, and safe fallbacks',
            'Human-in-the-loop review checkpoints for sensitive business operations',
            'Right-sized model selection balancing response quality, latency, and API cost',
        ],
    },
    {
        step: '03',
        slug: 'cloud-devops',
        statement:
            'Server-side input validation, rate limiting, reproducible Docker builds, security headers, and full source-code ownership are engineered as standard defaults across every production release.',
        owner: 'Cloud & DevOps',
        role: 'Infrastructure & Security Engineering',
        iconKey: 'cloud',
        rating: 5,
        checklist: [
            'Multi-stage Docker builds and repeatable CI/CD checks on every release',
            'Redis-backed API rate limiting, strict Content-Security-Policy, and HSTS headers',
            'Server-side secret isolation via environment variables with zero client leaks',
            'Automated database backups, health checks, and actionable error logging',
        ],
    },
    {
        step: '04',
        slug: 'product-design-qa',
        statement:
            'We pair thoughtful UI architecture with WCAG-conscious accessibility, zero-overflow mobile layouts, and automated smoke checks so every release feels crisp across every screen size.',
        owner: 'Product Design & QA',
        role: 'Interface Systems & Verification',
        iconKey: 'design',
        rating: 5,
        checklist: [
            'Responsive layouts tested from 320px compact mobile screens up to 1920px desktops',
            'Semantic HTML, visible keyboard focus rings, and WCAG 2.1 AA contrast compliance',
            'Automated Playwright smoke suites verifying routing, forms, and zero console errors',
            'Prefers-reduced-motion support and lightweight asset loading for Core Web Vitals',
        ],
    },
    {
        step: '05',
        slug: 'security-confidentiality',
        statement:
            'Client intellectual property, proprietary business logic, and AI datasets stay strictly protected under Mutual NDA, least-privilege access rules, and isolated private repositories.',
        owner: 'Security & Privacy',
        role: 'Confidentiality & Data Protection',
        iconKey: 'shield',
        rating: 5,
        checklist: [
            'Mutual Non-Disclosure Agreement available prior to technical scoping or code access',
            'Zero training of public third-party AI models on proprietary client data',
            'Role-based repository permissions and credential revocation at handover',
            'Clean separation of staging and production secrets and database environments',
        ],
    },
    {
        step: '06',
        slug: 'documentation-ownership',
        statement:
            'You never inherit a black box. Every engagement concludes with full repository ownership, clear architecture documentation, environment checklists, and zero vendor lock-in.',
        owner: 'Documentation & Handover',
        role: 'Transparency & Full Ownership',
        iconKey: 'file',
        rating: 5,
        checklist: [
            '100% client ownership of custom source code, cloud accounts, and infrastructure',
            'Written setup guides, API endpoint references, and deployment runbooks',
            'Complete environment variable inventories without exposing secret values',
            'Structured engineering walkthroughs for smooth internal team onboarding',
        ],
    },
];
