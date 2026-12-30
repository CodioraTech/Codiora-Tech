import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    CheckCircle2,
    ChevronDown,
    CloudUpload,
    Code2,
    Compass,
    Cpu,
    FileText,
    LayoutGrid,
    RefreshCw,
    ShieldCheck,
} from 'lucide-react';
import SEO from '@/components/SEO';
import PageHeader from '@/components/ui/PageHeader';
import SectionHeader from '@/components/ui/SectionHeader';
import TechBadge from '@/components/ui/TechBadge';
import Button from '@/components/ui/Button';
import CtaSection from '@/components/ui/CtaSection';

const LIFECYCLE_STAGES = [
    {
        id: '01',
        title: 'Discovery',
        icon: Compass,
        summary:
            'Understand business objectives, user requirements, operational challenges, and existing technical constraints.',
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
    },
    {
        id: '02',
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
    },
    {
        id: '03',
        title: 'Design',
        icon: LayoutGrid,
        summary:
            'Create clear user flows, wireframes, interface component systems, and responsive layouts.',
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
    },
    {
        id: '04',
        title: 'Development',
        icon: Code2,
        summary:
            'Build maintainable frontend interfaces, backend APIs, and database layers in transparent iterations.',
        activities: [
            'Modular frontend engineering with React, Next.js, and Tailwind CSS',
            'Structured backend services and APIs in Node.js, NestJS, or Python FastAPI',
            'Version-controlled pull requests, code reviews, and staging previews',
        ],
        deliverables: [
            'Clean, Version-Controlled Source Code',
            'Live Staging Preview Environments',
            'API & Environment Documentation',
        ],
    },
    {
        id: '05',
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
            'Validation, Rate-Limiting & Fallback Safeguards',
            'Prompt & Model Configuration Documentation',
        ],
    },
    {
        id: '06',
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
            'Functional & Responsive QA Sign-Off',
            'Accessibility & Security Review Checklist',
            'Automated Smoke & Build Verification',
        ],
    },
    {
        id: '07',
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
    },
    {
        id: '08',
        title: 'Continuous Improvement',
        icon: RefreshCw,
        summary:
            'Support post-launch maintenance, monitoring, performance optimization, and future product iterations.',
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
        a: 'No. We only recommend AI components when they genuinely improve a workflow or user experience. Standard deterministic software is often faster, cheaper, and more predictable.',
    },
    {
        q: 'Who owns the source code and documentation?',
        a: 'You retain ownership of the project source code, configuration files, and handover documentation per the agreed engagement terms.',
    },
];

export default function Process() {
    const [activeIdx, setActiveIdx] = useState(0);
    const [openFaq, setOpenFaq] = useState(0);
    const activeStage = LIFECYCLE_STAGES[activeIdx];
    const ActiveIcon = activeStage.icon;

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
                description="Reliable software comes from disciplined execution. Our eight-stage workflow keeps technical architecture, AI integration, quality assurance, and production deployment transparent at every step."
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

            {/* Interactive Stage Inspector */}
            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-canvas">
                <div className="max-w-7xl mx-auto">
                    <SectionHeader
                        eyebrow="Project Lifecycle"
                        title="Inspect each stage of delivery."
                        description="Select any stage below to review the concrete engineering activities and artifacts delivered."
                        className="mb-10"
                    />

                    {/* Stage Selector Pills */}
                    <div
                        role="tablist"
                        aria-label="Development lifecycle stages"
                        className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5 mb-8"
                    >
                        {LIFECYCLE_STAGES.map((stage, idx) => {
                            const isActive = idx === activeIdx;
                            return (
                                <button
                                    key={stage.id}
                                    type="button"
                                    role="tab"
                                    aria-selected={isActive}
                                    onClick={() => setActiveIdx(idx)}
                                    className={`px-3 py-3 rounded-2xl text-left border transition-all ${
                                        isActive
                                            ? 'bg-forest text-white border-forest shadow-soft'
                                            : 'bg-white text-forest border-line hover:border-forest/25'
                                    }`}
                                >
                                    <div
                                        className={`font-heading text-[11px] font-bold ${
                                            isActive ? 'text-lime-brand' : 'text-sage'
                                        }`}
                                    >
                                        {stage.id}
                                    </div>
                                    <div className="font-heading text-xs font-bold mt-1 truncate">
                                        {stage.title}
                                    </div>
                                </button>
                            );
                        })}
                    </div>

                    {/* Active Stage Detail Panel */}
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeStage.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.2 }}
                            className="bg-white border border-line rounded-3xl p-7 sm:p-10 shadow-card"
                        >
                            <div className="flex flex-wrap items-start justify-between gap-4 pb-6 border-b border-line">
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 rounded-2xl bg-lime-soft border border-lime-border text-forest flex items-center justify-center shrink-0">
                                        <ActiveIcon className="w-6 h-6" aria-hidden="true" />
                                    </div>
                                    <div>
                                        <TechBadge variant="lime" className="mb-2">
                                            Stage {activeStage.id} of 08
                                        </TechBadge>
                                        <h3 className="font-heading text-2xl sm:text-3xl font-bold text-forest">
                                            {activeStage.title}
                                        </h3>
                                    </div>
                                </div>
                            </div>

                            <p className="mt-6 text-base sm:text-lg text-ink-secondary leading-relaxed max-w-3xl">
                                {activeStage.summary}
                            </p>

                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
                                <div className="bg-canvas border border-line rounded-2xl p-6">
                                    <h4 className="font-heading text-xs font-bold uppercase tracking-[0.14em] text-sage mb-4">
                                        Core Activities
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

                                <div className="bg-sage-subtle border border-sage-light rounded-2xl p-6">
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
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>
            </section>

            {/* Full Scannable 8-Stage Overview Grid */}
            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-white border-y border-line">
                <div className="max-w-7xl mx-auto">
                    <SectionHeader
                        eyebrow="Complete Overview"
                        title="All eight stages at a glance."
                        className="mb-12"
                    />
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                        {LIFECYCLE_STAGES.map((stage) => {
                            const Icon = stage.icon;
                            return (
                                <div
                                    key={stage.id}
                                    className="bg-canvas border border-line rounded-3xl p-6 flex flex-col justify-between"
                                >
                                    <div>
                                        <div className="flex items-center justify-between mb-5">
                                            <span className="font-heading text-xs font-bold text-sage">
                                                {stage.id}
                                            </span>
                                            <Icon className="w-4 h-4 text-forest" aria-hidden="true" />
                                        </div>
                                        <h3 className="font-heading text-lg font-bold text-forest mb-2">
                                            {stage.title}
                                        </h3>
                                        <p className="text-sm text-ink-muted leading-relaxed">
                                            {stage.summary}
                                        </p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Process FAQs */}
            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-canvas">
                <div className="max-w-3xl mx-auto">
                    <SectionHeader
                        eyebrow="Process Questions"
                        title="Common questions about how we work."
                        align="center"
                        className="mb-10"
                    />
                    <div className="divide-y divide-line border border-line bg-white rounded-3xl px-6 sm:px-8 shadow-soft">
                        {PROCESS_FAQS.map((item, idx) => {
                            const isOpen = openFaq === idx;
                            return (
                                <div key={item.q}>
                                    <button
                                        type="button"
                                        aria-expanded={isOpen}
                                        onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                                        className="w-full py-5 flex items-center justify-between gap-4 text-left"
                                    >
                                        <span className="font-heading text-base sm:text-lg font-bold text-forest">
                                            {item.q}
                                        </span>
                                        <ChevronDown
                                            className={`w-4 h-4 text-ink-muted shrink-0 transition-transform ${
                                                isOpen ? 'rotate-180 text-forest' : ''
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
                                                <p className="pb-5 text-sm sm:text-[15px] text-ink-muted leading-relaxed">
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
                title="Ready to start Stage 01 Discovery?"
                description="Share what you are building and let's define a clear, realistic engineering roadmap together."
                primaryLabel="Start a Project"
                primaryHref="/contact"
                secondaryLabel="Explore Our Work"
                secondaryHref="/portfolio"
            />
        </>
    );
}
