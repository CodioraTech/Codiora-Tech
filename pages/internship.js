import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import {
    ArrowRight,
    Award,
    Calendar,
    Check,
    Clock,
    Cloud,
    Code2,
    Copy,
    Cpu,
    Layers,
    Lock,
    Mail,
    Rocket,
    Server,
    Users,
    Wallet,
} from 'lucide-react';
import SEO from '@/components/SEO';
import Breadcrumbs from '@/components/Breadcrumbs';
import SectionHeader from '@/components/ui/SectionHeader';
import TechBadge from '@/components/ui/TechBadge';
import {
    ScrollReveal,
    StaggerContainer,
    StaggerItem,
} from '@/components/ui/MotionPrimitives';
import { COHORT_INTAKES, evaluateCohortSchedule } from '@/lib/internshipSchedule';
import { SITE_CONFIG } from '@/lib/siteConfig';

export { COHORT_INTAKES };

export const INTERNSHIP_TRACKS = [
    {
        slug: 'frontend-engineering',
        title: 'Frontend Engineering',
        iconKey: 'code',
        duration: '16 Weeks',
        location: 'Dhaka / Hybrid or Remote',
        summary:
            'Architect pixel-perfect, accessible, and high-performance user interfaces using React, Next.js, and Framer Motion.',
        skills: ['React', 'Next.js', 'Tailwind CSS', 'Framer Motion', 'TypeScript'],
        learnings: [
            'Component architecture and reusable design system patterns in React and Next.js',
            'Responsive layouts, semantic HTML, smooth motion, and practical WCAG accessibility',
            'API integration, loading and error states, and Core Web Vitals performance hygiene',
        ],
        requirements: [
            'Solid fundamentals in HTML, CSS, and modern JavaScript (ES6+)',
            'Personal or academic projects built with React or Next.js',
            'Comfort using Git and collaborating through pull requests',
        ],
    },
    {
        slug: 'backend-systems',
        title: 'Backend Systems',
        iconKey: 'server',
        duration: '16 Weeks',
        location: 'Dhaka / Hybrid or Remote',
        summary:
            'Construct scalable microservices, low-latency REST/gRPC endpoints, and optimized database architectures.',
        skills: ['Node.js', 'Go', 'PostgreSQL', 'Redis', 'REST & gRPC'],
        learnings: [
            'Designing clean REST and gRPC API contracts, validation, and authentication flows',
            'PostgreSQL schema design, query optimization, and Redis caching patterns',
            'Automated testing, structured error handling, and API security fundamentals',
        ],
        requirements: [
            'Working familiarity with Node.js, Go, or Python backend development',
            'Solid understanding of relational databases and HTTP fundamentals',
            'GitHub portfolio showing backend or API coursework and projects',
        ],
    },
    {
        slug: 'ai-data-science',
        title: 'AI & Data Science',
        iconKey: 'cpu',
        duration: '16 Weeks',
        location: 'Dhaka / Hybrid or Remote',
        summary:
            'Build cutting-edge AI pipelines, fine-tune models, implement RAG architectures, and harness Vector databases.',
        skills: ['Python', 'PyTorch', 'LangChain', 'Vector DBs', 'RAG'],
        learnings: [
            'Structuring hybrid RAG retrieval pipelines, prompt evaluation, and safety guardrails',
            'Integrating LLM APIs cleanly with structured outputs, rate limits, and fallbacks',
            'Exposing Python ML and AI workflows reliably to production web frontends',
        ],
        requirements: [
            'Strong Python fundamentals and curiosity about practical AI engineering',
            'Familiarity with APIs, JSON schemas, and data preparation workflows',
            'Academic or personal experiments with ML, NLP, or LLM tooling',
        ],
    },
    {
        slug: 'full-stack-developer',
        title: 'Full Stack Developer',
        iconKey: 'layers',
        duration: '16 Weeks',
        location: 'Dhaka / Hybrid or Remote',
        summary:
            'Master the complete software engineering lifecycle from modern frontend interfaces to scalable backend infrastructure.',
        skills: ['Next.js', 'TypeScript', 'Node.js', 'Prisma', 'MongoDB'],
        learnings: [
            'End-to-end feature ownership from database schema and APIs to polished UI',
            'Weekly code reviews, debugging, and live staging deployment workflows',
            'Writing clear technical documentation and maintainable modular code',
        ],
        requirements: [
            'Hands-on project experience with JavaScript or TypeScript and React',
            'Working familiarity with building APIs and querying SQL or NoSQL databases',
            'Clear written communication and eagerness to ship real software',
        ],
    },
    {
        slug: 'devops-engineer',
        title: 'DevOps Engineer',
        iconKey: 'cloud',
        duration: '16 Weeks',
        location: 'Dhaka / Hybrid or Remote',
        summary:
            'Automate build pipelines, containerize enterprise apps, and manage cloud infrastructure across AWS and Docker.',
        skills: ['AWS', 'Docker', 'CI/CD', 'Linux', 'Terraform'],
        learnings: [
            'Authoring lean multi-stage Dockerfiles and reproducible staging environments',
            'Configuring automated lint, build, and smoke-test CI/CD pipelines',
            'Cloud infrastructure basics, secret hygiene, logging, and backup verification',
        ],
        requirements: [
            'Basic comfort with Linux CLI, Git, and networking fundamentals',
            'Interest in Docker, Terraform, CI/CD, and cloud platforms like AWS',
            'Methodical troubleshooting mindset and attention to reliability',
        ],
    },
];

const TRACK_ICONS = {
    code: Code2,
    server: Server,
    cpu: Cpu,
    layers: Layers,
    cloud: Cloud,
};

const HERO_METRICS = [
    { value: '3x / Yr', label: 'Hiring Cycles' },
    { value: '100%', label: 'Paid Stipend' },
    { value: '1-on-1', label: 'Staff Mentorship' },
    { value: '80%+', label: 'Full-Time Hire' },
];

const PROGRAM_PERKS = [
    {
        icon: Wallet,
        title: 'Competitive Monthly Stipend',
        desc: 'We believe talent deserves fair pay. Every intern receives a guaranteed, prompt monthly stipend with performance bonuses.',
    },
    {
        icon: Users,
        title: '1-on-1 Senior Mentorship',
        desc: 'Pair directly with principal engineers and architects. Weekly code reviews, design critiques, and career roadmap guidance.',
    },
    {
        icon: Rocket,
        title: 'Real Production Code',
        desc: 'No dummy exercises or synthetic homework. You will ship features to production environments used by real clients.',
    },
    {
        icon: Award,
        title: 'Full-Time Conversion Track',
        desc: 'High-performing interns receive fast-tracked offers to join Codiora Tech as full-time Junior Software Engineers upon cohort completion.',
    },
];

const HIRING_STEPS = [
    {
        step: '01',
        title: 'Window Application',
        desc: 'Apply during our scheduled annual intake windows: Nov 01 to Dec 25, Mar 01 to Apr 25, or Jul 01 to Aug 25.',
    },
    {
        step: '02',
        title: 'Code Challenge',
        desc: 'Complete a real-world asynchronous coding assessment designed to evaluate problem-solving and architectural thinking.',
    },
    {
        step: '03',
        title: 'Technical Deep-Dive',
        desc: 'A 45-minute conversation with our technical founders to discuss your code, passions, and engineering mindset.',
    },
    {
        step: '04',
        title: 'Cohort Onboarding',
        desc: 'Receive your formal offer and onboard with your batch at the start of the January, May, or September cohort.',
    },
];

function AnimatedRim({ layoutId, active, reducedMotion }) {
    if (!active) return null;
    return (
        <motion.div
            layoutId={reducedMotion ? undefined : layoutId}
            aria-hidden="true"
            transition={
                reducedMotion
                    ? { duration: 0.15 }
                    : { type: 'spring', stiffness: 300, damping: 28 }
            }
            className="pointer-events-none absolute -inset-[2px] rounded-[25px] p-[2px] bg-[linear-gradient(135deg,rgba(255,255,255,0.65)_0%,#C7D3C4_22%,#8F9F8B_50%,#EFF3EE_78%,#B7C4B4_100%)] shadow-[0_24px_46px_-24px_rgba(92,118,88,0.34)] z-0"
        >
            <div className="w-full h-full rounded-[23px] bg-gradient-to-b from-[#F5F9F2] via-[#F9FBF7] to-[#F4F8F1]" />
        </motion.div>
    );
}

export async function getStaticProps() {
    return {
        props: {
            initialSchedule: evaluateCohortSchedule(new Date()),
        },
    };
}

export default function Internship({ initialSchedule }) {
    const prefersReducedMotion = useReducedMotion();
    const [schedule, setSchedule] = useState(
        () => initialSchedule || evaluateCohortSchedule(new Date())
    );
    const [activeIntakeIdx, setActiveIntakeIdx] = useState(
        () => (initialSchedule ? initialSchedule.highlightedIndex : 1)
    );
    const [activeTrackIdx, setActiveTrackIdx] = useState(null);
    const [copied, setCopied] = useState(false);

    // Re-evaluate automatically on client so annual windows open/close without rebuilding
    useEffect(() => {
        const live = evaluateCohortSchedule(new Date());
        setSchedule(live);
        setActiveIntakeIdx(live.highlightedIndex);
    }, []);

    const careersEmail = SITE_CONFIG.contact.careersEmail;
    const { cohorts, openCohort, nextCohort, anyOpen } = schedule;

    const handleCopyEmail = () => {
        if (typeof navigator !== 'undefined' && navigator.clipboard) {
            navigator.clipboard.writeText(careersEmail);
            setCopied(true);
            setTimeout(() => setCopied(false), 3000);
        }
    };

    const activeApplyHref = openCohort
        ? `mailto:${careersEmail}?subject=${encodeURIComponent(
              `Internship Application (${openCohort.month} Cohort) - Codiora Tech`
          )}`
        : null;

    return (
        <>
            <SEO
                title="Engineering Internship Program | Codiora Tech"
                description="Launch your engineering career at Codiora Tech. Paid internship program with 3 scheduled annual intakes in January, May, and September across 5 engineering tracks."
                canonicalPath="/internship"
                breadcrumbs={[{ label: 'Internship', href: '/internship' }]}
            />

            {/* ============================================================
                1. FRAMED SOFT-SAGE HERO + SCHEDULED ADMISSIONS PANEL
            ============================================================ */}
            <section className="bg-white pt-24 sm:pt-28 pb-8 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    <div className="relative overflow-hidden rounded-[26px] sm:rounded-[34px] bg-gradient-to-br from-[#EEF4E9] via-[#F6F9F3] to-[#E2EDD9] border border-[#D8E5CE] px-6 py-10 sm:px-11 sm:py-14 lg:px-14 lg:py-16">
                        <div
                            className="absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-[#CDE6B5]/45 blur-3xl pointer-events-none"
                            aria-hidden="true"
                        />

                        <div className="relative z-10">
                            <div className="mb-6">
                                <Breadcrumbs
                                    items={[{ label: 'Internship', href: '/internship' }]}
                                    flush
                                />
                            </div>

                            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                                {/* Left Hero Editorial Copy & Key Metrics */}
                                <ScrollReveal y={18} duration={0.55} className="lg:col-span-7">
                                    <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white border border-line text-[11px] sm:text-xs font-semibold uppercase tracking-[0.12em] text-forest mb-6 shadow-sm">
                                        {anyOpen ? (
                                            <span className="relative flex h-2 w-2" aria-hidden="true">
                                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sage opacity-75" />
                                                <span className="relative inline-flex rounded-full h-2 w-2 bg-forest" />
                                            </span>
                                        ) : (
                                            <span className="w-2 h-2 rounded-full bg-ink-muted" aria-hidden="true" />
                                        )}
                                        <span>
                                            {anyOpen
                                                ? `${openCohort.month} Cohort Open · ${openCohort.windowLabel}`
                                                : `Applications Closed · Next Window: ${nextCohort.windowLabel}`}
                                        </span>
                                    </div>

                                    <h1 className="font-heading text-4xl sm:text-5xl lg:text-[3.75rem] font-medium tracking-[-0.035em] leading-[1.05] text-[#0D1410]">
                                        The Engineering{' '}
                                        <span className="text-sage">Incubator</span>
                                    </h1>

                                    <p className="mt-5 text-base sm:text-lg text-ink-muted leading-relaxed max-w-2xl">
                                        We don&apos;t do coffee-run internships. From week two, you will architect production-grade software, break things in staging, and learn directly from staff architects.
                                    </p>

                                    {/* 4-Column Editorial Metric Strip */}
                                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 mt-8 pt-8 border-t border-[#D3E0C9]">
                                        {HERO_METRICS.map((item) => (
                                            <div key={item.label}>
                                                <div className="font-heading text-2xl sm:text-3xl font-medium tracking-[-0.03em] text-[#0D1410]">
                                                    {item.value}
                                                </div>
                                                <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-sage">
                                                    {item.label}
                                                </p>
                                            </div>
                                        ))}
                                    </div>
                                </ScrollReveal>

                                {/* Right Floating Automated Schedule Card */}
                                <ScrollReveal y={22} delay={0.08} className="lg:col-span-5">
                                    <div className="bg-white border border-line rounded-[24px] p-6 sm:p-7 shadow-card">
                                        <div className="flex items-center justify-between gap-3 mb-4">
                                            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
                                                Admissions Status
                                            </span>
                                            {anyOpen ? (
                                                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E3EEDB] text-forest text-[11px] font-semibold uppercase tracking-wider">
                                                    <span className="w-1.5 h-1.5 rounded-full bg-forest" aria-hidden="true" />
                                                    {openCohort.month} Open
                                                </span>
                                            ) : (
                                                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F4F6F3] border border-line text-ink-muted text-[11px] font-semibold uppercase tracking-wider">
                                                    <Clock className="w-3 h-3" aria-hidden="true" />
                                                    Currently Closed
                                                </span>
                                            )}
                                        </div>

                                        <h2 className="font-heading text-xl sm:text-2xl font-medium tracking-[-0.02em] text-[#0D1410]">
                                            Scheduled Cohort Windows
                                        </h2>
                                        <p className="mt-2 text-xs sm:text-sm text-ink-muted leading-relaxed">
                                            {anyOpen
                                                ? `Applications for the ${openCohort.month} Cohort are open now (${openCohort.windowLabel}). Submit your profile before the window closes.`
                                                : `All intake windows are currently closed. Next scheduled window opens ${nextCohort.openStartLabel} (${nextCohort.windowLabel}) for the ${nextCohort.month} Cohort.`}
                                        </p>

                                        <div className="mt-5 pt-5 border-t border-line">
                                            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-sage mb-3">
                                                Annual Application Windows
                                            </p>
                                            <div className="space-y-2.5">
                                                {cohorts.map((intake) => (
                                                    <div
                                                        key={intake.id}
                                                        className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-[#F9FAF8] border border-line/80 text-xs"
                                                    >
                                                        <div className="flex items-center gap-2 min-w-0">
                                                            <Calendar
                                                                className="w-3.5 h-3.5 text-sage shrink-0"
                                                                aria-hidden="true"
                                                            />
                                                            <div className="min-w-0">
                                                                <span className="font-semibold text-[#0D1410] block leading-tight">
                                                                    {intake.month} Cohort
                                                                </span>
                                                                <span className="text-[11px] text-ink-muted">
                                                                    {intake.windowLabel}
                                                                </span>
                                                            </div>
                                                        </div>
                                                        <span
                                                            className={`px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider shrink-0 ${
                                                                intake.isOpen
                                                                    ? 'bg-[#E3EEDB] text-forest'
                                                                    : 'bg-white border border-line text-ink-muted'
                                                            }`}
                                                        >
                                                            {intake.isOpen ? 'Open' : 'Closed'}
                                                        </span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>

                                        {anyOpen ? (
                                            <a
                                                href="#apply-now"
                                                className="mt-6 w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-forest hover:bg-sage text-white text-sm font-semibold transition-colors shadow-soft"
                                            >
                                                <span>Apply for {openCohort.month} Cohort</span>
                                                <ArrowRight className="w-4 h-4" aria-hidden="true" />
                                            </a>
                                        ) : (
                                            <a
                                                href="#cohort-schedule"
                                                className="mt-6 w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#F4F6F3] hover:bg-[#E7ECE5] border border-line text-forest text-sm font-semibold transition-colors"
                                            >
                                                <Clock className="w-4 h-4 text-sage" aria-hidden="true" />
                                                <span>Next Window: {nextCohort.openStartLabel}</span>
                                            </a>
                                        )}
                                    </div>
                                </ScrollReveal>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ============================================================
                2. ANNUAL COHORT SCHEDULE — AUTO-SCHEDULED WINDOWS
            ============================================================ */}
            <section
                id="cohort-schedule"
                className="scroll-mt-24 py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-white"
            >
                <div className="max-w-7xl mx-auto">
                    <SectionHeader
                        eyebrow="Annual Cohort Schedule"
                        title="3 Cohort Intakes Every Year"
                        description="Applications open automatically during each cohort's scheduled window (Asia/Dhaka time): Nov 01 to Dec 25 for January, Mar 01 to Apr 25 for May, and Jul 01 to Aug 25 for September."
                        className="mb-12 sm:mb-14"
                    />

                    <StaggerContainer
                        stagger={0.1}
                        className="grid grid-cols-1 md:grid-cols-3 gap-6"
                        onMouseLeave={() => setActiveIntakeIdx(schedule.highlightedIndex)}
                    >
                        {cohorts.map((intake, idx) => {
                            const isHighlighted = activeIntakeIdx === idx;
                            const intakeMailHref = `mailto:${careersEmail}?subject=${encodeURIComponent(
                                `Internship Application (${intake.month} Cohort) - Codiora Tech`
                            )}`;

                            return (
                                <StaggerItem key={intake.id} y={22}>
                                    <div
                                        onMouseEnter={() => setActiveIntakeIdx(idx)}
                                        className={`group relative rounded-[24px] p-7 sm:p-8 flex flex-col justify-between h-full transition-transform duration-300 ${
                                            isHighlighted
                                                ? '-translate-y-1'
                                                : 'bg-[#F9FAF8] border border-line'
                                        }`}
                                    >
                                        <AnimatedRim
                                            layoutId="internship-intake-rim"
                                            active={isHighlighted}
                                            reducedMotion={prefersReducedMotion}
                                        />

                                        <div className="relative z-10">
                                            <div className="flex items-center justify-between gap-2 mb-6">
                                                <TechBadge variant={intake.isOpen ? 'lime' : 'light'}>
                                                    {intake.badge}
                                                </TechBadge>
                                                <span className="text-xs font-medium text-ink-muted">
                                                    {intake.tag}
                                                </span>
                                            </div>

                                            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-sage">
                                                Intake Month
                                            </p>
                                            <h3 className="font-heading text-2xl sm:text-[2rem] font-medium tracking-[-0.025em] text-[#0D1410] mt-1">
                                                {intake.month}
                                            </h3>
                                            <p className="text-xs sm:text-sm text-ink-muted mt-1.5">
                                                {intake.cohort} · {intake.dates}
                                            </p>

                                            <div className="mt-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-line/90 text-xs font-medium text-forest">
                                                <Calendar className="w-3.5 h-3.5 text-sage shrink-0" aria-hidden="true" />
                                                <span>Window: {intake.windowLabel}</span>
                                            </div>

                                            <div className="mt-4 p-4 sm:p-5 rounded-2xl bg-white/90 border border-line/80">
                                                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-forest mb-1.5">
                                                    Key Curriculum Focus
                                                </p>
                                                <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                                                    {intake.focus}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="relative z-10 mt-6 pt-5 border-t border-line flex items-center justify-between gap-3">
                                            {intake.isOpen ? (
                                                <>
                                                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-forest">
                                                        <span className="w-1.5 h-1.5 rounded-full bg-forest" aria-hidden="true" />
                                                        Applications Open
                                                    </span>
                                                    <a
                                                        href={intakeMailHref}
                                                        className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-forest hover:text-sage transition-colors"
                                                    >
                                                        <span>Apply for {intake.month}</span>
                                                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                                                    </a>
                                                </>
                                            ) : (
                                                <>
                                                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted">
                                                        <Lock className="w-3.5 h-3.5 text-ink-muted" aria-hidden="true" />
                                                        Applications Closed
                                                    </span>
                                                    <span className="text-xs font-semibold text-ink-muted">
                                                        Opens {intake.openStartLabel}
                                                    </span>
                                                </>
                                            )}
                                        </div>
                                    </div>
                                </StaggerItem>
                            );
                        })}
                    </StaggerContainer>
                </div>
            </section>

            {/* ============================================================
                3. SPECIALIZED TRACKS — CHOOSE YOUR ENGINEERING TRACK
            ============================================================ */}
            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-[#FAFBF8] border-t border-line">
                <div className="max-w-7xl mx-auto">
                    <SectionHeader
                        eyebrow="Specialized Tracks"
                        title="Choose Your Engineering Track"
                        description="Explore each track curriculum to prepare your portfolio ahead of the next scheduled cohort window. All tracks run across January, May, and September cohorts."
                        className="mb-12 sm:mb-14"
                    />

                    <StaggerContainer
                        stagger={0.08}
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                        onMouseLeave={() => setActiveTrackIdx(null)}
                    >
                        {INTERNSHIP_TRACKS.map((track, idx) => {
                            const Icon = TRACK_ICONS[track.iconKey] || Code2;
                            const isHovered = activeTrackIdx === idx;

                            return (
                                <StaggerItem key={track.slug} y={22}>
                                    <Link
                                        href={`/internship/${track.slug}`}
                                        onMouseEnter={() => setActiveTrackIdx(idx)}
                                        onFocus={() => setActiveTrackIdx(idx)}
                                        className={`group relative rounded-[24px] p-7 sm:p-8 flex flex-col justify-between h-full transition-transform duration-300 ${
                                            isHovered
                                                ? '-translate-y-1'
                                                : 'bg-white border border-line'
                                        }`}
                                    >
                                        <AnimatedRim
                                            layoutId="internship-track-rim"
                                            active={isHovered}
                                            reducedMotion={prefersReducedMotion}
                                        />

                                        <div className="relative z-10">
                                            <div className="flex items-center justify-between gap-3 mb-7">
                                                <div className="w-12 h-12 rounded-full bg-[#9BB08E] text-white flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                                                    <Icon className="w-5 h-5" aria-hidden="true" />
                                                </div>
                                                {anyOpen ? (
                                                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EEF4E9] border border-[#D4E3CC] text-[11px] font-semibold uppercase tracking-wider text-forest">
                                                        <span className="w-1.5 h-1.5 rounded-full bg-forest" aria-hidden="true" />
                                                        {openCohort.month} Open
                                                    </span>
                                                ) : (
                                                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F4F6F3] border border-line text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                                                        <Clock className="w-3 h-3" aria-hidden="true" />
                                                        Opens {nextCohort.openStartLabel}
                                                    </span>
                                                )}
                                            </div>

                                            <h3 className="font-heading text-xl sm:text-[1.45rem] font-medium tracking-[-0.02em] text-[#0D1410] mb-3 group-hover:text-sage transition-colors">
                                                {track.title}
                                            </h3>

                                            <p className="text-sm text-ink-muted leading-relaxed mb-6">
                                                {track.summary}
                                            </p>

                                            <div className="flex flex-wrap gap-1.5 mb-6">
                                                {track.skills.map((skill) => (
                                                    <TechBadge key={skill} variant="light">
                                                        {skill}
                                                    </TechBadge>
                                                ))}
                                            </div>
                                        </div>

                                        <div className="relative z-10 pt-5 border-t border-line flex items-center justify-between gap-3 text-xs">
                                            <span className="font-medium uppercase tracking-wider text-ink-muted">
                                                3 Intakes / Year
                                            </span>
                                            <span className="inline-flex items-center gap-1.5 font-semibold text-forest group-hover:text-sage transition-colors">
                                                <span>
                                                    {anyOpen ? 'View Curriculum & Apply' : 'View Curriculum'}
                                                </span>
                                                <ArrowRight
                                                    className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1"
                                                    aria-hidden="true"
                                                />
                                            </span>
                                        </div>
                                    </Link>
                                </StaggerItem>
                            );
                        })}
                    </StaggerContainer>
                </div>
            </section>

            {/* ============================================================
                4. THE CODIORA ADVANTAGE — WHAT MAKES OUR INTERNSHIP DIFFERENT
            ============================================================ */}
            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-white border-t border-line">
                <div className="max-w-7xl mx-auto">
                    <SectionHeader
                        eyebrow="The Codiora Advantage"
                        title="What Makes Our Internship Different"
                        description="Structured around fair compensation, direct senior mentorship, real shipping velocity, and a clear path into full-time engineering."
                        className="mb-12 sm:mb-14"
                    />

                    <StaggerContainer
                        stagger={0.08}
                        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
                    >
                        {PROGRAM_PERKS.map((perk) => {
                            const Icon = perk.icon;
                            return (
                                <StaggerItem key={perk.title} y={20}>
                                    <div className="h-full bg-[#F9FAF8] border border-line rounded-[24px] p-6 sm:p-7 hover:bg-white hover:border-forest/20 hover:shadow-card transition-all duration-300">
                                        <div className="w-11 h-11 rounded-full bg-[#E5EFE0] border border-[#D4E3CC] text-forest flex items-center justify-center mb-6">
                                            <Icon className="w-5 h-5" aria-hidden="true" />
                                        </div>
                                        <h3 className="font-heading text-lg font-medium tracking-[-0.02em] text-[#0D1410] mb-2.5">
                                            {perk.title}
                                        </h3>
                                        <p className="text-sm text-ink-muted leading-relaxed">
                                            {perk.desc}
                                        </p>
                                    </div>
                                </StaggerItem>
                            );
                        })}
                    </StaggerContainer>
                </div>
            </section>

            {/* ============================================================
                5. APPLICATION JOURNEY — HOW WE EVALUATE & ONBOARD
            ============================================================ */}
            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-[#FAFBF8] border-t border-line">
                <div className="max-w-7xl mx-auto">
                    <ScrollReveal y={22}>
                        <div className="rounded-[32px] bg-[#17221B] text-white p-7 sm:p-12 lg:p-14 shadow-elevated">
                            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-10 sm:mb-12">
                                <div className="lg:col-span-7">
                                    <span className="inline-block text-xs font-semibold uppercase tracking-[0.14em] text-lime-brand mb-3">
                                        Application Journey
                                    </span>
                                    <h2 className="font-heading text-3xl sm:text-4xl lg:text-[2.75rem] font-medium tracking-[-0.03em] leading-[1.1] text-white">
                                        How We Evaluate &amp; Onboard
                                    </h2>
                                </div>
                                <div className="lg:col-span-5">
                                    <p className="text-sm sm:text-[15px] text-white/75 leading-relaxed">
                                        A straightforward four-step engineering evaluation focused on real code, clear thinking, and genuine curiosity rather than trick puzzles.
                                    </p>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                                {HIRING_STEPS.map((item) => (
                                    <div
                                        key={item.step}
                                        className="rounded-2xl bg-white/[0.06] border border-white/10 p-6 flex flex-col justify-between"
                                    >
                                        <div>
                                            <span className="inline-block font-heading text-2xl sm:text-3xl font-medium text-lime-brand mb-4">
                                                {item.step}
                                            </span>
                                            <h3 className="font-heading text-lg font-medium text-white mb-2.5">
                                                {item.title}
                                            </h3>
                                            <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
                                                {item.desc}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </ScrollReveal>
                </div>
            </section>

            {/* ============================================================
                6. DIRECT APPLICATION CTA (AUTOMATICALLY OPENS / CLOSES)
            ============================================================ */}
            <section
                id="apply-now"
                className="scroll-mt-24 relative bg-white pt-6 sm:pt-8 pb-4 sm:pb-6"
            >
                <div
                    className="relative overflow-hidden w-full text-white py-16 sm:py-24 lg:py-28 px-5 sm:px-8 lg:px-10"
                    style={{
                        background:
                            'linear-gradient(112deg, #62735E 0%, #74856F 34%, #95A88E 63%, #C4D6B8 85%, #DDEBD2 100%)',
                    }}
                >
                    <div
                        className="absolute inset-0 pointer-events-none"
                        style={{
                            background:
                                'radial-gradient(circle at 86% 84%, rgba(236, 245, 228, 0.82) 0%, rgba(214, 229, 202, 0.36) 36%, rgba(214, 229, 202, 0) 68%)',
                        }}
                        aria-hidden="true"
                    />
                    <div
                        className="absolute inset-0 pointer-events-none"
                        style={{
                            background:
                                'radial-gradient(ellipse 62% 88% at 18% 45%, rgba(62, 77, 60, 0.44) 0%, rgba(62, 77, 60, 0) 72%)',
                        }}
                        aria-hidden="true"
                    />

                    <div className="relative z-10 max-w-7xl mx-auto">
                        <ScrollReveal y={20} className="max-w-3xl">
                            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 border border-white/35 backdrop-blur-sm text-xs font-semibold uppercase tracking-[0.12em] text-white mb-6">
                                <span
                                    className={`w-1.5 h-1.5 rounded-full ${
                                        anyOpen ? 'bg-[#B8E986]' : 'bg-white/70'
                                    }`}
                                    aria-hidden="true"
                                />
                                {anyOpen
                                    ? `${openCohort.month} Cohort Window Open (${openCohort.windowLabel})`
                                    : `Applications Closed · Next Window Opens ${nextCohort.openStartLabel}`}
                            </span>

                            <h2 className="font-heading text-3xl sm:text-5xl lg:text-[3.5rem] font-medium tracking-[-0.03em] leading-[1.1] text-white">
                                {anyOpen
                                    ? 'Ready to Build Software That Actually Matters?'
                                    : `Prepare for the Upcoming ${nextCohort.month} Cohort`}
                            </h2>

                            <p className="mt-5 text-sm sm:text-base text-white/95 leading-relaxed max-w-xl">
                                {anyOpen
                                    ? `Applications are open for the ${openCohort.month} Cohort (${openCohort.windowLabel}). Send us your resume, GitHub profile, and a short note about what you want to build.`
                                    : `All three intake windows open automatically each year: January (Nov 01 to Dec 25), May (Mar 01 to Apr 25), and September (Jul 01 to Aug 25). The next window opens on ${nextCohort.openStartLabel} for our ${nextCohort.month} Cohort.`}
                            </p>

                            <div className="mt-8 sm:mt-10 flex flex-wrap items-center gap-3.5">
                                {anyOpen && activeApplyHref ? (
                                    <>
                                        <a
                                            href={activeApplyHref}
                                            className="inline-flex items-center justify-center gap-2 px-7 sm:px-8 py-3.5 rounded-full bg-white hover:bg-[#EAF4E2] text-[#0D1410] text-xs sm:text-sm font-semibold transition-colors shadow-soft"
                                        >
                                            <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                                            <span>Apply for {openCohort.month} Cohort</span>
                                            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                                        </a>

                                        <button
                                            type="button"
                                            onClick={handleCopyEmail}
                                            className="inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3.5 rounded-full bg-forest/35 hover:bg-forest/55 text-white border border-white/55 backdrop-blur-sm text-xs sm:text-sm font-semibold transition-colors"
                                        >
                                            {copied ? (
                                                <>
                                                    <Check className="w-4 h-4 text-[#B8E986] shrink-0" aria-hidden="true" />
                                                    <span>Copied {careersEmail}</span>
                                                </>
                                            ) : (
                                                <>
                                                    <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
                                                    <span>Copy {careersEmail}</span>
                                                </>
                                            )}
                                        </button>
                                    </>
                                ) : (
                                    <>
                                        <span
                                            className="inline-flex items-center justify-center gap-2 px-7 sm:px-8 py-3.5 rounded-full bg-white/20 text-white border border-white/35 text-xs sm:text-sm font-semibold cursor-not-allowed"
                                        >
                                            <Lock className="w-4 h-4 shrink-0" aria-hidden="true" />
                                            <span>Applications Closed Until {nextCohort.openStartLabel}</span>
                                        </span>

                                        <Link
                                            href="/codecamp"
                                            className="inline-flex items-center justify-center gap-2 px-7 sm:px-8 py-3.5 rounded-full bg-white hover:bg-[#EAF4E2] text-[#0D1410] text-xs sm:text-sm font-semibold transition-colors shadow-soft"
                                        >
                                            <span>Prepare with CodeCamp</span>
                                            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                                        </Link>
                                    </>
                                )}
                            </div>

                            <p className="mt-7 text-xs font-medium text-white/90 tracking-wide">
                                Annual Windows: Jan (Nov 01 to Dec 25) · May (Mar 01 to Apr 25) · Sep (Jul 01 to Aug 25)
                            </p>
                        </ScrollReveal>
                    </div>
                </div>
            </section>
        </>
    );
}
