import {
    Activity,
    CheckCircle2,
    Cloud,
    Cpu,
    Database,
    Lock,
    ShieldCheck,
    Workflow,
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

const ARCHITECTURE_LAYERS = [
    {
        icon: Workflow,
        layer: 'Layer 01',
        title: 'Application & Interface Layer',
        desc: 'Modular React and Next.js web applications built with tokenized design systems, semantic markup, responsive breakpoints, and predictable client server state boundaries.',
        stack: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
        checks: [
            'Semantic HTML & WCAG 2.1 AA accessibility patterns',
            'Zero-overflow responsive layouts from 320px to 1920px',
            'Optimized WebP imagery, code splitting, and clean routing',
        ],
    },
    {
        icon: Cpu,
        layer: 'Layer 02',
        title: 'API & AI Orchestration Layer',
        desc: 'Validated Node.js, NestJS, and Python FastAPI endpoints coordinating core domain logic, LLM integrations, hybrid RAG retrieval, and asynchronous worker queues.',
        stack: ['Node.js', 'NestJS', 'Python', 'FastAPI', 'LLM & RAG'],
        checks: [
            'Strict schema validation and deterministic error semantics',
            'Grounded retrieval with prompt-injection guards and fallbacks',
            'Idempotent webhooks and queued background job retries',
        ],
    },
    {
        icon: Database,
        layer: 'Layer 03',
        title: 'Data Persistence & Caching Layer',
        desc: 'Normalized PostgreSQL, MySQL, or MongoDB data models paired with Redis for sliding window rate limiting, ephemeral state, and low latency caching.',
        stack: ['PostgreSQL', 'MongoDB', 'MySQL', 'Redis', 'pgvector'],
        checks: [
            'Indexed queries, connection pooling, and clean migrations',
            'Tenant isolation boundaries for multi-tenant SaaS systems',
            'Automated scheduled backups and verified restore paths',
        ],
    },
    {
        icon: Cloud,
        layer: 'Layer 04',
        title: 'Deployment & Observability Layer',
        desc: 'Multi stage Docker builds, GitHub Actions CI/CD gates, structured error logging, uptime probes, and clean cloud topology across AWS and Vercel.',
        stack: ['Docker', 'AWS', 'Vercel', 'GitHub Actions', 'Linux'],
        checks: [
            'Automated lint, build, and smoke-test gates before release',
            'Isolated staging environments matching production parity',
            'Clear operational runbooks and zero vendor lock-in',
        ],
    },
];

const LIFECYCLE_FLOW = [
    {
        step: '01',
        title: 'Edge & Security Gate',
        desc: 'HTTPS/HSTS enforcement, Content-Security-Policy headers, payload size caps, and Redis rate limiting filter abusive traffic early.',
    },
    {
        step: '02',
        title: 'Validated Domain API',
        desc: 'Strict schema validation, role based authorization checks, and clean service boundaries process requests safely.',
    },
    {
        step: '03',
        title: 'Data & AI Execution',
        desc: 'Indexed database queries, cached lookups, and grounded RAG or LLM calls execute with clear timeouts and fallback paths.',
    },
    {
        step: '04',
        title: 'Telemetry & Audit Logs',
        desc: 'Structured logs, latency metrics, and sanitized error reporting surface issues immediately without exposing sensitive PII.',
    },
];

const SECURITY_PRACTICES = [
    {
        icon: Lock,
        title: 'Environment & Secret Hygiene',
        desc: 'Private API keys, database URLs, and tokens stay strictly server side in environment vaults, never committed to Git or exposed in browser bundles.',
    },
    {
        icon: ShieldCheck,
        title: 'Defense in Depth Controls',
        desc: 'Strict Content-Security-Policy headers, CSRF safe API design, server side input validation, request caps, and Redis rate limiting on public routes.',
    },
    {
        icon: Activity,
        title: 'Resilient Failure Handling',
        desc: 'Graceful degradation, explicit timeout budgets, human escalation paths for AI workflows, and clean HTTP status handling keep systems dependable.',
    },
];

export default function Platform() {
    return (
        <>
            <SEO
                title="Engineering Platform & Architecture | Codiora Tech"
                description="How Codiora Tech layers frontend applications, APIs, AI orchestration, databases, security controls, and cloud infrastructure into dependable production systems."
                canonicalPath="/platform"
                breadcrumbs={[{ label: 'Platform Architecture', href: '/platform' }]}
            />

            <PageHeader
                eyebrow="Architecture"
                title="How we structure resilient software & AI systems."
                description="A clean separation of concerns across UI, API orchestration, data persistence, and cloud security keeps products adaptable, fast, and maintainable as your business evolves."
                breadcrumbs={[{ label: 'Platform Architecture', href: '/platform' }]}
                actions={
                    <>
                        <Button href="/case-studies" variant="primary" size="md" arrow>
                            Explore Case Studies
                        </Button>
                        <Button href="/services/data-cloud-infrastructure" variant="secondary" size="md">
                            Data &amp; Cloud Infrastructure
                        </Button>
                    </>
                }
            />

            {/* Four System Architecture Layers */}
            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-[#FAFBF8]">
                <div className="max-w-7xl mx-auto">
                    <SectionHeader
                        eyebrow="System Layers"
                        title="Four clean architectural layers."
                        description="Every platform we engineer follows clear layer boundaries so frontend polish, backend logic, AI pipelines, and cloud infrastructure stay independent and testable."
                        className="mb-12 sm:mb-14"
                    />

                    <StaggerContainer stagger={0.08} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {ARCHITECTURE_LAYERS.map((layer) => {
                            const Icon = layer.icon;
                            return (
                                <StaggerItem key={layer.title} y={22}>
                                    <div className="h-full bg-white border border-line rounded-[24px] p-7 sm:p-8 shadow-soft flex flex-col justify-between">
                                        <div>
                                            <div className="flex items-center justify-between gap-3 mb-6">
                                                <div className="w-12 h-12 rounded-full bg-[#E5EFE0] border border-[#D4E3CC] text-forest flex items-center justify-center">
                                                    <Icon className="w-5 h-5" aria-hidden="true" />
                                                </div>
                                                <span className="font-heading text-xs font-semibold uppercase tracking-wider text-sage">
                                                    {layer.layer}
                                                </span>
                                            </div>

                                            <h3 className="font-heading text-xl sm:text-2xl font-medium tracking-[-0.02em] text-[#0D1410] mb-3">
                                                {layer.title}
                                            </h3>
                                            <p className="text-sm text-ink-muted leading-relaxed mb-5">
                                                {layer.desc}
                                            </p>

                                            <div className="flex flex-wrap gap-1.5 mb-6">
                                                {layer.stack.map((tech) => (
                                                    <TechBadge key={tech} variant="light">
                                                        {tech}
                                                    </TechBadge>
                                                ))}
                                            </div>
                                        </div>

                                        <ul className="pt-5 border-t border-line space-y-2.5">
                                            {layer.checks.map((item) => (
                                                <li
                                                    key={item}
                                                    className="flex items-start gap-2.5 text-xs sm:text-sm text-ink-secondary leading-relaxed"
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
                                </StaggerItem>
                            );
                        })}
                    </StaggerContainer>
                </div>
            </section>

            {/* Request & Data Lifecycle */}
            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-white border-t border-line">
                <div className="max-w-7xl mx-auto">
                    <SectionHeader
                        eyebrow="Request Lifecycle"
                        title="Built for predictability from edge to database."
                        description="How a typical production request travels through validation, orchestration, persistence, and monitoring."
                        className="mb-12 sm:mb-14"
                    />

                    <StaggerContainer stagger={0.08} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                        {LIFECYCLE_FLOW.map((item) => (
                            <StaggerItem key={item.step} y={20}>
                                <div className="h-full bg-[#F9FAF8] border border-line rounded-[24px] p-6 sm:p-7">
                                    <span className="inline-block font-heading text-2xl font-medium text-sage mb-4">
                                        {item.step}
                                    </span>
                                    <h3 className="font-heading text-lg font-medium tracking-[-0.015em] text-[#0D1410] mb-2">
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

            {/* Dark-Forest Security Baseline */}
            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-[#FAFBF8] border-t border-line">
                <div className="max-w-7xl mx-auto">
                    <ScrollReveal y={22}>
                        <div className="rounded-[32px] bg-[#17221B] text-white p-7 sm:p-12 lg:p-14 shadow-elevated">
                            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-10 sm:mb-12">
                                <div className="lg:col-span-7">
                                    <span className="inline-block text-xs font-semibold uppercase tracking-[0.14em] text-lime-brand mb-3">
                                        Security Baseline
                                    </span>
                                    <h2 className="font-heading text-3xl sm:text-4xl lg:text-[2.75rem] font-medium tracking-[-0.03em] leading-[1.1] text-white">
                                        Practical security engineered into every layer.
                                    </h2>
                                </div>
                                <div className="lg:col-span-5">
                                    <p className="text-sm sm:text-[15px] text-white/75 leading-relaxed">
                                        Security is never bolted on at launch. These baseline protections ship by default across our web platforms, APIs, and AI integrations.
                                    </p>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                                {SECURITY_PRACTICES.map((item) => {
                                    const Icon = item.icon;
                                    return (
                                        <div
                                            key={item.title}
                                            className="rounded-2xl bg-white/[0.06] border border-white/10 p-6 sm:p-7"
                                        >
                                            <Icon
                                                className="w-5 h-5 text-lime-brand mb-4"
                                                aria-hidden="true"
                                            />
                                            <h3 className="font-heading text-lg font-medium text-white mb-2">
                                                {item.title}
                                            </h3>
                                            <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
                                                {item.desc}
                                            </p>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </ScrollReveal>
                </div>
            </section>

            <CtaSection
                eyebrow="Architecture Review"
                title="Need an Architectural Review for Your Software Platform?"
                description="Share your current stack or product blueprint and let us evaluate the cleanest, most maintainable path forward."
                primaryLabel="Start a Conversation"
                primaryHref="/contact"
            />
        </>
    );
}
