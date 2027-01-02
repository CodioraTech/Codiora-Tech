import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
    ArrowRight,
    CheckCircle2,
    ChevronDown,
    CloudUpload,
    Code2,
    Compass,
    Cpu,
    FileText,
    LayoutGrid,
    Lock,
    RefreshCw,
    ShieldCheck,
} from 'lucide-react';
import SEO from '@/components/SEO';
import PageHeader from '@/components/ui/PageHeader';
import SectionHeader from '@/components/ui/SectionHeader';
import Button from '@/components/ui/Button';
import CtaSection from '@/components/ui/CtaSection';
import {
    ScrollReveal,
    StaggerContainer,
    StaggerItem,
} from '@/components/ui/MotionPrimitives';

const PROCESS_METRICS = [
    { value: '08', label: 'Defined Stages From Idea to Scale' },
    { value: '04', label: 'Quality Gates Before Every Launch' },
    { value: 'Weekly', label: 'Live Staging Previews' },
    { value: '100%', label: 'Client Code & IP Ownership' },
];

const PHASE_FILTERS = ['All Stages', 'Strategy', 'Design & Build', 'Verify & Launch'];

const LIFECYCLE_STAGES = [
    {
        id: '01',
        phase: 'Strategy',
        filterGroup: 'Strategy',
        title: 'Discovery',
        icon: Compass,
        summary:
            'We map your business goals, user workflows, and existing technical constraints before a single line of code is written.',
        activities: [
            'Stakeholder scoping focused on business priorities and real bottlenecks',
            'Audit of existing repositories, APIs, databases, and connected tools',
            'Risk mapping across security, compliance, and integration boundaries',
        ],
        deliverables: [
            'Discovery & Problem Definition Brief',
            'Technical Constraints & Risk Notes',
            'Prioritized Feature Outline',
        ],
        checkpoint:
            'Shared written alignment on scope, core flows, and priorities before architecture begins.',
    },
    {
        id: '02',
        phase: 'Strategy',
        filterGroup: 'Strategy',
        title: 'Planning & Architecture',
        icon: FileText,
        summary:
            'We turn product goals into a concrete system blueprint, realistic milestone plan, and right sized technology stack.',
        activities: [
            'Relational schema design and clean REST or GraphQL API contracts',
            'Framework, hosting, database, and AI or automation fit decisions',
            'Breakdown into reviewable milestones with clear acceptance criteria',
        ],
        deliverables: [
            'System Architecture Blueprint',
            'Milestone & Scope Roadmap',
            'Stack & Integration Specification',
        ],
        checkpoint:
            'Approved technical blueprint and milestone sequence with transparent assumptions.',
    },
    {
        id: '03',
        phase: 'Design',
        filterGroup: 'Design & Build',
        title: 'Interface & System Design',
        icon: LayoutGrid,
        summary:
            'We craft clean user journeys, responsive layouts, and reusable component tokens tailored for both desktop and mobile.',
        activities: [
            'Streamlining key flows to remove friction and unnecessary steps',
            'Defining typography, color contrast, spacing, and UI component rules',
            'Validating mobile ergonomics and keyboard accessibility early',
        ],
        deliverables: [
            'User Flows & Structural Wireframes',
            'Responsive Component Design System',
            'Interactive Review Screens',
        ],
        checkpoint:
            'Visual and interaction approval across primary desktop and mobile screens.',
    },
    {
        id: '04',
        phase: 'Build',
        filterGroup: 'Design & Build',
        title: 'Full Stack Development',
        icon: Code2,
        summary:
            'We engineer modular frontend interfaces, validated backend APIs, and clean data layers in transparent weekly slices.',
        activities: [
            'Responsive web engineering with React, Next.js, and Tailwind CSS',
            'Backend APIs and services in Node.js, NestJS, or Python FastAPI',
            'Readable pull requests, peer reviews, and live staging deployments',
        ],
        deliverables: [
            'Version Controlled Production Codebase',
            'Live Staging Preview Environments',
            'API & Environment Documentation',
        ],
        checkpoint:
            'Working software deployed to staging every week for hands on stakeholder review.',
    },
    {
        id: '05',
        phase: 'Build',
        filterGroup: 'Design & Build',
        title: 'AI & Automation Integration',
        icon: Cpu,
        summary:
            'When AI fits the problem, we integrate grounded models, RAG retrieval, task agents, and safe human approval loops.',
        activities: [
            'Selecting API models, hybrid RAG pipelines, or deterministic rules',
            'Adding structured output checks, rate limits, and prompt guardrails',
            'Validating edge cases, latency budgets, and graceful fallback replies',
        ],
        deliverables: [
            'Source Grounded AI & Retrieval Flows',
            'Rate Limiting & Fallback Safeguards',
            'Prompt & Model Configuration Notes',
        ],
        checkpoint:
            'Verified AI quality against realistic prompts, failure modes, and safety boundaries.',
    },
    {
        id: '06',
        phase: 'Verify',
        filterGroup: 'Verify & Launch',
        title: 'Quality Assurance & Security',
        icon: ShieldCheck,
        summary:
            'Every build passes functional testing, multi viewport checks, accessibility audits, and server side security review.',
        activities: [
            'Automated smoke tests and manual verification of critical flows',
            'Layout and overflow checks from 320px phones to widescreen desktops',
            'WCAG contrast checks, input validation, and HTTP header hardening',
        ],
        deliverables: [
            'Functional & Responsive QA Sign Off',
            'Accessibility & Security Checklist',
            'Automated Build & Route Verification',
        ],
        checkpoint:
            'Clean production build with zero critical functional, layout, or security issues.',
    },
    {
        id: '07',
        phase: 'Launch',
        filterGroup: 'Verify & Launch',
        title: 'Deployment & Handover',
        icon: CloudUpload,
        summary:
            'We configure production hosting, TLS, CI/CD checks, monitoring, and transfer complete repository ownership cleanly.',
        activities: [
            'Environment variable setup, domains, TLS, and strict security headers',
            'Containerization, automated CI checks, and backup routines',
            'Controlled launch execution with clear rollback documentation',
        ],
        deliverables: [
            'Production Deployment & CI/CD Setup',
            'Environment & Operations Runbook',
            '100% Repository & Cloud Handover',
        ],
        checkpoint:
            'Verified live production release paired with complete documentation and access.',
    },
    {
        id: '08',
        phase: 'Scale',
        filterGroup: 'Verify & Launch',
        title: 'Continuous Improvement',
        icon: RefreshCw,
        summary:
            'After launch, we support monitoring, dependency hygiene, performance tuning, and focused iterations as usage grows.',
        activities: [
            'Observing runtime errors, slow queries, and real user patterns',
            'Keeping frameworks and security packages patched and verified',
            'Scoping next phase improvements from actual product feedback',
        ],
        deliverables: [
            'Ongoing Maintenance & Security Patches',
            'Performance & Reliability Upgrades',
            'Prioritized Next Phase Roadmap',
        ],
        checkpoint:
            'Real metrics and operational feedback guide each subsequent engineering cycle.',
    },
];

const COLLABORATION_PILLARS = [
    {
        number: '01',
        title: 'Written Architecture Specs',
        desc: 'Core data models, API contracts, and technical trade offs are agreed in clear writing before major build sprints start.',
    },
    {
        number: '02',
        title: 'Weekly Staging Previews',
        desc: 'Every milestone ships to an isolated staging URL so your team reviews working software instead of static slide decks.',
    },
    {
        number: '03',
        title: 'Clean Git & PR Hygiene',
        desc: 'Logical branches, clear commits, and peer code reviews ensure any future engineer can inherit the repository effortlessly.',
    },
    {
        number: '04',
        title: 'Direct Senior Engineers',
        desc: 'You speak directly with the engineers architecting and coding your platform, with zero slow account manager layers.',
    },
];

const QUALITY_GATES = [
    {
        step: '01',
        title: 'Architecture & Data Integrity',
        desc: 'Schema constraints, server side validation, and resilient error states verified before UI wiring finishes.',
        icon: LayoutGrid,
    },
    {
        step: '02',
        title: 'Build, Lint & Smoke Checks',
        desc: 'Clean production compilation, ESLint checks, and automated route tests across every release candidate.',
        icon: Code2,
    },
    {
        step: '03',
        title: 'Responsive & WCAG Polish',
        desc: 'Zero horizontal overflow from 320px to 1920px, keyboard navigation, and readable contrast tokens.',
        icon: ShieldCheck,
    },
    {
        step: '04',
        title: 'Security & Secret Hygiene',
        desc: 'Hardened CSP headers, API rate limits, least privilege configs, and zero exposed client secrets.',
        icon: Lock,
    },
];

const PROCESS_FAQS = [
    {
        q: 'Can you work with an existing codebase or product?',
        a: 'Yes. We begin with a structured code, architecture, and security review of your existing repository so you receive an honest assessment and clear plan for extending or modernizing it safely.',
    },
    {
        q: 'How do you collaborate across different time zones?',
        a: 'We are based in Dhaka (GMT+6) and work smoothly with local and international clients using overlapping call windows, concise written updates, and live staging links.',
    },
    {
        q: 'Do we need AI integration for every project?',
        a: 'No. We only recommend AI components when they genuinely improve a workflow or customer experience. Well engineered deterministic software is often faster, simpler, and more predictable.',
    },
    {
        q: 'Who owns the source code and documentation?',
        a: 'You retain full ownership of the project source code, configuration files, and handover documentation per the agreed engagement terms.',
    },
];

export default function Process() {
    const prefersReducedMotion = useReducedMotion();
    const [activeFilter, setActiveFilter] = useState('All Stages');
    const [openStageId, setOpenStageId] = useState('01');
    const [openFaq, setOpenFaq] = useState(0);

    const visibleStages =
        activeFilter === 'All Stages'
            ? LIFECYCLE_STAGES
            : LIFECYCLE_STAGES.filter((s) => s.filterGroup === activeFilter);

    const handleFilterChange = (filter) => {
        setActiveFilter(filter);
        const nextList =
            filter === 'All Stages'
                ? LIFECYCLE_STAGES
                : LIFECYCLE_STAGES.filter((s) => s.filterGroup === filter);
        if (nextList.length > 0 && !nextList.some((s) => s.id === openStageId)) {
            setOpenStageId(nextList[0].id);
        }
    };

    return (
        <>
            <SEO
                title="Development Process | Codiora Tech"
                description="Explore Codiora Tech's structured eight stage software and AI engineering lifecycle: Discovery, Planning, Design, Development, AI Integration, QA, Deployment, and Continuous Improvement."
                canonicalPath="/process"
                breadcrumbs={[{ label: 'Development Process', href: '/process' }]}
                schemaData={{ faqItems: PROCESS_FAQS }}
            />

            <PageHeader
                eyebrow="Development Process"
                title="How we turn complex ideas into dependable software."
                description="A calm, transparent eight stage workflow designed to keep architecture, design, AI integration, quality assurance, and production launch clear from day one."
                breadcrumbs={[{ label: 'Development Process', href: '/process' }]}
                actions={
                    <>
                        <Button href="/contact" variant="primary" size="md" arrow>
                            Start a Project
                        </Button>
                        <Button href="/services" variant="secondary" size="md">
                            Explore Services
                        </Button>
                    </>
                }
            />

            {/* Editorial Highlights Strip */}
            <section
                aria-label="Process highlights"
                className="bg-white border-b border-line py-9 sm:py-11 px-5 sm:px-6 lg:px-8"
            >
                <StaggerContainer
                    stagger={0.07}
                    className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-10 lg:divide-x divide-line"
                >
                    {PROCESS_METRICS.map((metric, idx) => (
                        <StaggerItem
                            key={metric.label}
                            y={14}
                            className={idx > 0 ? 'lg:pl-10' : ''}
                        >
                            <div className="font-heading text-3xl sm:text-4xl font-medium tracking-[-0.035em] text-[#0D1410]">
                                {metric.value}
                            </div>
                            <p className="mt-1.5 text-xs sm:text-sm text-ink-muted leading-snug">
                                {metric.label}
                            </p>
                        </StaggerItem>
                    ))}
                </StaggerContainer>
            </section>

            {/* Sticky Editorial Two-Column Lifecycle Timeline */}
            <section
                id="lifecycle-timeline"
                className="py-20 sm:py-28 px-5 sm:px-6 lg:px-8 bg-[#FAFBF8]"
            >
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
                    {/* Sticky Left Rail */}
                    <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-8">
                        <div>
                            <span className="inline-block text-xs font-semibold uppercase tracking-[0.14em] text-sage mb-3">
                                Engineering Lifecycle
                            </span>
                            <h2 className="font-heading text-3xl sm:text-[38px] font-medium tracking-[-0.03em] leading-[1.12] text-[#0D1410]">
                                Eight clear stages. Zero guesswork.
                            </h2>
                            <p className="mt-4 text-sm sm:text-[15px] text-ink-muted leading-relaxed">
                                Filter by phase or expand any stage to inspect exactly what our engineers build, document, and validate with your team.
                            </p>
                        </div>

                        {/* Clean Phase Filter Chips */}
                        <div
                            role="tablist"
                            aria-label="Filter lifecycle phases"
                            className="flex flex-wrap gap-2"
                        >
                            {PHASE_FILTERS.map((filter) => {
                                const isActive = activeFilter === filter;
                                return (
                                    <button
                                        key={filter}
                                        type="button"
                                        role="tab"
                                        aria-selected={isActive}
                                        onClick={() => handleFilterChange(filter)}
                                        className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                                            isActive
                                                ? 'bg-forest text-white shadow-soft'
                                                : 'bg-white border border-line text-forest hover:border-forest/30'
                                        }`}
                                    >
                                        {filter}
                                    </button>
                                );
                            })}
                        </div>

                        {/* Compact Stage Index */}
                        <nav aria-label="Jump to stage" className="hidden lg:block pt-6 border-t border-line">
                            <ol className="space-y-2">
                                {visibleStages.map((stage) => {
                                    const isOpen = openStageId === stage.id;
                                    return (
                                        <li key={stage.id}>
                                            <a
                                                href={`#stage-${stage.id}`}
                                                onClick={() => setOpenStageId(stage.id)}
                                                className={`flex items-center gap-3 py-1.5 text-sm transition-colors ${
                                                    isOpen
                                                        ? 'text-[#0D1410] font-semibold'
                                                        : 'text-ink-muted hover:text-forest'
                                                }`}
                                            >
                                                <span
                                                    className={`w-1.5 h-1.5 rounded-full shrink-0 transition-colors ${
                                                        isOpen ? 'bg-lime-brand ring-4 ring-[#E3EEDB]' : 'bg-line'
                                                    }`}
                                                />
                                                <span className="font-heading text-xs text-sage font-semibold w-5">
                                                    {stage.id}
                                                </span>
                                                <span className="truncate">{stage.title}</span>
                                            </a>
                                        </li>
                                    );
                                })}
                            </ol>
                        </nav>

                        <div className="pt-2">
                            <Link
                                href="/nda"
                                className="inline-flex items-center gap-2 text-xs font-semibold text-forest underline decoration-[#B8E986] decoration-2 underline-offset-4 hover:text-sage transition-colors"
                            >
                                <span>Protected by Mutual NDA before Stage 01</span>
                                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                            </Link>
                        </div>
                    </aside>

                    {/* Right Column: Clean Editorial Vertical Timeline */}
                    <div className="lg:col-span-8">
                        <div className="relative pl-6 sm:pl-10 border-l border-[#DCE4D8] space-y-5">
                            {visibleStages.map((stage) => {
                                const Icon = stage.icon;
                                const isOpen = openStageId === stage.id;

                                return (
                                    <article
                                        key={stage.id}
                                        id={`stage-${stage.id}`}
                                        className={`scroll-mt-28 relative rounded-[24px] border transition-all duration-300 ${
                                            isOpen
                                                ? 'bg-white border-[#C8D8C0] shadow-card'
                                                : 'bg-white/75 border-line hover:bg-white hover:border-[#C8D8C0]'
                                        }`}
                                    >
                                        {/* Timeline Marker */}
                                        <span
                                            aria-hidden="true"
                                            className={`absolute -left-[33px] sm:-left-[49px] top-8 w-4 h-4 rounded-full border-2 transition-colors ${
                                                isOpen
                                                    ? 'bg-forest border-[#B8E986]'
                                                    : 'bg-[#FAFBF8] border-[#BFCBB9]'
                                            }`}
                                        />

                                        <button
                                            type="button"
                                            aria-expanded={isOpen}
                                            onClick={() => setOpenStageId(isOpen ? '' : stage.id)}
                                            className="w-full text-left px-5 sm:px-8 py-5 sm:py-7"
                                        >
                                            <div className="flex items-start justify-between gap-3 sm:gap-5">
                                                <div className="flex items-start gap-3.5 sm:gap-5 min-w-0">
                                                    <span
                                                        className={`w-10 h-10 sm:w-11 sm:h-11 rounded-2xl flex items-center justify-center shrink-0 transition-colors ${
                                                            isOpen
                                                                ? 'bg-forest text-lime-brand'
                                                                : 'bg-[#EEF4E9] text-forest'
                                                        }`}
                                                    >
                                                        <Icon className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
                                                    </span>
                                                    <div className="min-w-0">
                                                        <div className="flex flex-wrap items-center gap-2 mb-1">
                                                            <span className="font-heading text-xs font-bold tracking-[0.12em] text-sage uppercase">
                                                                Stage {stage.id}
                                                            </span>
                                                            <span className="text-line" aria-hidden="true">
                                                                /
                                                            </span>
                                                            <span className="text-xs font-medium text-ink-muted">
                                                                {stage.phase} Phase
                                                            </span>
                                                        </div>
                                                        <h3 className="font-heading text-lg sm:text-2xl font-medium tracking-[-0.02em] text-[#0D1410] leading-snug">
                                                            {stage.title}
                                                        </h3>
                                                    </div>
                                                </div>

                                                <ChevronDown
                                                    className={`w-5 h-5 text-forest shrink-0 mt-1 transition-transform duration-200 ${
                                                        isOpen ? 'rotate-180' : ''
                                                    }`}
                                                    aria-hidden="true"
                                                />
                                            </div>

                                            <p className="mt-3 sm:mt-2.5 sm:pl-16 text-sm sm:text-[15px] text-ink-muted leading-relaxed max-w-2xl">
                                                {stage.summary}
                                            </p>
                                        </button>

                                        <AnimatePresence initial={false}>
                                            {isOpen && (
                                                <motion.div
                                                    initial={prefersReducedMotion ? false : { height: 0, opacity: 0 }}
                                                    animate={{ height: 'auto', opacity: 1 }}
                                                    exit={prefersReducedMotion ? undefined : { height: 0, opacity: 0 }}
                                                    transition={{ duration: 0.24, ease: 'easeOut' }}
                                                    className="overflow-hidden"
                                                >
                                                    <div className="px-6 sm:px-8 pb-7 sm:pb-8 pt-2">
                                                        <div className="pt-6 border-t border-line grid grid-cols-1 md:grid-cols-2 gap-7">
                                                            <div>
                                                                <h4 className="font-heading text-[11px] font-bold uppercase tracking-[0.14em] text-sage mb-3.5">
                                                                    Key Activities
                                                                </h4>
                                                                <ul className="space-y-2.5">
                                                                    {stage.activities.map((item) => (
                                                                        <li
                                                                            key={item}
                                                                            className="flex items-start gap-2.5 text-sm text-ink-secondary leading-relaxed"
                                                                        >
                                                                            <CheckCircle2
                                                                                className="w-4 h-4 text-sage shrink-0 mt-0.5"
                                                                                aria-hidden="true"
                                                                            />
                                                                            <span>{item}</span>
                                                                        </li>
                                                                    ))}
                                                                </ul>
                                                            </div>

                                                            <div>
                                                                <h4 className="font-heading text-[11px] font-bold uppercase tracking-[0.14em] text-forest mb-3.5">
                                                                    Deliverables
                                                                </h4>
                                                                <ul className="space-y-2.5">
                                                                    {stage.deliverables.map((item) => (
                                                                        <li
                                                                            key={item}
                                                                            className="flex items-start gap-2.5 text-sm font-medium text-forest leading-relaxed"
                                                                        >
                                                                            <span
                                                                                className="w-1.5 h-1.5 rounded-full bg-forest shrink-0 mt-2"
                                                                                aria-hidden="true"
                                                                            />
                                                                            <span>{item}</span>
                                                                        </li>
                                                                    ))}
                                                                </ul>
                                                            </div>
                                                        </div>

                                                        <div className="mt-6 pt-5 border-t border-line/80 flex flex-wrap items-start gap-3">
                                                            <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-[#E5EFE0] text-forest text-[11px] font-heading font-bold uppercase tracking-[0.08em] shrink-0">
                                                                Sign Off
                                                            </span>
                                                            <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed flex-1 min-w-[200px]">
                                                                {stage.checkpoint}
                                                            </p>
                                                        </div>
                                                    </div>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </article>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </section>

            {/* Collaboration Cadence — Calm Borderless Soft-Sage Panel */}
            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-white border-t border-line">
                <div className="max-w-7xl mx-auto rounded-[32px] bg-[#F4F7F2] border border-[#E2EAE0] p-8 sm:p-12 lg:p-16">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end mb-12">
                        <div className="lg:col-span-7">
                            <span className="inline-block text-xs font-semibold uppercase tracking-[0.14em] text-sage mb-3">
                                Working Together
                            </span>
                            <h2 className="font-heading text-3xl sm:text-4xl font-medium tracking-[-0.03em] leading-[1.12] text-[#0D1410]">
                                How we stay aligned every week.
                            </h2>
                        </div>
                        <div className="lg:col-span-5">
                            <p className="text-sm sm:text-[15px] text-ink-muted leading-relaxed">
                                Clear written artifacts, weekly live previews, and direct access to the engineers shipping your product keep decisions quick and transparent.
                            </p>
                        </div>
                    </div>

                    <StaggerContainer
                        stagger={0.07}
                        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
                    >
                        {COLLABORATION_PILLARS.map((item) => (
                            <StaggerItem key={item.number} y={16}>
                                <div className="pt-5 border-t border-[#CBD8C6] h-full">
                                    <span className="font-heading text-xs font-bold tracking-[0.12em] text-sage">
                                        {item.number}
                                    </span>
                                    <h3 className="font-heading text-lg font-medium text-[#0D1410] mt-3 mb-2.5">
                                        {item.title}
                                    </h3>
                                    <p className="text-sm text-ink-muted leading-relaxed">
                                        {item.desc}
                                    </p>
                                </div>
                            </StaggerItem>
                        ))}
                    </StaggerContainer>
                </div>
            </section>

            {/* Dark-Forest Release Quality Gates */}
            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-[#FAFBF8]">
                <ScrollReveal y={22} className="max-w-7xl mx-auto">
                    <div className="rounded-[32px] bg-[#17221B] text-white p-8 sm:p-12 lg:p-16 shadow-elevated">
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-12 sm:mb-14">
                            <div className="lg:col-span-7">
                                <span className="inline-block text-xs font-semibold uppercase tracking-[0.14em] text-lime-brand mb-3">
                                    Quality Gates
                                </span>
                                <h2 className="font-heading text-3xl sm:text-4xl font-medium tracking-[-0.03em] leading-[1.12] text-white">
                                    Four gates every production release must pass.
                                </h2>
                            </div>
                            <div className="lg:col-span-5">
                                <p className="text-sm sm:text-[15px] text-white/75 leading-relaxed">
                                    Reliability is verified throughout delivery rather than rushed at launch day. Nothing goes live until these fundamentals pass cleanly.
                                </p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                            {QUALITY_GATES.map((gate) => {
                                const Icon = gate.icon;
                                return (
                                    <div key={gate.step} className="pt-6 border-t border-white/15">
                                        <div className="flex items-center justify-between mb-5">
                                            <span className="font-heading text-3xl font-medium tracking-[-0.03em] text-lime-brand/90">
                                                {gate.step}
                                            </span>
                                            <Icon className="w-5 h-5 text-white/70" aria-hidden="true" />
                                        </div>
                                        <h3 className="font-heading text-base sm:text-lg font-medium text-white mb-2">
                                            {gate.title}
                                        </h3>
                                        <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
                                            {gate.desc}
                                        </p>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </ScrollReveal>
            </section>

            {/* Process FAQs */}
            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-white border-t border-line">
                <div className="max-w-4xl mx-auto">
                    <SectionHeader
                        eyebrow="Common Questions"
                        title="Questions teams ask before starting."
                        description="Straightforward answers on existing codebases, time zones, practical AI adoption, and code ownership."
                        className="mb-10 sm:mb-12"
                    />
                    <div className="divide-y divide-line border-t border-b border-line">
                        {PROCESS_FAQS.map((item, idx) => {
                            const isOpen = openFaq === idx;
                            return (
                                <div key={item.q}>
                                    <button
                                        type="button"
                                        aria-expanded={isOpen}
                                        onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                                        className="w-full py-5 sm:py-6 flex items-center justify-between gap-4 text-left group"
                                    >
                                        <span className="font-heading text-base sm:text-lg font-medium text-[#0D1410] group-hover:text-sage transition-colors">
                                            {item.q}
                                        </span>
                                        <ChevronDown
                                            className={`w-4 h-4 text-[#0D1410] shrink-0 transition-transform duration-200 ${
                                                isOpen ? 'rotate-180' : ''
                                            }`}
                                            aria-hidden="true"
                                        />
                                    </button>
                                    <AnimatePresence initial={false}>
                                        {isOpen && (
                                            <motion.div
                                                initial={prefersReducedMotion ? false : { height: 0, opacity: 0 }}
                                                animate={{ height: 'auto', opacity: 1 }}
                                                exit={prefersReducedMotion ? undefined : { height: 0, opacity: 0 }}
                                                transition={{ duration: 0.2 }}
                                                className="overflow-hidden"
                                            >
                                                <p className="pb-6 text-sm sm:text-[15px] text-ink-muted leading-relaxed max-w-3xl">
                                                    {item.a}
                                                </p>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            <CtaSection
                eyebrow="Start Discovery"
                title="Ready to Map Out Stage 01 for Your Next Project?"
                description="Share what you are building and we will outline a clear architecture, realistic milestones, and transparent engineering plan together."
                primaryLabel="Get a Free Consultation"
                primaryHref="/contact"
            />
        </>
    );
}
