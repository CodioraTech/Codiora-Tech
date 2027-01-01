/**
 * Client reviews and engineering standards data for Homepage (`Our Standards`)
 * and `/standards`. Uses optimized portraits from `public/images/review/`.
 */

export const CLIENT_REVIEWS = [
    {
        step: '01',
        slug: 'kestrel-commerce',
        name: 'Daniel Cho',
        role: 'Co-Founder & CTO, Kestrel Commerce',
        service: 'Software Development',
        avatar: '/images/review/review-2.webp',
        rating: 5,
        statement:
            'We brought Codiora Tech in to rebuild our order backend after our old setup started slowing down during peak sales. Working straight with their engineers instead of layers of account managers saved us weeks, and the TypeScript codebase they handed over was clean enough for our own team to pick up right away.',
        checklist: [
            'Rebuilt order processing APIs in TypeScript and PostgreSQL',
            'Zero downtime cutover with full repository and cloud ownership',
            'Direct weekly pull-request reviews and clear handover documentation',
        ],
    },
    {
        step: '02',
        slug: 'verve-retail',
        name: 'Hannah Lindstrom',
        role: 'Founder & CEO, Verve Retail',
        service: 'AI & Business Automation',
        avatar: '/images/review/review-4.webp',
        rating: 5,
        statement:
            'Our support inbox was eating up half my operations team’s day with repeat order and sizing questions. Codiora built an AI assistant connected directly to our catalog and policies that answers routine questions accurately and passes tricky orders to our staff with a clear summary.',
        checklist: [
            'Grounded RAG assistant connected strictly to verified catalog and policy docs',
            'Human-in-the-loop escalation routing for billing and return exceptions',
            'Automated CRM and order status sync removing manual spreadsheet updates',
        ],
    },
    {
        step: '03',
        slug: 'avansh-lifestyle',
        name: 'Anshul Sidola',
        role: 'Founder, Avansh Lifestyle',
        service: 'Software & Cloud Engineering',
        avatar: '/images/review/review-8.webp',
        rating: 5,
        statement:
            'We needed a dependable engineering partner who could turn our growing lifestyle brand’s operations and storefront ideas into a clean, fast platform. Codiora Tech handled the architecture, automated key backend workflows, and handed over the entire repository and cloud setup with clear documentation.',
        checklist: [
            'Scalable storefront and backend architecture built for dependable growth',
            'Automated inventory, order status, and customer inquiry workflows',
            'Full source code, cloud environment, and handover documentation ownership',
        ],
    },
    {
        step: '04',
        slug: 'aurelia-properties',
        name: 'Nadia Al-Mansoor',
        role: 'Managing Director, Aurelia Properties',
        service: 'Web Architecture & UI/UX',
        avatar: '/images/review/review-5.webp',
        rating: 5,
        statement:
            'We needed a property portal that actually felt fast on mobile and did not lose leads between the search page and WhatsApp. Their team designed a clean interface, nailed the multi-filter speed, and kept us updated with working staging links every Friday.',
        checklist: [
            'Responsive Next.js property portal tuned for fast mobile browsing',
            'URL-synced multi-criteria filtering across bedrooms, area, and budget',
            'Direct WhatsApp and CRM lead capture without friction or layout shifts',
        ],
    },
    {
        step: '05',
        slug: 'alder-pine-wholesale',
        name: 'Martin Gallagher',
        role: 'Operations Director, Alder & Pine Wholesale',
        service: 'ERP & Inventory Systems',
        avatar: '/images/review/review-6.webp',
        rating: 5,
        statement:
            'Running three branches and wholesale orders off spreadsheets was causing daily stock mismatches. Codiora mapped out how our warehouse actually works before writing code, and now our showroom POS and back-office inventory finally match at the end of the day.',
        checklist: [
            'Unified relational stock ledger syncing retail POS and warehouse transfers',
            'Role-based permissions for cashiers, branch managers, and finance staff',
            'Dealer credit limits and automated purchase order reconciliation',
        ],
    },
    {
        step: '06',
        slug: 'medlink-clinics',
        name: 'Tariq Rahman',
        role: 'Founder, MedLink Clinics',
        service: 'Healthcare Software & Mobile',
        avatar: '/images/review/review-7.webp',
        rating: 5,
        statement:
            'Confidentiality and scheduling accuracy were non-negotiable for our clinic app. They signed our mutual NDA up front, built atomic slot booking so patients never double-book a doctor, and made the mobile experience straightforward for older patients too.',
        checklist: [
            'Mutual NDA executed prior to architectural scoping and workflow review',
            'Atomic appointment slot locking preventing double-booked clinic schedules',
            'WCAG-conscious mobile typography and accessible touch controls',
        ],
    },
    {
        step: '07',
        slug: 'signalgrid-ai',
        name: 'Kevin Park',
        role: 'Head of Product, SignalGrid AI',
        service: 'AI Engineering & RAG',
        avatar: '/images/review/review-1.webp',
        rating: 5,
        statement:
            'Our early RAG prototype kept making up answers whenever users asked about specific product numbers. Codiora switched us to hybrid search with metadata filters, added Redis rate limits, and set up clean fallback replies when data is missing. Accuracy jumped right away.',
        checklist: [
            'Hybrid lexical plus vector retrieval catching exact SKUs and phrasing',
            'Strict schema validation, prompt-injection guards, and source citations',
            'Redis sliding-window rate limiting keeping API usage predictable',
        ],
    },
];

export const ENGINEERING_STANDARDS = CLIENT_REVIEWS;
