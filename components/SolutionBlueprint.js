import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    ArrowRight,
    CheckCircle2,
    Cloud,
    Code2,
    Cpu,
    Workflow,
} from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';
import TechBadge from '@/components/ui/TechBadge';
import Button from '@/components/ui/Button';

const BLUEPRINTS = [
    {
        id: 'saas-product',
        code: '01',
        label: 'Custom Web & SaaS Product',
        subtitle: 'Multi-tenant platforms, customer portals, and modular APIs.',
        serviceName: 'Software Development',
        serviceHref: '/services/product-software-engineering',
        contactParam: 'Software Development',
        engagementFit: 'Milestone Delivery or Retainer',
        icon: Code2,
        summary:
            'Built for founders and teams launching or modernizing a core software product with clean data models, role-based access, and maintainable frontend architecture.',
        layers: [
            {
                step: 'Layer 01',
                name: 'Web Application & Design System',
                detail: 'Responsive React / Next.js UI, accessible forms, and reusable component tokens.',
            },
            {
                step: 'Layer 02',
                name: 'API & Business Logic Layer',
                detail: 'Validated Node.js, NestJS, or FastAPI endpoints with auth and role permissions.',
            },
            {
                step: 'Layer 03',
                name: 'Relational Data & Cache',
                detail: 'Indexed PostgreSQL / MongoDB schemas paired with Redis caching.',
            },
            {
                step: 'Layer 04',
                name: 'CI/CD & Production Hosting',
                detail: 'Automated build checks, staging previews, and full repository handover.',
            },
        ],
        deliverables: [
            'Architecture blueprint & database schema',
            'Production-ready web app & documented APIs',
            'Full Git ownership & deployment runbook',
        ],
        stack: ['Next.js', 'React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Redis'],
    },
    {
        id: 'ai-assistant',
        code: '02',
        label: 'AI Assistant & RAG System',
        subtitle: 'Knowledge-grounded assistants, semantic search, and LLM apps.',
        serviceName: 'AI Engineering',
        serviceHref: '/services/ai-machine-learning',
        contactParam: 'AI Engineering',
        engagementFit: 'Discovery + Milestone Build',
        icon: Cpu,
        summary:
            'Designed for teams adding trustworthy AI features grounded in internal documentation, combining hybrid retrieval, strict validation, and safe fallbacks.',
        layers: [
            {
                step: 'Layer 01',
                name: 'Document Ingestion & Indexing',
                detail: 'Structured chunking, metadata tagging, and repeatable re-indexing jobs.',
            },
            {
                step: 'Layer 02',
                name: 'Hybrid Retrieval & Ranking',
                detail: 'Lexical + vector search with access-scope filtering before prompt injection.',
            },
            {
                step: 'Layer 03',
                name: 'Grounded LLM Orchestration',
                detail: 'Schema-validated responses, prompt-injection defenses, and source citations.',
            },
            {
                step: 'Layer 04',
                name: 'Rate Limits & Evaluation',
                detail: 'Redis rate limiting, usage logging, and clean handoff when confidence is low.',
            },
        ],
        deliverables: [
            'Retrieval & ingestion pipeline setup',
            'Guardrailed AI backend with rate limiting',
            'Interactive web interface & evaluation guide',
        ],
        stack: ['Python', 'FastAPI', 'Large Language Models', 'RAG', 'PostgreSQL', 'Redis'],
    },
    {
        id: 'workflow-automation',
        code: '03',
        label: 'Operational Workflow Automation',
        subtitle: 'Document processing, support triage, and human-in-the-loop agents.',
        serviceName: 'AI & Business Automation',
        serviceHref: '/services/business-process-automation',
        contactParam: 'AI Automation',
        engagementFit: 'Focused Workflow Sprint',
        icon: Workflow,
        summary:
            'Built to reduce repetitive manual coordination across inboxes, documents, CRMs, and internal portals while keeping human review checkpoints in control.',
        layers: [
            {
                step: 'Layer 01',
                name: 'Triggers & Intake Connectors',
                detail: 'Webhooks, form intakes, emails, or scheduled syncs from existing tools.',
            },
            {
                step: 'Layer 02',
                name: 'Parsing & Classification',
                detail: 'Structured extraction and intent routing combining deterministic rules + AI.',
            },
            {
                step: 'Layer 03',
                name: 'Human Approval Checkpoints',
                detail: 'Clear review queues and audit logs for sensitive or ambiguous decisions.',
            },
            {
                step: 'Layer 04',
                name: 'Downstream Sync & Retries',
                detail: 'Idempotent CRM/database updates with structured error alerts.',
            },
        ],
        deliverables: [
            'Mapped operational workflow & exception rules',
            'Automated worker pipeline & API integrations',
            'Audit logging & team handover guide',
        ],
        stack: ['Python', 'Node.js', 'AI Agents', 'REST APIs', 'PostgreSQL', 'Docker'],
    },
    {
        id: 'cloud-modernization',
        code: '04',
        label: 'Cloud & Architecture Modernization',
        subtitle: 'Containerization, CI/CD pipelines, security, and performance.',
        serviceName: 'Cloud Engineering',
        serviceHref: '/services/data-cloud-infrastructure',
        contactParam: 'Cloud Engineering',
        engagementFit: 'Technical Audit + Execution',
        icon: Cloud,
        summary:
            'Ideal for teams untangling fragile deployments, slow queries, or legacy hosting, establishing reproducible Docker builds, CI gates, and clear monitoring.',
        layers: [
            {
                step: 'Layer 01',
                name: 'Audit & Bottleneck Profile',
                detail: 'Review hosting topology, query plans, bundle weight, and security posture.',
            },
            {
                step: 'Layer 02',
                name: 'Containerized Environments',
                detail: 'Lean multi-stage Docker builds eliminating dev-to-production drift.',
            },
            {
                step: 'Layer 03',
                name: 'Automated CI/CD Gates',
                detail: 'Lint, build, and automated test pipelines with clean staging promotion.',
            },
            {
                step: 'Layer 04',
                name: 'Hardening & Observability',
                detail: 'Secret hygiene, HTTP security headers, backups, and health monitoring.',
            },
        ],
        deliverables: [
            'Architecture & security audit report',
            'Docker & GitHub Actions CI/CD pipelines',
            'Backup, logging & rollback documentation',
        ],
        stack: ['Docker', 'AWS', 'Vercel', 'GitHub Actions', 'PostgreSQL', 'Linux'],
    },
];

export default function SolutionBlueprint() {
    const [activeId, setActiveId] = useState(BLUEPRINTS[0].id);
    const active = BLUEPRINTS.find((b) => b.id === activeId) || BLUEPRINTS[0];

    return (
        <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-white border-t border-line">
            <div className="max-w-7xl mx-auto">
                <SectionHeader
                    eyebrow="Solution Blueprints"
                    title="Explore how we architect what you're building."
                    description="Choose a focus area below to inspect the system layers, deliverables, and stack we use to take products cleanly into production."
                    action={
                        <Button href="/pricing" variant="secondary" size="md" arrow>
                            Engagement Models
                        </Button>
                    }
                    className="mb-12"
                />

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
                    {/* Left Column: Interactive Blueprint Selector */}
                    <div
                        role="tablist"
                        aria-label="Solution blueprints"
                        className="lg:col-span-5 flex flex-col gap-3"
                    >
                        {BLUEPRINTS.map((item) => {
                            const Icon = item.icon;
                            const isSelected = item.id === active.id;

                            return (
                                <button
                                    key={item.id}
                                    type="button"
                                    role="tab"
                                    id={`blueprint-tab-${item.id}`}
                                    aria-selected={isSelected}
                                    aria-controls={`blueprint-panel-${item.id}`}
                                    onClick={() => setActiveId(item.id)}
                                    className={`group w-full text-left rounded-3xl p-5 sm:p-6 border transition-all duration-200 ${
                                        isSelected
                                            ? 'bg-forest text-white border-forest shadow-card'
                                            : 'bg-canvas text-forest border-line hover:bg-white hover:border-forest/25'
                                    }`}
                                >
                                    <div className="flex items-start gap-4">
                                        <div
                                            className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 border transition-colors ${
                                                isSelected
                                                    ? 'bg-white/10 border-white/15 text-lime-brand'
                                                    : 'bg-white border-line text-forest group-hover:bg-lime-soft'
                                            }`}
                                        >
                                            <Icon className="w-5 h-5" aria-hidden="true" />
                                        </div>

                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center justify-between gap-2 mb-1">
                                                <span
                                                    className={`font-heading text-[11px] font-bold uppercase tracking-[0.14em] ${
                                                        isSelected ? 'text-lime-brand' : 'text-sage'
                                                    }`}
                                                >
                                                    Blueprint {item.code}
                                                </span>
                                                <ArrowRight
                                                    className={`w-4 h-4 shrink-0 transition-transform ${
                                                        isSelected
                                                            ? 'text-lime-brand translate-x-0.5'
                                                            : 'text-ink-muted opacity-50 group-hover:opacity-100'
                                                    }`}
                                                    aria-hidden="true"
                                                />
                                            </div>
                                            <h3
                                                className={`font-heading text-base sm:text-lg font-bold leading-snug ${
                                                    isSelected ? 'text-white' : 'text-forest'
                                                }`}
                                            >
                                                {item.label}
                                            </h3>
                                            <p
                                                className={`text-xs sm:text-sm mt-1 leading-relaxed ${
                                                    isSelected ? 'text-white/75' : 'text-ink-muted'
                                                }`}
                                            >
                                                {item.subtitle}
                                            </p>
                                        </div>
                                    </div>
                                </button>
                            );
                        })}
                    </div>

                    {/* Right Column: Interactive Dark-Forest Architecture Workbench */}
                    <div className="lg:col-span-7 flex">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={active.id}
                                role="tabpanel"
                                id={`blueprint-panel-${active.id}`}
                                aria-labelledby={`blueprint-tab-${active.id}`}
                                initial={{ opacity: 0, y: 8 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -8 }}
                                transition={{ duration: 0.2 }}
                                className="w-full relative overflow-hidden rounded-3xl bg-forest text-white border border-forest-soft p-6 sm:p-8 lg:p-9 shadow-elevated flex flex-col justify-between"
                            >
                                <div
                                    className="absolute inset-0 dark-grid-bg opacity-60 pointer-events-none"
                                    aria-hidden="true"
                                />

                                <div className="relative z-10 space-y-6">
                                    {/* Top Header */}
                                    <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-white/10">
                                        <div className="flex items-center gap-2.5">
                                            <span
                                                className="w-2 h-2 rounded-full bg-lime-brand"
                                                aria-hidden="true"
                                            />
                                            <span className="font-heading text-xs font-bold uppercase tracking-[0.14em] text-lime-brand">
                                                {active.serviceName}
                                            </span>
                                        </div>
                                        <span className="px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-medium text-white/85">
                                            {active.engagementFit}
                                        </span>
                                    </div>

                                    <p className="text-sm sm:text-[15px] text-white/80 leading-relaxed">
                                        {active.summary}
                                    </p>

                                    {/* 4-Layer Architecture Diagram */}
                                    <div>
                                        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/55 mb-3">
                                            Reference System Architecture
                                        </p>
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                            {active.layers.map((layer) => (
                                                <div
                                                    key={layer.step}
                                                    className="rounded-2xl bg-white/[0.06] border border-white/12 p-4"
                                                >
                                                    <span className="font-mono text-[10px] uppercase tracking-wider text-lime-brand">
                                                        {layer.step}
                                                    </span>
                                                    <h4 className="font-heading text-sm font-bold text-white mt-1 mb-1">
                                                        {layer.name}
                                                    </h4>
                                                    <p className="text-xs text-white/70 leading-relaxed">
                                                        {layer.detail}
                                                    </p>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Deliverables & Stack */}
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-5 border-t border-white/10">
                                        <div>
                                            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/55 mb-2.5">
                                                Key Deliverables
                                            </p>
                                            <ul className="space-y-2">
                                                {active.deliverables.map((del) => (
                                                    <li
                                                        key={del}
                                                        className="flex items-start gap-2 text-xs text-white/85 leading-relaxed"
                                                    >
                                                        <CheckCircle2
                                                            className="w-3.5 h-3.5 text-lime-brand shrink-0 mt-0.5"
                                                            aria-hidden="true"
                                                        />
                                                        <span>{del}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>

                                        <div>
                                            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/55 mb-2.5">
                                                Core Technologies
                                            </p>
                                            <div className="flex flex-wrap gap-1.5">
                                                {active.stack.map((tech) => (
                                                    <TechBadge key={tech} variant="dark">
                                                        {tech}
                                                    </TechBadge>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Action Row */}
                                <div className="relative z-10 mt-7 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                                    <Button
                                        href={`/contact?service=${encodeURIComponent(active.contactParam)}`}
                                        variant="lime"
                                        size="md"
                                        arrow
                                    >
                                        Scope This Architecture
                                    </Button>
                                    <Button
                                        href={active.serviceHref}
                                        variant="ghost-dark"
                                        size="sm"
                                    >
                                        Explore {active.serviceName}
                                    </Button>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </section>
    );
}
