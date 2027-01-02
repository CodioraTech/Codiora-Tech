import { CheckCircle2, Cloud, Code2, Cpu, LayoutGrid, MessageSquare, ShieldCheck, Users } from 'lucide-react';
import SEO from '@/components/SEO';
import PageHeader from '@/components/ui/PageHeader';
import SectionHeader from '@/components/ui/SectionHeader';
import TechBadge from '@/components/ui/TechBadge';
import Button from '@/components/ui/Button';
import FounderMessage from '@/components/FounderMessage';
import CtaSection from '@/components/ui/CtaSection';
import {
    ScrollReveal,
    StaggerContainer,
    StaggerItem,
} from '@/components/ui/MotionPrimitives';

const DISCIPLINES = [
    {
        icon: Code2,
        number: '01',
        title: 'Full Stack Software Engineering',
        desc: 'Engineers specializing in custom web applications, SaaS platforms, clean backend APIs, and scalable relational and document database architecture.',
        stack: ['React', 'Next.js', 'TypeScript', 'Node.js', 'NestJS', 'PostgreSQL'],
        focus: [
            'Maintainable modular frontend & backend systems',
            'Clean API validation, auth, and transactional workflows',
            'Codebase audits and incremental legacy modernization',
        ],
    },
    {
        icon: Cpu,
        number: '02',
        title: 'AI & Automation Engineering',
        desc: 'Practitioners building grounded LLM applications, hybrid RAG pipelines, document processing workflows, and human in the loop task agents.',
        stack: ['Python', 'FastAPI', 'LLMs', 'RAG', 'pgvector', 'AI Agents'],
        focus: [
            'Retrieval-grounded assistants with source citation rules',
            'Structured JSON output contracts & prompt-injection guards',
            'Workflow automation syncing CRMs, APIs, and internal tools',
        ],
    },
    {
        icon: Cloud,
        number: '03',
        title: 'Cloud & Infrastructure',
        desc: 'Specialists managing multi stage Docker builds, AWS and Vercel deployments, GitHub Actions CI/CD pipelines, monitoring, and security hardening.',
        stack: ['Docker', 'AWS', 'Vercel', 'Redis', 'GitHub Actions', 'Linux'],
        focus: [
            'Repeatable staging and production release automation',
            'Security headers, Redis rate limiting, and secret hygiene',
            'Database indexing, backup verification, and uptime logging',
        ],
    },
    {
        icon: LayoutGrid,
        number: '04',
        title: 'Product Design & Quality Assurance',
        desc: 'Design and QA specialists aligning information architecture, tokenized component systems, WCAG accessibility, and automated Playwright verification.',
        stack: ['Figma', 'Tailwind CSS', 'WCAG 2.1 AA', 'Playwright', 'Core Web Vitals'],
        focus: [
            'Clarity-first user flows and responsive layouts (320px to 1920px)',
            'Accessible keyboard navigation and high-contrast interfaces',
            'End-to-end automated smoke and zero-regression checks',
        ],
    },
];

const SQUAD_PRINCIPLES = [
    {
        icon: Users,
        title: 'Direct Access to Builders',
        desc: 'You speak directly with the engineers and designers shipping your product rather than routing decisions through detached account managers.',
    },
    {
        icon: MessageSquare,
        title: 'Async Clarity Across Time Zones',
        desc: 'Written technical specs, concise pull requests, and weekly staging walkthroughs keep local and international stakeholders effortlessly aligned.',
    },
    {
        icon: ShieldCheck,
        title: 'Shared End to End Ownership',
        desc: 'Frontend, backend, AI, and cloud disciplines coordinate inside unified delivery squads so integration gaps never fall between silos.',
    },
];

export default function Team() {
    return (
        <>
            <SEO
                title="Our Team & Engineering Disciplines | Codiora Tech"
                description="Meet the founder led engineering team and core technical disciplines behind Codiora Tech in Dhaka, Bangladesh."
                canonicalPath="/team"
                breadcrumbs={[{ label: 'Team', href: '/team' }]}
            />

            <PageHeader
                eyebrow="Team"
                title="Founder led engineering built around direct accountability."
                description="Rather than hiding engineers behind layers of account managers, Codiora Tech structures delivery around focused multidisciplinary squads collaborating directly with clients."
                breadcrumbs={[{ label: 'Team', href: '/team' }]}
                actions={
                    <>
                        <Button href="/contact" variant="primary" size="md" arrow>
                            Work With Our Team
                        </Button>
                        <Button href="/culture" variant="secondary" size="md">
                            Engineering Culture
                        </Button>
                    </>
                }
            />

            {/* Leadership & Founder Message */}
            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-white">
                <div className="max-w-7xl mx-auto">
                    <SectionHeader
                        eyebrow="Leadership"
                        title="Guided by hands on technical leadership."
                        description="Every engagement stays closely connected to engineering standards, clear communication, and practical business outcomes."
                        className="mb-10 sm:mb-12"
                    />
                    <div className="max-w-5xl">
                        <FounderMessage />
                    </div>
                </div>
            </section>

            {/* Core Technical Disciplines */}
            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-[#FAFBF8] border-t border-line">
                <div className="max-w-7xl mx-auto">
                    <SectionHeader
                        eyebrow="Core Disciplines"
                        title="How our technical capabilities come together."
                        description="Four closely coordinated engineering practices working together inside every software and AI build."
                        className="mb-12 sm:mb-14"
                    />

                    <StaggerContainer stagger={0.08} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {DISCIPLINES.map((item) => {
                            const Icon = item.icon;
                            return (
                                <StaggerItem key={item.title} y={22}>
                                    <div className="h-full bg-white border border-line rounded-[24px] p-7 sm:p-8 shadow-soft flex flex-col justify-between">
                                        <div>
                                            <div className="flex items-center justify-between gap-3 mb-6">
                                                <div className="w-12 h-12 rounded-full bg-[#E5EFE0] border border-[#D4E3CC] text-forest flex items-center justify-center">
                                                    <Icon className="w-5 h-5" aria-hidden="true" />
                                                </div>
                                                <span className="font-heading text-xs font-semibold text-sage">
                                                    {item.number}
                                                </span>
                                            </div>
                                            <h3 className="font-heading text-xl sm:text-2xl font-medium tracking-[-0.02em] text-[#0D1410] mb-2.5">
                                                {item.title}
                                            </h3>
                                            <p className="text-sm text-ink-muted leading-relaxed mb-5">
                                                {item.desc}
                                            </p>
                                            <div className="flex flex-wrap gap-1.5 mb-6">
                                                {item.stack.map((tech) => (
                                                    <TechBadge key={tech} variant="light">
                                                        {tech}
                                                    </TechBadge>
                                                ))}
                                            </div>
                                        </div>

                                        <ul className="pt-5 border-t border-line space-y-2.5">
                                            {item.focus.map((point) => (
                                                <li
                                                    key={point}
                                                    className="flex items-start gap-2.5 text-xs sm:text-sm text-ink-secondary leading-relaxed"
                                                >
                                                    <CheckCircle2
                                                        className="w-4 h-4 text-sage shrink-0 mt-0.5"
                                                        aria-hidden="true"
                                                    />
                                                    <span>{point}</span>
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

            {/* Dark-Forest Collaboration Model */}
            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-white border-t border-line">
                <div className="max-w-7xl mx-auto">
                    <ScrollReveal y={22}>
                        <div className="rounded-[32px] bg-[#17221B] text-white p-7 sm:p-12 lg:p-14 shadow-elevated">
                            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-10 sm:mb-12">
                                <div className="lg:col-span-7">
                                    <span className="inline-block text-xs font-semibold uppercase tracking-[0.14em] text-lime-brand mb-3">
                                        Squad Model
                                    </span>
                                    <h2 className="font-heading text-3xl sm:text-4xl lg:text-[2.75rem] font-medium tracking-[-0.03em] leading-[1.1] text-white">
                                        How our squads collaborate with your team.
                                    </h2>
                                </div>
                                <div className="lg:col-span-5">
                                    <p className="text-sm sm:text-[15px] text-white/75 leading-relaxed">
                                        Lean, senior led pods keep decision making fast and ensure engineering quality never gets diluted in translation.
                                    </p>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                                {SQUAD_PRINCIPLES.map((item) => {
                                    const Icon = item.icon;
                                    return (
                                        <div
                                            key={item.title}
                                            className="rounded-2xl bg-white/[0.06] border border-white/10 p-6 sm:p-7"
                                        >
                                            <Icon className="w-5 h-5 text-lime-brand mb-4" aria-hidden="true" />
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
                eyebrow="Connect"
                title="Interested in Working With Our Engineering Team?"
                description="Reach out for a project scoping discussion or explore our Internship and Careers programs."
                primaryLabel="Contact Us"
                primaryHref="/contact"
            />
        </>
    );
}
