import { useState } from 'react';
import { CheckCircle2, Cloud, Code2, Cpu, Database, Server } from 'lucide-react';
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

const DOMAINS = [
    {
        id: 'frontend',
        icon: Code2,
        number: '01',
        name: 'Frontend Engineering',
        summary:
            'Fast, responsive, WCAG conscious interfaces and reusable component design systems engineered for clarity and smooth mobile ergonomics.',
        technologies: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
        practices: [
            'Semantic HTML, ARIA discipline, and full keyboard navigation',
            'Tokenized component libraries and responsive layouts (320px to 1920px)',
            'Smart code splitting, image optimization, and Core Web Vitals tuning',
        ],
    },
    {
        id: 'backend',
        icon: Server,
        number: '02',
        name: 'Backend & APIs',
        summary:
            'Clean, strictly validated REST and GraphQL services engineered for long term maintainability, clear business boundaries, and security.',
        technologies: ['Node.js', 'NestJS', 'Express.js', 'Python', 'FastAPI'],
        practices: [
            'Strict schema validation, clean error semantics, and versioned APIs',
            'Role-based access control, secure sessions, and rate limiting',
            'Modular service separation with automated integration tests',
        ],
    },
    {
        id: 'databases',
        icon: Database,
        number: '03',
        name: 'Databases & Caching',
        summary:
            'Normalized relational schemas, flexible document models, vector indexing, and Redis caching layers tuned for real production traffic.',
        technologies: ['PostgreSQL', 'MongoDB', 'MySQL', 'Redis', 'pgvector'],
        practices: [
            'Clean schema modeling, migrations, and transactional integrity',
            'Strategic query indexing, connection pooling, and backup routines',
            'Sliding-window rate limiting and hot-data caching with Redis',
        ],
    },
    {
        id: 'ai',
        icon: Cpu,
        number: '04',
        name: 'AI & Automation',
        summary:
            'Grounded LLM applications, hybrid retrieval pipelines, intelligent document parsing, and human in the loop task automation.',
        technologies: [
            'Large Language Models',
            'AI API Integration',
            'RAG Pipelines',
            'AI Agents',
            'Machine Learning Integration',
        ],
        practices: [
            'Hybrid lexical and vector retrieval with strict metadata filtering',
            'Prompt-injection defenses, structured JSON schemas, and safe fallbacks',
            'Human review queues, evaluation sets, and latency or cost tracking',
        ],
    },
    {
        id: 'infrastructure',
        icon: Cloud,
        number: '05',
        name: 'Cloud & Infrastructure',
        summary:
            'Containerized deployments, automated CI/CD gates, observability, and practical security hardening across modern cloud providers.',
        technologies: ['Docker', 'AWS', 'Vercel', 'GitHub Actions', 'Linux'],
        practices: [
            'Reproducible multi-stage container builds with staging parity',
            'Automated lint, build, Playwright smoke, and accessibility pipelines',
            'HTTPS, Content-Security-Policy headers, and server-side secret vaults',
        ],
    },
];

const SELECTION_PRINCIPLES = [
    {
        step: '01',
        title: 'Proven Over Trendy',
        desc: 'We pick battle tested open source technologies with strong ecosystems and long term hiring availability rather than chasing short lived hype.',
    },
    {
        step: '02',
        title: 'Right Sized Complexity',
        desc: 'A clean modular monolith with PostgreSQL often outperforms over engineered microservices. We match architectural weight to actual scale needs.',
    },
    {
        step: '03',
        title: 'Zero Vendor Lock In',
        desc: 'We build around portable standards, Dockerized workloads, and clean APIs without implying official vendor partnerships or trapping your code.',
    },
];

export default function Expertise() {
    const [selected, setSelected] = useState('all');

    const visibleDomains =
        selected === 'all' ? DOMAINS : DOMAINS.filter((domain) => domain.id === selected);

    return (
        <>
            <SEO
                title="Technology Expertise | Codiora Tech"
                description="Explore the frontend, backend, database, AI, and cloud technologies Codiora Tech uses to engineer dependable digital products."
                canonicalPath="/expertise"
                breadcrumbs={[{ label: 'Technology Expertise', href: '/expertise' }]}
            />

            <PageHeader
                eyebrow="Technology Expertise"
                title="Modern technologies applied with sound engineering judgment."
                description="We standardize around proven, maintainable frameworks and cloud tools, choosing what fits your product constraints cleanly without vendor lock-in."
                breadcrumbs={[{ label: 'Technology Expertise', href: '/expertise' }]}
                actions={
                    <>
                        <Button href="/platform" variant="primary" size="md" arrow>
                            Platform Architecture
                        </Button>
                        <Button href="/services" variant="secondary" size="md">
                            Explore Services
                        </Button>
                    </>
                }
            />

            {/* Filterable Technology Domains */}
            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-[#FAFBF8]">
                <div className="max-w-7xl mx-auto">
                    <SectionHeader
                        eyebrow="Production Stack"
                        title="Core engineering capabilities across the stack."
                        description="Filter by domain to inspect the languages, frameworks, and day to day engineering practices we rely on."
                        className="mb-10 sm:mb-12"
                    />

                    <div
                        role="tablist"
                        aria-label="Technology domain filters"
                        className="flex flex-wrap gap-2 mb-10"
                    >
                        <button
                            type="button"
                            role="tab"
                            aria-selected={selected === 'all'}
                            onClick={() => setSelected('all')}
                            className={`px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-medium border transition-colors ${
                                selected === 'all'
                                    ? 'bg-forest text-white border-forest shadow-soft'
                                    : 'bg-white text-ink-muted border-line hover:text-forest hover:border-forest/30'
                            }`}
                        >
                            All Domains
                        </button>
                        {DOMAINS.map((domain) => (
                            <button
                                key={domain.id}
                                type="button"
                                role="tab"
                                aria-selected={selected === domain.id}
                                onClick={() => setSelected(domain.id)}
                                className={`px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-medium border transition-colors ${
                                    selected === domain.id
                                        ? 'bg-forest text-white border-forest shadow-soft'
                                        : 'bg-white text-ink-muted border-line hover:text-forest hover:border-forest/30'
                                }`}
                            >
                                {domain.name}
                            </button>
                        ))}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {visibleDomains.map((domain) => {
                            const Icon = domain.icon;
                            return (
                                <article
                                    key={domain.id}
                                    className="bg-white border border-line rounded-[24px] p-7 sm:p-8 shadow-soft flex flex-col justify-between"
                                >
                                    <div>
                                        <div className="flex items-center justify-between gap-3 mb-6">
                                            <div className="w-12 h-12 rounded-full bg-[#E5EFE0] border border-[#D4E3CC] text-forest flex items-center justify-center">
                                                <Icon className="w-5 h-5" aria-hidden="true" />
                                            </div>
                                            <span className="font-heading text-xs font-semibold text-sage">
                                                {domain.number}
                                            </span>
                                        </div>

                                        <h2 className="font-heading text-xl sm:text-2xl font-medium tracking-[-0.02em] text-[#0D1410] mb-2.5">
                                            {domain.name}
                                        </h2>
                                        <p className="text-sm text-ink-muted leading-relaxed mb-5">
                                            {domain.summary}
                                        </p>

                                        <div className="flex flex-wrap gap-1.5 mb-6">
                                            {domain.technologies.map((tech) => (
                                                <TechBadge key={tech} variant="light">
                                                    {tech}
                                                </TechBadge>
                                            ))}
                                        </div>
                                    </div>

                                    <ul className="pt-5 border-t border-line space-y-2.5">
                                        {domain.practices.map((practice) => (
                                            <li
                                                key={practice}
                                                className="flex items-start gap-2.5 text-xs sm:text-sm text-ink-secondary leading-relaxed"
                                            >
                                                <CheckCircle2
                                                    className="w-4 h-4 text-sage shrink-0 mt-0.5"
                                                    aria-hidden="true"
                                                />
                                                <span>{practice}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </article>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Technology Selection Philosophy */}
            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-white border-t border-line">
                <div className="max-w-7xl mx-auto">
                    <ScrollReveal y={22}>
                        <div className="rounded-[32px] bg-[#17221B] text-white p-7 sm:p-12 lg:p-14 shadow-elevated">
                            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-10 sm:mb-12">
                                <div className="lg:col-span-7">
                                    <span className="inline-block text-xs font-semibold uppercase tracking-[0.14em] text-lime-brand mb-3">
                                        Stack Decisions
                                    </span>
                                    <h2 className="font-heading text-3xl sm:text-4xl lg:text-[2.75rem] font-medium tracking-[-0.03em] leading-[1.1] text-white">
                                        How we choose the right tools for your product.
                                    </h2>
                                </div>
                                <div className="lg:col-span-5">
                                    <p className="text-sm sm:text-[15px] text-white/75 leading-relaxed">
                                        Technology choices have multi year consequences. We optimize for maintainability, performance, and ease of onboarding future engineers.
                                    </p>
                                </div>
                            </div>

                            <StaggerContainer stagger={0.08} className="grid grid-cols-1 md:grid-cols-3 gap-5">
                                {SELECTION_PRINCIPLES.map((item) => (
                                    <StaggerItem key={item.step} y={16}>
                                        <div className="h-full rounded-2xl bg-white/[0.06] border border-white/10 p-6 sm:p-7">
                                            <span className="inline-block font-heading text-2xl font-medium text-lime-brand mb-4">
                                                {item.step}
                                            </span>
                                            <h3 className="font-heading text-lg font-medium text-white mb-2">
                                                {item.title}
                                            </h3>
                                            <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
                                                {item.desc}
                                            </p>
                                        </div>
                                    </StaggerItem>
                                ))}
                            </StaggerContainer>
                        </div>
                    </ScrollReveal>
                </div>
            </section>

            <CtaSection
                eyebrow="Technical Scoping"
                title="Need Help Choosing the Right Stack for Your Next Product?"
                description="Share your requirements and constraints and our engineers will recommend a clean, maintainable foundation."
                primaryLabel="Let's Talk"
                primaryHref="/contact"
            />
        </>
    );
}
