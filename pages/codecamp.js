import { BookOpen, CheckCircle2, Code2, Cpu, GitPullRequest, Server, Users } from 'lucide-react';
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

const MODULES = [
    {
        phase: 'Phase 01',
        icon: Code2,
        title: 'Modern Frontend Foundations',
        summary: 'Master accessible, responsive interfaces and clean component architecture.',
        stack: ['HTML5', 'Tailwind CSS', 'React', 'Next.js', 'TypeScript'],
        topics: [
            'Semantic HTML, Tailwind CSS & Responsive Layouts (320px to 1920px)',
            'React Component Architecture, Hooks & Clean State Separation',
            'Next.js Routing, Metadata Hygiene & WCAG Accessibility Basics',
        ],
    },
    {
        phase: 'Phase 02',
        icon: Server,
        title: 'Backend & API Engineering',
        summary: 'Design clean schemas, validated endpoints, and secure data persistence.',
        stack: ['Node.js', 'Express', 'Python', 'FastAPI', 'PostgreSQL'],
        topics: [
            'REST API Architecture in Node.js / Express and Python FastAPI',
            'PostgreSQL & MongoDB Data Modeling, Relations & Query Indexing',
            'Input Validation, Authentication Flows, Rate Limiting & Error Handling',
        ],
    },
    {
        phase: 'Phase 03',
        icon: Cpu,
        title: 'Applied AI & Production Deployment',
        summary: 'Integrate LLMs safely and ship a reviewed capstone project live.',
        stack: ['LLM APIs', 'RAG', 'Docker', 'GitHub Actions', 'Vercel'],
        topics: [
            'LLM API Integration, Structured Prompts & Grounded RAG Pipelines',
            'Multi-Stage Docker Containers & Automated GitHub Actions CI',
            'Production Capstone Code Review, Testing & Live Portfolio Deployment',
        ],
    },
];

const HOW_IT_WORKS = [
    {
        icon: GitPullRequest,
        step: '01',
        title: 'Real Pull Request Reviews',
        desc: 'Learners submit code through Git branches and receive line-by-line engineering feedback instead of passive video checklists.',
    },
    {
        icon: BookOpen,
        step: '02',
        title: 'Architecture-First Exercises',
        desc: 'Every assignment teaches why schemas, folder structures, validation, and error handling matter in real team repositories.',
    },
    {
        icon: Users,
        step: '03',
        title: 'Direct Engineer Mentorship',
        desc: 'Ask questions directly to practicing full-stack and AI engineers who build production systems daily.',
    },
    {
        icon: CheckCircle2,
        step: '04',
        title: 'Portfolio-Ready Capstone',
        desc: 'Graduate with a cleanly documented, deployed project ready for technical interviews or our scheduled Internship cohorts.',
    },
];

const TRACK_OPTIONS = [
    {
        badge: 'Cohort Track',
        name: 'Guided Cohort Inquiry',
        desc: 'Structured three-phase full-stack and AI curriculum with weekly pull-request reviews, architecture workshops, and a collaborative capstone project.',
        points: [
            'Structured milestones across frontend, backend, AI, and cloud basics',
            'Weekly senior code reviews and debugging walkthroughs',
            'Ideal preparation before applying to our scheduled Internship windows',
        ],
        href: '/counseling?track=cohort',
        cta: 'Request Cohort Details',
    },
    {
        badge: '1-on-1 Advisory',
        name: '1-on-1 Career & Learning Guidance',
        desc: 'Speak directly with an engineer to audit your current portfolio, untangle roadmap confusion, and plan practical next steps.',
        points: [
            'Honest GitHub repository and resume review from builders',
            'Tailored learning sequence aligned with full-stack or AI roles',
            'Clear feedback on project depth and production readiness',
        ],
        href: '/counseling?track=mentorship',
        cta: 'Book Guidance Session',
    },
];

export default function CodeCamp() {
    return (
        <>
            <SEO
                title="CodeCamp Engineering Program | Codiora Tech"
                description="Structured full-stack and applied AI learning curriculum and engineering mentorship by Codiora Tech."
                canonicalPath="/codecamp"
                breadcrumbs={[{ label: 'CodeCamp', href: '/codecamp' }]}
            />

            <PageHeader
                eyebrow="Engineering Education"
                title="CodeCamp: Practical full-stack & AI engineering training."
                description="Built around real production software workflows including Git pull requests, API design, database modeling, and applied AI fundamentals rather than copy-paste tutorials."
                breadcrumbs={[{ label: 'CodeCamp', href: '/codecamp' }]}
                actions={
                    <>
                        <Button href="/counseling" variant="primary" size="md" arrow>
                            Request Learning Guidance
                        </Button>
                        <Button href="/internship" variant="secondary" size="md">
                            Internship Schedule
                        </Button>
                    </>
                }
            />

            {/* Three Structured Learning Phases */}
            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-[#FAFBF8]">
                <div className="max-w-7xl mx-auto">
                    <SectionHeader
                        eyebrow="Curriculum"
                        title="Three structured learning phases."
                        description="Progress deliberately from responsive interfaces and clean APIs to grounded AI integration and containerized production deployment."
                        className="mb-12 sm:mb-14"
                    />

                    <StaggerContainer stagger={0.09} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        {MODULES.map((mod) => {
                            const Icon = mod.icon;
                            return (
                                <StaggerItem key={mod.phase} y={22}>
                                    <div className="h-full bg-white border border-line rounded-[24px] p-7 sm:p-8 shadow-soft flex flex-col justify-between">
                                        <div>
                                            <div className="flex items-center justify-between gap-3 mb-6">
                                                <div className="w-12 h-12 rounded-full bg-[#E5EFE0] border border-[#D4E3CC] text-forest flex items-center justify-center">
                                                    <Icon className="w-5 h-5" aria-hidden="true" />
                                                </div>
                                                <span className="font-heading text-xs font-semibold uppercase tracking-wider text-sage">
                                                    {mod.phase}
                                                </span>
                                            </div>

                                            <h3 className="font-heading text-xl sm:text-2xl font-medium tracking-[-0.02em] text-[#0D1410] mb-2">
                                                {mod.title}
                                            </h3>
                                            <p className="text-sm text-ink-muted leading-relaxed mb-5">
                                                {mod.summary}
                                            </p>

                                            <div className="flex flex-wrap gap-1.5 mb-6">
                                                {mod.stack.map((tech) => (
                                                    <TechBadge key={tech} variant="light">
                                                        {tech}
                                                    </TechBadge>
                                                ))}
                                            </div>
                                        </div>

                                        <ul className="pt-5 border-t border-line space-y-3">
                                            {mod.topics.map((topic) => (
                                                <li
                                                    key={topic}
                                                    className="flex items-start gap-2.5 text-xs sm:text-sm text-ink-secondary leading-relaxed"
                                                >
                                                    <CheckCircle2
                                                        className="w-4 h-4 text-sage shrink-0 mt-0.5"
                                                        aria-hidden="true"
                                                    />
                                                    <span>{topic}</span>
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

            {/* Dark-Forest Learning Methodology */}
            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-white border-t border-line">
                <div className="max-w-7xl mx-auto">
                    <ScrollReveal y={22}>
                        <div className="rounded-[32px] bg-[#17221B] text-white p-7 sm:p-12 lg:p-14 shadow-elevated">
                            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-10 sm:mb-12">
                                <div className="lg:col-span-7">
                                    <span className="inline-block text-xs font-semibold uppercase tracking-[0.14em] text-lime-brand mb-3">
                                        How CodeCamp Works
                                    </span>
                                    <h2 className="font-heading text-3xl sm:text-4xl lg:text-[2.75rem] font-medium tracking-[-0.03em] leading-[1.1] text-white">
                                        Learn the way real engineering teams ship software.
                                    </h2>
                                </div>
                                <div className="lg:col-span-5">
                                    <p className="text-sm sm:text-[15px] text-white/75 leading-relaxed">
                                        We replace passive tutorial watching with active code reviews, debugging discipline, and architectural feedback.
                                    </p>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                                {HOW_IT_WORKS.map((item) => {
                                    const Icon = item.icon;
                                    return (
                                        <div
                                            key={item.step}
                                            className="rounded-2xl bg-white/[0.06] border border-white/10 p-6"
                                        >
                                            <div className="flex items-center justify-between mb-4">
                                                <Icon className="w-5 h-5 text-lime-brand" aria-hidden="true" />
                                                <span className="font-heading text-xs font-semibold text-white/50">
                                                    {item.step}
                                                </span>
                                            </div>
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

            {/* Next Steps / Track Options */}
            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-[#FAFBF8] border-t border-line">
                <div className="max-w-7xl mx-auto">
                    <SectionHeader
                        eyebrow="Next Steps"
                        title="Explore upcoming cohorts or 1-on-1 mentorship."
                        description="Choose structured cohort training or direct engineering career guidance tailored to your current experience level."
                        className="mb-10 sm:mb-12"
                    />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {TRACK_OPTIONS.map((opt) => (
                            <div
                                key={opt.name}
                                className="bg-white border border-line rounded-[26px] p-7 sm:p-9 shadow-soft flex flex-col justify-between"
                            >
                                <div>
                                    <span className="inline-block px-3 py-1 rounded-full bg-[#EEF4E9] text-forest text-[11px] font-semibold uppercase tracking-wider mb-4">
                                        {opt.badge}
                                    </span>
                                    <h3 className="font-heading text-2xl font-medium tracking-[-0.02em] text-[#0D1410] mb-2.5">
                                        {opt.name}
                                    </h3>
                                    <p className="text-sm text-ink-muted leading-relaxed mb-6">
                                        {opt.desc}
                                    </p>
                                    <ul className="space-y-2.5 mb-7 pt-5 border-t border-line">
                                        {opt.points.map((pt) => (
                                            <li
                                                key={pt}
                                                className="flex items-start gap-2.5 text-xs sm:text-sm text-ink-secondary"
                                            >
                                                <CheckCircle2
                                                    className="w-4 h-4 text-sage shrink-0 mt-0.5"
                                                    aria-hidden="true"
                                                />
                                                <span>{pt}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                                <div>
                                    <Button href={opt.href} variant="primary" size="md" arrow>
                                        {opt.cta}
                                    </Button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <CtaSection
                eyebrow="Engineering Growth"
                title="Have Questions About CodeCamp or Upcoming Internship Windows?"
                description="Request a learning guidance conversation or check the exact scheduled cohort dates on our Internship page."
                primaryLabel="Request Guidance"
                primaryHref="/counseling"
            />
        </>
    );
}
