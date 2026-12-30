import { useState } from 'react';
import SEO from '@/components/SEO';
import PageHeader from '@/components/ui/PageHeader';
import TechBadge from '@/components/ui/TechBadge';
import CtaSection from '@/components/ui/CtaSection';

const DOMAINS = [
    {
        id: 'frontend',
        name: 'Frontend Engineering',
        summary: 'Fast, responsive, WCAG-conscious interfaces and reusable component design systems.',
        technologies: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
        practices: [
            'Semantic HTML & accessible keyboard navigation',
            'Tokenized design systems & responsive grids',
            'Code splitting & Core Web Vitals optimization',
        ],
    },
    {
        id: 'backend',
        name: 'Backend & APIs',
        summary: 'Clean, validated REST and GraphQL services built for clarity and maintainability.',
        technologies: ['Node.js', 'NestJS', 'Express.js', 'Python', 'FastAPI'],
        practices: [
            'Strict schema validation & error semantics',
            'Authentication, authorization & rate limiting',
            'Modular service separation & automated testing',
        ],
    },
    {
        id: 'databases',
        name: 'Databases & Caching',
        summary: 'Normalized relational schemas, document modeling, and Redis caching layers.',
        technologies: ['PostgreSQL', 'MongoDB', 'MySQL', 'Redis'],
        practices: [
            'Clean schema modeling & migration hygiene',
            'Query indexing & connection pooling',
            'Sliding-window rate limiting & caching with Redis',
        ],
    },
    {
        id: 'ai',
        name: 'AI & Automation',
        summary: 'Grounded language models, retrieval architectures, and human-in-the-loop task automation.',
        technologies: [
            'Large Language Models',
            'AI API Integration',
            'AI Agents',
            'Machine Learning Integration',
            'Intelligent Automation',
        ],
        practices: [
            'Retrieval-Augmented Generation (RAG) & metadata filtering',
            'Prompt-injection defenses & structured output validation',
            'Human review checkpoints & safe fallbacks',
        ],
    },
    {
        id: 'infrastructure',
        name: 'Cloud & Infrastructure',
        summary: 'Containerized deployments, CI/CD automation, observability, and security hardening.',
        technologies: ['Docker', 'AWS', 'Vercel', 'Cloud Services', 'GitHub Actions'],
        practices: [
            'Reproducible multi-stage container builds',
            'Automated lint, build & smoke-test pipelines',
            'HTTPS, CSP headers & secret management hygiene',
        ],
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
                description="Explore the frontend, backend, database, AI, and cloud technologies Codiora Tech uses to build dependable digital products."
                canonicalPath="/expertise"
                breadcrumbs={[{ label: 'Technology Expertise', href: '/expertise' }]}
            />

            <PageHeader
                eyebrow="Technology Expertise"
                title="Modern technologies applied with sound engineering judgment."
                description="We standardize around proven, maintainable frameworks and cloud tools, choosing what fits your product requirements without implying vendor endorsements."
                breadcrumbs={[{ label: 'Technology Expertise', href: '/expertise' }]}
            />

            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-canvas">
                <div className="max-w-7xl mx-auto">
                    <div className="flex flex-wrap gap-2 mb-10">
                        <button
                            type="button"
                            onClick={() => setSelected('all')}
                            className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-colors ${
                                selected === 'all'
                                    ? 'bg-forest text-white border-forest'
                                    : 'bg-white text-ink-muted border-line hover:text-forest'
                            }`}
                        >
                            All Domains
                        </button>
                        {DOMAINS.map((domain) => (
                            <button
                                key={domain.id}
                                type="button"
                                onClick={() => setSelected(domain.id)}
                                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-colors ${
                                    selected === domain.id
                                        ? 'bg-forest text-white border-forest'
                                        : 'bg-white text-ink-muted border-line hover:text-forest'
                                }`}
                            >
                                {domain.name}
                            </button>
                        ))}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {visibleDomains.map((domain) => (
                            <div
                                key={domain.id}
                                className="bg-white border border-line rounded-3xl p-7 sm:p-8 shadow-soft flex flex-col justify-between"
                            >
                                <div>
                                    <h2 className="font-heading text-2xl font-bold text-forest mb-2">
                                        {domain.name}
                                    </h2>
                                    <p className="text-sm text-ink-muted leading-relaxed mb-5">
                                        {domain.summary}
                                    </p>

                                    <div className="flex flex-wrap gap-2 mb-6">
                                        {domain.technologies.map((tech) => (
                                            <TechBadge key={tech} variant="light">
                                                {tech}
                                            </TechBadge>
                                        ))}
                                    </div>
                                </div>

                                <ul className="pt-5 border-t border-line space-y-2 text-xs sm:text-sm text-ink-secondary">
                                    {domain.practices.map((practice) => (
                                        <li key={practice} className="flex items-start gap-2">
                                            <span
                                                className="w-1.5 h-1.5 rounded-full bg-sage mt-1.5 shrink-0"
                                                aria-hidden="true"
                                            />
                                            <span>{practice}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <CtaSection
                title="Need help choosing the right stack for your product?"
                description="Let's review your technical constraints and recommend a clean, maintainable foundation."
                primaryLabel="Let's Talk"
                primaryHref="/contact"
                secondaryLabel="Explore Services"
                secondaryHref="/services"
            />
        </>
    );
}
