import Link from 'next/link';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import SEO from '@/components/SEO';
import PageHeader from '@/components/ui/PageHeader';
import SectionHeader from '@/components/ui/SectionHeader';
import TechBadge from '@/components/ui/TechBadge';
import CtaSection from '@/components/ui/CtaSection';
import { StaggerContainer, StaggerItem } from '@/components/ui/MotionPrimitives';
import { SITE_CONFIG } from '@/lib/siteConfig';

export const INTERNSHIP_TRACKS = [
    {
        slug: 'frontend-engineering',
        title: 'Frontend Engineering',
        duration: '3-6 Months',
        location: 'Dhaka / Hybrid or Remote',
        summary: 'Build responsive, accessible web interfaces with React, Next.js, TypeScript, and Tailwind CSS.',
        learnings: [
            'Component architecture and reusable design system patterns',
            'Responsive layouts, semantic HTML, and practical WCAG accessibility',
            'API integration, loading/error states, and performance hygiene',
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
        duration: '3-6 Months',
        location: 'Dhaka / Hybrid or Remote',
        summary: 'Design REST APIs, relational data models, validation layers, and background services with Node.js or Python.',
        learnings: [
            'Designing clean API contracts, validation, and authentication flows',
            'PostgreSQL / MongoDB schema design and Redis caching patterns',
            'Automated testing, error handling, and security fundamentals',
        ],
        requirements: [
            'Working familiarity with Node.js (Express/NestJS) or Python (FastAPI)',
            'Basic understanding of SQL databases and HTTP fundamentals',
            'GitHub portfolio showing backend or API coursework/projects',
        ],
    },
    {
        slug: 'ai-data-science',
        title: 'AI Engineering & Applied ML',
        duration: '3-6 Months',
        location: 'Dhaka / Hybrid or Remote',
        summary: 'Work on LLM integration, RAG pipelines, document processing workflows, and Python FastAPI AI services.',
        learnings: [
            'Structuring retrieval pipelines, prompt evaluation, and guardrails',
            'Integrating LLM APIs safely with rate limits and validation',
            'Exposing Python ML/AI workflows cleanly to web frontends',
        ],
        requirements: [
            'Strong Python fundamentals and curiosity about practical AI engineering',
            'Familiarity with APIs, JSON schemas, and data cleaning',
            'Academic or personal experiments with ML, NLP, or LLM tooling',
        ],
    },
    {
        slug: 'full-stack-developer',
        title: 'Full-Stack Engineering',
        duration: '3-6 Months',
        location: 'Dhaka / Hybrid or Remote',
        summary: 'Connect modern React/Next.js frontends with Node.js or Python APIs and PostgreSQL databases end to end.',
        learnings: [
            'End-to-end feature ownership from database schema to UI',
            'Code reviews, debugging, and staging deployment workflows',
            'Writing clean documentation and maintainable modular code',
        ],
        requirements: [
            'Hands-on project experience with JavaScript/TypeScript and React',
            'Basic experience building REST APIs and querying databases',
            'Clear written communication and eagerness to learn',
        ],
    },
    {
        slug: 'devops-engineer',
        title: 'Cloud & DevOps Engineering',
        duration: '3-6 Months',
        location: 'Dhaka / Hybrid or Remote',
        summary: 'Learn Docker containerization, GitHub Actions CI/CD pipelines, Linux operations, and cloud deployment basics.',
        learnings: [
            'Authoring lean Dockerfiles and reproducible local/staging setups',
            'Configuring automated lint, build, and smoke-test CI pipelines',
            'Environment secret hygiene, logging, and backup verification',
        ],
        requirements: [
            'Basic comfort with Linux CLI, Git, and networking fundamentals',
            'Interest in Docker, CI/CD, and cloud infrastructure (AWS / Vercel)',
            'Methodical troubleshooting mindset',
        ],
    },
];

export default function Internship() {
    return (
        <>
            <SEO
                title="Engineering Internship Program | Codiora Tech"
                description="Explore Codiora Tech's hands-on engineering internship tracks in Frontend, Backend, Full-Stack, AI Engineering, and Cloud/DevOps."
                canonicalPath="/internship"
                breadcrumbs={[{ label: 'Internship', href: '/internship' }]}
            />

            <PageHeader
                eyebrow="Engineering Internships"
                title="Hands-on mentorship on real engineering workflows."
                description="Our internship tracks give motivated students and early-career builders practical experience with modern codebases, pull-request reviews, and structured product delivery."
                breadcrumbs={[{ label: 'Internship', href: '/internship' }]}
            />

            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-white">
                <div className="max-w-7xl mx-auto">
                    <SectionHeader
                        eyebrow="Tracks"
                        title="Five focused engineering tracks."
                        description={`Select a track below to review what you'll learn and apply via ${SITE_CONFIG.contact.careersEmail}.`}
                        className="mb-12 sm:mb-14"
                    />

                    <StaggerContainer stagger={0.08} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {INTERNSHIP_TRACKS.map((track) => (
                            <StaggerItem key={track.slug} y={20}>
                                <Link
                                    href={`/internship/${track.slug}`}
                                    className="group bg-[#F9FAF8] border border-line rounded-[24px] p-7 hover:bg-white hover:border-forest/25 hover:shadow-card transition-all flex flex-col justify-between h-full"
                                >
                                    <div>
                                        <div className="flex flex-wrap gap-2 mb-4">
                                            <TechBadge variant="lime">{track.duration}</TechBadge>
                                            <TechBadge variant="white">{track.location}</TechBadge>
                                        </div>
                                        <h3 className="font-heading text-xl font-medium tracking-[-0.02em] text-[#0D1410] mb-2 group-hover:text-sage transition-colors">
                                            {track.title}
                                        </h3>
                                        <p className="text-sm text-ink-muted leading-relaxed mb-5">
                                            {track.summary}
                                        </p>
                                        <ul className="space-y-2 mb-6">
                                            {track.learnings.slice(0, 2).map((item) => (
                                                <li
                                                    key={item}
                                                    className="flex items-start gap-2 text-xs text-ink-secondary"
                                                >
                                                    <CheckCircle2
                                                        className="w-3.5 h-3.5 text-sage shrink-0 mt-0.5"
                                                        aria-hidden="true"
                                                    />
                                                    <span>{item}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    <div className="pt-4 border-t border-line flex items-center justify-between text-xs font-semibold text-forest">
                                        <span>View Track Details</span>
                                        <ArrowRight
                                            className="w-4 h-4 text-ink-muted group-hover:text-forest group-hover:translate-x-1 transition-all"
                                            aria-hidden="true"
                                        />
                                    </div>
                                </Link>
                            </StaggerItem>
                        ))}
                    </StaggerContainer>
                </div>
            </section>

            <CtaSection
                eyebrow="Careers"
                title="Looking for full-time engineering roles instead?"
                description="Explore open positions and talent-pool roles on our Careers page."
                primaryLabel="View Careers"
                primaryHref="/careers"
                secondaryLabel="Contact Us"
                secondaryHref="/contact"
            />
        </>
    );
}
