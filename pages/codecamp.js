import { CheckCircle2 } from 'lucide-react';
import SEO from '@/components/SEO';
import PageHeader from '@/components/ui/PageHeader';
import SectionHeader from '@/components/ui/SectionHeader';
import Button from '@/components/ui/Button';
import CtaSection from '@/components/ui/CtaSection';

const MODULES = [
    {
        phase: 'Phase 01',
        title: 'Modern Frontend Foundations',
        topics: ['Semantic HTML, Tailwind CSS & Responsive Layouts', 'React Component Architecture & State', 'Next.js Routing & Accessibility Basics'],
    },
    {
        phase: 'Phase 02',
        title: 'Backend & API Engineering',
        topics: ['Node.js / Express & Python FastAPI APIs', 'PostgreSQL & MongoDB Data Modeling', 'Validation, Auth & Security Hygiene'],
    },
    {
        phase: 'Phase 03',
        title: 'Applied AI & Production Deployment',
        topics: ['LLM API Integration & Grounded RAG Concepts', 'Docker Basics & GitHub Actions CI', 'Capstone Code Review & Deployment'],
    },
];

const TRACK_OPTIONS = [
    {
        name: 'Guided Cohort Inquiry',
        desc: 'Structured curriculum, weekly code reviews, and collaborative capstone projects.',
        href: '/counseling?track=cohort',
        cta: 'Request Cohort Details',
    },
    {
        name: '1-on-1 Career & Learning Guidance',
        desc: 'Speak directly with an engineer to map your learning roadmap, portfolio, and career direction.',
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
                description="Built around real software workflows including clean repositories, pull requests, API architecture, and applied AI fundamentals rather than copy-paste tutorials."
                breadcrumbs={[{ label: 'CodeCamp', href: '/codecamp' }]}
                actions={
                    <Button href="/counseling" variant="primary" size="md" arrow>
                        Request Learning Guidance
                    </Button>
                }
            />

            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-canvas">
                <div className="max-w-7xl mx-auto space-y-20">
                    <div>
                        <SectionHeader
                            eyebrow="Curriculum"
                            title="Three structured learning phases."
                            className="mb-10"
                        />
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {MODULES.map((mod) => (
                                <div
                                    key={mod.phase}
                                    className="bg-white border border-line rounded-3xl p-7 shadow-soft"
                                >
                                    <span className="font-heading text-xs font-bold uppercase tracking-wider text-sage">
                                        {mod.phase}
                                    </span>
                                    <h3 className="font-heading text-xl font-bold text-forest mt-2 mb-4">
                                        {mod.title}
                                    </h3>
                                    <ul className="space-y-3">
                                        {mod.topics.map((topic) => (
                                            <li
                                                key={topic}
                                                className="flex items-start gap-2.5 text-sm text-ink-secondary"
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
                            ))}
                        </div>
                    </div>

                    <div>
                        <SectionHeader
                            eyebrow="Next Steps"
                            title="Explore upcoming cohorts or mentorship."
                            className="mb-10"
                        />
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {TRACK_OPTIONS.map((opt) => (
                                <div
                                    key={opt.name}
                                    className="bg-white border border-line rounded-3xl p-8 shadow-soft flex flex-col justify-between"
                                >
                                    <div>
                                        <h3 className="font-heading text-2xl font-bold text-forest mb-2.5">
                                            {opt.name}
                                        </h3>
                                        <p className="text-sm text-ink-muted leading-relaxed mb-6">
                                            {opt.desc}
                                        </p>
                                    </div>
                                    <Button href={opt.href} variant="primary" size="md" arrow>
                                        {opt.cta}
                                    </Button>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <CtaSection
                title="Have questions about engineering training or internships?"
                description="Book a guidance conversation or explore our hands-on internship tracks."
                primaryLabel="Request Guidance"
                primaryHref="/counseling"
                secondaryLabel="Internship Tracks"
                secondaryHref="/internship"
            />
        </>
    );
}
