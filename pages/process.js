import { useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
    ArrowLeft,
    ArrowRight,
    CheckCircle2,
    ChevronDown,
    CloudUpload,
    Code2,
    Compass,
    Cpu,
    Eye,
    FileCode2,
    FileText,
    GitPullRequest,
    LayoutGrid,
    Lock,
    MessageSquareText,
    RefreshCw,
    ShieldCheck,
} from 'lucide-react';
import SEO from '@/components/SEO';
import PageHeader from '@/components/ui/PageHeader';
import SectionHeader from '@/components/ui/SectionHeader';
import TechBadge from '@/components/ui/TechBadge';
import Button from '@/components/ui/Button';
import CtaSection from '@/components/ui/CtaSection';
import {
    ScrollReveal,
    StaggerContainer,
    StaggerItem,
} from '@/components/ui/MotionPrimitives';

const PROCESS_METRICS = [
    { value: '08', label: 'Defined Lifecycle Stages' },
    { value: '04', label: 'Mandatory Quality Gates' },
    { value: 'Weekly', label: 'Live Staging Previews' },
    { value: '100%', label: 'Client Code Ownership' },
];

const LIFECYCLE_STAGES = [
    {
        id: '01',
        phase: 'Strategy',
        title: 'Discovery',
        icon: Compass,
        summary:
            'Understand business objectives, user requirements, operational challenges, and existing technical constraints before writing code.',
        activities: [
            'Stakeholder interviews to map core workflows and business priorities',
            'Review of existing codebases, APIs, databases, and third-party tools',
            'Identification of technical risks, compliance needs, and integration boundaries',
        ],
        deliverables: [
            'Discovery & Problem Definition Brief',
            'Technical Constraints & Risk Summary',
            'Prioritized Feature & Goal Outline',
        ],
        checkpoint:
            'Shared written alignment on business goals, core user flows, and out-of-scope items before architecture begins.',
    },
    {
        id: '02',
        phase: 'Strategy',
        title: 'Planning',
        icon: FileText,
        summary:
            'Define scope, system architecture, milestones, technology choices, and a practical delivery strategy.',
        activities: [
            'Database schema design and API contract specification',
            'Selection of right-sized frameworks, hosting, and AI/automation approaches',
            'Breaking work into reviewable milestones with clear acceptance criteria',
        ],
        deliverables: [
            'System Architecture Blueprint',
            'Milestone & Sprint Scope Plan',
            'Technology Stack & Integration Spec',
        ],
        checkpoint:
            'Approved technical blueprint, clear milestone breakdown, and agreed stack choices with zero hidden dependencies.',
    },
    {
        id: '03',
        phase: 'Design',
        title: 'Design',
        icon: LayoutGrid,
        summary:
            'Create clear user flows, wireframes, interface component systems, and responsive desktop and mobile layouts.',
        activities: [
            'Mapping core user journeys to remove friction and unnecessary steps',
            'Designing reusable typography, color, spacing, and component tokens',
            'Reviewing desktop and mobile compositions for readability and accessibility',
        ],
        deliverables: [
            'User Flows & Structural Wireframes',
            'Responsive UI Component System',
            'Interactive Prototype Walkthrough',
        ],
        checkpoint:
            'Visual and interaction sign-off across key screens on both desktop and mobile viewports before implementation scales.',
    },
    {
        id: '04',
        phase: 'Build',
        title: 'Development',
        icon: Code2,
        summary:
            'Build maintainable frontend interfaces, backend APIs, and database layers in transparent, reviewable iterations.',
        activities: [
            'Modular frontend engineering with React, Next.js, and Tailwind CSS',
            'Structured backend services and APIs in Node.js, NestJS, or Python FastAPI',
            'Version-controlled pull requests, code reviews, and staging previews',
        ],
        deliverables: [
            'Clean, Version Controlled Source Code',
            'Live Staging Preview Environments',
            'API & Environment Documentation',
        ],
        checkpoint:
            'Working milestone builds deployed to staging so your team can click through real features every week.',
    },
    {
        id: '05',
        phase: 'Build',
        title: 'AI Integration',
        icon: Cpu,
        summary:
            'Integrate appropriate AI models, APIs, retrieval pipelines, agents, and automation workflows when required.',
        activities: [
            'Choosing between LLM API integration, RAG retrieval, or custom ML services',
            'Designing structured outputs, prompt guardrails, and human-in-the-loop checkpoints',
            'Testing edge cases, fallback behavior, latency, and rate-limit protections',
        ],
        deliverables: [
            'Grounded AI & Retrieval Pipelines',
            'Validation, Rate Limiting & Fallback Safeguards',
            'Prompt & Model Configuration Documentation',
        ],
        checkpoint:
            'Verified AI behavior against realistic prompts, failure scenarios, rate limits, and clean fallback boundaries.',
    },
    {
        id: '06',
        phase: 'Verify',
        title: 'Quality Assurance',
        icon: ShieldCheck,
        summary:
            'Perform functional testing, responsive viewport checks, accessibility audits, and security reviews.',
        activities: [
            'End-to-end functional verification across core user flows and edge cases',
            'Responsive layout checks across small mobile, tablet, and desktop widths',
            'WCAG accessibility checks, input validation auditing, and header hardening',
        ],
        deliverables: [
            'Functional & Responsive QA Sign Off',
            'Accessibility & Security Review Checklist',
            'Automated Smoke & Build Verification',
        ],
        checkpoint:
            'Clean production build, verified core user journeys, and zero critical accessibility or security regressions.',
    },
    {
        id: '07',
        phase: 'Launch',
        title: 'Deployment',
        icon: CloudUpload,
        summary:
            'Prepare production deployment, environment configuration, CI/CD checks, and operational readiness.',
        activities: [
            'Configuring production environment variables, domains, TLS, and security headers',
            'Setting up Docker containers, CI checks, and database backup routines',
            'Executing controlled releases with clear rollback steps and health checks',
        ],
        deliverables: [
            'Production Deployment & CI/CD Pipeline',
            'Environment & Secret Configuration Guide',
            'Full Repository & Infrastructure Handover',
        ],
        checkpoint:
            'Live production release verified end-to-end alongside complete repository, environment, and runbook handover.',
    },
    {
        id: '08',
        phase: 'Scale',
        title: 'Continuous Improvement',
        icon: RefreshCw,
        summary:
            'Support post launch maintenance, monitoring, performance optimization, and future product iterations.',
        activities: [
            'Tracking application errors, slow queries, and real-world usage patterns',
            'Keeping framework and security dependencies patched cleanly',
            'Iterating on new capabilities based on real operational feedback',
        ],
        deliverables: [
            'Ongoing Maintenance & Security Updates',
            'Performance & Reliability Refinements',
            'Roadmap Support for Next Product Phases',
        ],
        checkpoint:
            'Measured performance and user feedback guide the next focused engineering sprint instead of guesswork.',
    },
];

const COLLABORATION_RHYTHM = [
    {
        icon: MessageSquareText,
        title: 'Written Architecture Specs',
        desc: 'Key data models, API contracts, and trade offs are documented in plain English before major features begin.',
    },
    {
        icon: Eye,
        title: 'Live Staging Previews',
        desc: 'Every milestone ships to an isolated staging URL so stakeholders review real working software rather than static slides.',
    },
    {
        icon: GitPullRequest,
        title: 'Clean Git & PR Hygiene',
        desc: 'Logical feature branches, peer code reviews, and readable commit history keep your repository easy for any engineer to inherit.',
    },
    {
        icon: FileCode2,
        title: 'Direct Engineer Access',
        desc: 'You communicate directly with the engineers building your product, avoiding slow telephone game layers.',
    },
];

const QUALITY_GATES = [
    {
        step: 'Gate 01',
        title: 'Architecture & Data Integrity',
        desc: 'Schema constraints, API validation, and clear error states verified before frontend integration.',
        icon: LayoutGrid,
    },
    {
        step: 'Gate 02',
        title: 'Build, Lint & Smoke Checks',
        desc: 'Clean production compilation, ESLint checks, and automated route verification on every release candidate.',
        icon: Code2,
    },
    {
        step: 'Gate 03',
        title: 'Responsive & WCAG Audits',
        desc: 'Zero horizontal overflow from 320px to 1920px, keyboard navigation, and accessible color contrast.',
        icon: ShieldCheck,
    },
    {
        step: 'Gate 04',
        title: 'Security & Secret Hygiene',
        desc: 'Strict server side validation, rate limiting, security headers, and zero exposed client secrets.',
        icon: Lock,
    },
];

const PROCESS_FAQS = [
    {
        q: 'Can you work with an existing codebase or product?',
        a: 'Yes. We begin with a structured code, architecture, and security audit of your existing repository so we can give you an honest assessment and clear plan for extending or modernizing it safely.',
    },
    {
        q: 'How do you collaborate with clients in different time zones?',
        a: 'We are based in Dhaka (GMT+6) and work with both local and international clients using overlapping call windows alongside clear written updates, issue boards, and live staging links.',
    },
    {
        q: 'Do we need AI integration for every project?',
        a: 'No. We only recommend AI components when they genuinely improve a workflow or user experience. Standard deterministic software is often faster, simpler, and more predictable.',
    },
    {
        q: 'Who owns the source code and documentation?',
        a: 'You retain ownership of the project source code, configuration files, and handover documentation per the agreed engagement terms.',
    },
];

export default function Process() {
    const prefersReducedMotion = useReducedMotion();
    const workbenchRef = useRef(null);
    const [activeIdx, setActiveIdx] = useState(0);
    const [hoveredCardIdx, setHoveredCardIdx] = useState(null);
    const [openFaq, setOpenFaq] = useState(0);

    const activeStage = LIFECYCLE_STAGES[activeIdx];
    const ActiveIcon = activeStage.icon;
    const progressPercent = ((activeIdx + 1) / LIFECYCLE_STAGES.length) * 100;

    const handleSelectAndInspect = (idx) => {
        setActiveIdx(idx);
        if (workbenchRef.current) {
            workbenchRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    return (
        <>
            <SEO
                title="Development Process | Codiora Tech"
                description="Explore Codiora Tech's 8-stage software and AI development lifecycle: Discovery, Planning, Design, Development, AI Integration, QA, Deployment, and Continuous Improvement."
                canonicalPath="/process"
                breadcrumbs={[{ label: 'Development Process', href: '/process' }]}
                schemaData={{ faqItems: PROCESS_FAQS }}
            />

            <PageHeader
                eyebrow="Development Process"
                title="A clear, structured lifecycle from discovery to continuous improvement."
                description="Reliable software comes from disciplined execution. Our eight stage workflow keeps technical architecture, AI integration, quality assurance, and production deployment transparent at every step."
                breadcrumbs={[{ label: 'Development Process', href: '/process' }]}
                actions={
                    <>
                        <Button href="/contact" variant="primary" size="md" arrow>
                            Start Discovery
                        </Button>
                        <Button href="/services" variant="secondary" size="md">
                            Explore Services
                        </Button>
                    </>
                }
            />

            {/* Editorial Metrics Strip */}
            <section
                aria-label="Process highlights"
                className="bg-white border-b border-line py-8 sm:py-10 px-5 sm:px-6 lg:px-8"
            >
                <StaggerContainer
                    stagger={0.08}
                    className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 divide-y-0 lg:divide-x divide-line"
                >
                    {PROCESS_METRICS.map((metric, idx) => (
                        <StaggerItem
                            key={metric.label}
                            y={14}
                            className={idx > 0 ? 'lg:pl-8' : ''}
                        >
                            <div className="font-heading text-3xl sm:text-4xl font-medium tracking-[-0.03em] text-[#0D1410]">
                                {metric.value}
                            </div>
                            <p className="mt-1.5 text-xs sm:text-sm text-ink-muted">
                                {metric.label}
                            </p>
                        </StaggerItem>
                    ))}
                </StaggerContainer>
            </section>

            {/* Interactive 8-Stage Lifecycle Workbench */}
            <section
                ref={workbenchRef}
                id="lifecycle-workbench"
                className="scroll-mt-24 py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-[#FAFBF8]"
            >
                <div className="max-w-7xl mx-auto">
                    <SectionHeader
                        eyebrow="Project Lifecycle"
                        title="Inspect each stage of engineering delivery."
                        description="Step through all eight stages to see the exact engineering activities, deliverables, and client sign off checkpoints."
                        className="mb-10 sm:mb-12"
                    />

                    {/* Live Progress Track */}
                    <div className="mb-5">
                        <div className="flex items-center justify-between text-xs font-medium text-ink-muted mb-2.5">
                            <span>
                                Active Stage:{' '}
                                <strong className="text-forest font-semibold">
                                    {activeStage.id}. {activeStage.title}
                                </strong>
                            </span>
                            <span>
                                Phase: <strong className="text-sage font-semibold">{activeStage.phase}</strong>
                            </span>
                        </div>
                        <div className="h-1.5 w-full rounded-full bg-[#E5ECE2] overflow-hidden">
                            <motion.div
                                className="h-full rounded-full bg-gradient-to-r from-[#17221B] via-[#4E6355] to-[#7E9279]"
                                animate={{ width: `${progressPercent}%` }}
                                transition={
                                    prefersReducedMotion
                                        ? { duration: 0.1 }
                                        : { type: 'spring', stiffness: 260, damping: 28 }
                                }
                            />
                        </div>
                    </div>

                    {/* Stage Selector Stepper */}
                    <div
                        role="tablist"
                        aria-label="Development lifecycle stages"
                        className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5 mb-8"
                    >
                        {LIFECYCLE_STAGES.map((stage, idx) => {
                            const isActive = idx === activeIdx;
                            const isCompleted = idx < activeIdx;

                            return (
                                <button
                                    key={stage.id}
                                    type="button"
                                    role="tab"
                                    aria-selected={isActive}
                                    onClick={() => setActiveIdx(idx)}
                                    className={`px-3.5 py-3.5 rounded-2xl text-left border transition-all ${
                                        isActive
                                            ? 'bg-forest text-white border-forest shadow-soft -translate-y-0.5'
                                            : isCompleted
                                            ? 'bg-[#EEF4E9] text-forest border-[#D3E2CB] hover:border-forest/30'
                                            : 'bg-white text-forest border-line hover:border-forest/25'
                                    }`}
                                >
                                    <div className="flex items-center justify-between gap-1">
                                        <span
                                            className={`font-heading text-[11px] font-bold ${
                                                isActive ? 'text-lime-brand' : 'text-sage'
                                            }`}
                                        >
                                            {stage.id}
                                        </span>
                                        <span
                                            className={`text-[10px] font-medium ${
                                                isActive ? 'text-white/70' : 'text-ink-muted'
                                            }`}
                                        >
                                            {stage.phase}
                                        </span>
                                    </div>
                                    <div className="font-heading text-xs font-semibold mt-1.5 truncate">
                                        {stage.title}
                                    </div>
                                </button>
                            );
                        })}
                    </div>

                    {/* Active Stage Detail Card */}
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeStage.id}
                            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -10 }}
                            transition={{ duration: 0.2 }}
                            className="bg-white border border-line rounded-[28px] p-6 sm:p-10 shadow-card"
                        >
                            <div className="flex flex-wrap items-start justify-between gap-5 pb-6 border-b border-line">
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#E3EEDB] border border-[#CFE0C5] text-forest flex items-center justify-center shrink-0">
                                        <ActiveIcon className="w-6 h-6" aria-hidden="true" />
                                    </div>
                                    <div>
                                        <div className="flex flex-wrap items-center gap-2 mb-2">
                                            <TechBadge variant="lime">
                                                Stage {activeStage.id} of 08
                                            </TechBadge>
                                            <TechBadge variant="light">
                                                {activeStage.phase} Phase
                                            </TechBadge>
                                        </div>
                                        <h3 className="font-heading text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-[#0D1410]">
                                            {activeStage.title}
                                        </h3>
                                    </div>
                                </div>

                                {/* Prev / Next Stage Navigation */}
                                <div className="flex items-center gap-2">
                                    <button
                                        type="button"
                                        disabled={activeIdx === 0}
                                        onClick={() => setActiveIdx((prev) => Math.max(0, prev - 1))}
                                        aria-label="Previous lifecycle stage"
                                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-line bg-[#F9FAF8] hover:bg-[#EEF4E9] disabled:opacity-40 disabled:pointer-events-none text-xs font-semibold text-forest transition-colors"
                                    >
                                        <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                                        <span>Prev</span>
                                    </button>
                                    <button
                                        type="button"
                                        disabled={activeIdx === LIFECYCLE_STAGES.length - 1}
                                        onClick={() =>
                                            setActiveIdx((prev) =>
                                                Math.min(LIFECYCLE_STAGES.length - 1, prev + 1)
                                            )
                                        }
                                        aria-label="Next lifecycle stage"
                                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-forest hover:bg-sage disabled:opacity-40 disabled:pointer-events-none text-xs font-semibold text-white transition-colors"
                                    >
                                        <span>Next</span>
                                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                                    </button>
                                </div>
                            </div>

                            <p className="mt-6 text-base sm:text-lg text-ink-secondary leading-relaxed max-w-3xl">
                                {activeStage.summary}
                            </p>

                            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 mt-8">
                                <div className="lg:col-span-5 bg-[#F9FAF8] border border-line rounded-2xl p-6">
                                    <h4 className="font-heading text-xs font-bold uppercase tracking-[0.14em] text-sage mb-4">
                                        Core Engineering Activities
                                    </h4>
                                    <ul className="space-y-3">
                                        {activeStage.activities.map((item) => (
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

                                <div className="lg:col-span-4 bg-[#EEF4E9] border border-[#D4E3CC] rounded-2xl p-6">
                                    <h4 className="font-heading text-xs font-bold uppercase tracking-[0.14em] text-forest mb-4">
                                        Key Outputs &amp; Deliverables
                                    </h4>
                                    <ul className="space-y-3">
                                        {activeStage.deliverables.map((item) => (
                                            <li
                                                key={item}
                                                className="flex items-start gap-2.5 text-sm font-medium text-forest leading-relaxed"
                                            >
                                                <span
                                                    className="w-2 h-2 rounded-full bg-forest mt-1.5 shrink-0"
                                                    aria-hidden="true"
                                                />
                                                <span>{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="lg:col-span-3 bg-forest text-white rounded-2xl p-6 flex flex-col justify-between">
                                    <div>
                                        <span className="inline-block text-[11px] font-heading font-bold uppercase tracking-[0.14em] text-lime-brand mb-3">
                                            Client Sign Off Gate
                                        </span>
                                        <p className="text-sm text-white/85 leading-relaxed">
                                            {activeStage.checkpoint}
                                        </p>
                                    </div>
                                    <div className="mt-5 pt-4 border-t border-white/15 text-xs text-white/70">
                                        Clear alignment before advancing
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>
            </section>

            {/* Full 8-Stage Interactive Overview Grid */}
            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-white border-t border-line">
                <div className="max-w-7xl mx-auto">
                    <SectionHeader
                        eyebrow="Complete Roadmap"
                        title="All eight stages at a glance."
                        description="Select any card below to open its full engineering checklist, deliverables, and sign off gate in the stage inspector above."
                        className="mb-12"
                    />
                    <StaggerContainer
                        stagger={0.06}
                        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
                        onMouseLeave={() => setHoveredCardIdx(null)}
                    >
                        {LIFECYCLE_STAGES.map((stage, idx) => {
                            const Icon = stage.icon;
                            const isSelected = activeIdx === idx;
                            const isHighlighted = hoveredCardIdx === idx || (hoveredCardIdx === null && isSelected);

                            return (
                                <StaggerItem key={stage.id} y={20}>
                                    <button
                                        type="button"
                                        onClick={() => handleSelectAndInspect(idx)}
                                        onMouseEnter={() => setHoveredCardIdx(idx)}
                                        className={`group relative w-full h-full text-left rounded-[24px] p-6 transition-all duration-300 flex flex-col justify-between ${
                                            isHighlighted
                                                ? 'bg-gradient-to-b from-[#F5F9F2] to-white border-2 border-[#8F9F8B] shadow-card -translate-y-1'
                                                : 'bg-[#F9FAF8] border border-line hover:border-forest/25'
                                        }`}
                                    >
                                        <div>
                                            <div className="flex items-center justify-between mb-5">
                                                <span className="inline-flex items-center gap-2 font-heading text-xs font-bold text-sage">
                                                    <span>{stage.id}</span>
                                                    <span className="text-ink-muted/60 font-normal">
                                                        {stage.phase}
                                                    </span>
                                                </span>
                                                <span className="w-9 h-9 rounded-full bg-[#E5EFE0] text-forest flex items-center justify-center group-hover:bg-forest group-hover:text-white transition-colors">
                                                    <Icon className="w-4 h-4" aria-hidden="true" />
                                                </span>
                                            </div>
                                            <h3 className="font-heading text-lg font-medium text-[#0D1410] mb-2">
                                                {stage.title}
                                            </h3>
                                            <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                                                {stage.summary}
                                            </p>
                                        </div>

                                        <div className="mt-5 pt-4 border-t border-line/80 flex items-center justify-between text-xs font-semibold text-forest">
                                            <span>{stage.deliverables.length} deliverables</span>
                                            <span className="inline-flex items-center gap-1 text-sage group-hover:text-forest transition-colors">
                                                <span>Inspect</span>
                                                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                                            </span>
                                        </div>
                                    </button>
                                </StaggerItem>
                            );
                        })}
                    </StaggerContainer>
                </div>
            </section>

            {/* Collaboration Cadence + Engineering Quality Gates */}
            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-[#FAFBF8] border-t border-line">
                <div className="max-w-7xl mx-auto space-y-16">
                    <div>
                        <SectionHeader
                            eyebrow="Collaboration"
                            title="How we stay aligned every week."
                            description="Transparent software delivery depends on clear written artifacts, real staging links, and direct communication with the engineers building your system."
                            className="mb-12"
                        />

                        <StaggerContainer
                            stagger={0.08}
                            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
                        >
                            {COLLABORATION_RHYTHM.map((item) => {
                                const Icon = item.icon;
                                return (
                                    <StaggerItem key={item.title} y={18}>
                                        <div className="h-full bg-white border border-line rounded-[24px] p-6 sm:p-7 shadow-soft">
                                            <div className="w-11 h-11 rounded-full bg-[#9BB08E] text-white flex items-center justify-center mb-6">
                                                <Icon className="w-5 h-5" aria-hidden="true" />
                                            </div>
                                            <h3 className="font-heading text-lg font-medium text-[#0D1410] mb-2.5">
                                                {item.title}
                                            </h3>
                                            <p className="text-sm text-ink-muted leading-relaxed">
                                                {item.desc}
                                            </p>
                                        </div>
                                    </StaggerItem>
                                );
                            })}
                        </StaggerContainer>
                    </div>

                    {/* Dark-Forest Quality Gates Panel */}
                    <ScrollReveal y={24}>
                        <div className="rounded-[32px] bg-[#17221B] text-white p-7 sm:p-12 lg:p-14 shadow-elevated">
                            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-10 sm:mb-12">
                                <div className="lg:col-span-7">
                                    <span className="inline-block text-xs font-semibold uppercase tracking-[0.14em] text-lime-brand mb-3">
                                        Engineering Standards
                                    </span>
                                    <h2 className="font-heading text-2xl sm:text-4xl font-medium tracking-[-0.03em] leading-[1.12] text-white">
                                        Four quality gates every production release passes.
                                    </h2>
                                </div>
                                <div className="lg:col-span-5">
                                    <p className="text-sm sm:text-[15px] text-white/75 leading-relaxed">
                                        Quality is engineered throughout every sprint rather than rushed at the end. No release goes live until these technical fundamentals pass cleanly.
                                    </p>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                                {QUALITY_GATES.map((gate) => {
                                    const Icon = gate.icon;
                                    return (
                                        <div
                                            key={gate.step}
                                            className="rounded-2xl bg-white/[0.06] border border-white/10 p-6 flex flex-col justify-between"
                                        >
                                            <div>
                                                <div className="flex items-center justify-between mb-5">
                                                    <span className="text-xs font-heading font-bold text-lime-brand uppercase tracking-wider">
                                                        {gate.step}
                                                    </span>
                                                    <Icon className="w-4 h-4 text-white/75" aria-hidden="true" />
                                                </div>
                                                <h3 className="font-heading text-base sm:text-lg font-medium text-white mb-2">
                                                    {gate.title}
                                                </h3>
                                                <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
                                                    {gate.desc}
                                                </p>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </ScrollReveal>
                </div>
            </section>

            {/* Process FAQs */}
            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-white border-t border-line">
                <div className="max-w-4xl mx-auto">
                    <SectionHeader
                        eyebrow="Process Questions"
                        title="Common questions about how we work."
                        description="Straightforward answers on code ownership, existing repositories, time zones, and practical AI adoption."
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
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: 'auto', opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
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
                title="Ready to Start Stage 01 Discovery for Your Next Project?"
                description="Share what you are building and let us map out a clear architecture, realistic milestones, and transparent engineering roadmap together."
                primaryLabel="Get a Free Consultation"
                primaryHref="/contact"
            />
        </>
    );
}
