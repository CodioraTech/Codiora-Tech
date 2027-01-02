import SEO from '@/components/SEO';
import PageHeader from '@/components/ui/PageHeader';
import TechBadge from '@/components/ui/TechBadge';
import CtaSection from '@/components/ui/CtaSection';

const SKILL_GROUPS = [
    {
        title: 'Frontend Development',
        items: ['React', 'Next.js', 'TypeScript', 'JavaScript (ES2023+)', 'Tailwind CSS', 'Framer Motion'],
    },
    {
        title: 'Backend Engineering',
        items: ['Node.js', 'NestJS', 'Express.js', 'Python', 'FastAPI', 'REST & GraphQL APIs'],
    },
    {
        title: 'Databases & State',
        items: ['PostgreSQL', 'MongoDB', 'MySQL', 'Redis', 'Schema Design & Indexing'],
    },
    {
        title: 'AI Engineering & Agents',
        items: [
            'Large Language Models',
            'AI API Integration',
            'Retrieval Augmented Generation (RAG)',
            'AI Agents',
            'Machine Learning Integration',
            'Intelligent Automation',
        ],
    },
    {
        title: 'Cloud & DevOps',
        items: ['Docker', 'AWS', 'Vercel', 'GitHub Actions CI/CD', 'Linux', 'Observability'],
    },
    {
        title: 'Quality, SEO & Security',
        items: ['Playwright Testing', 'WCAG Accessibility', 'Technical SEO & JSON-LD', 'API Rate Limiting', 'CSP & Security Headers'],
    },
];

export default function Skills() {
    return (
        <>
            <SEO
                title="Technical Skills & Stack | Codiora Tech"
                description="Overview of the verified software development, AI engineering, database, and cloud technologies supported by the Codiora Tech team."
                canonicalPath="/skills"
                breadcrumbs={[{ label: 'Skills', href: '/skills' }]}
            />

            <PageHeader
                eyebrow="Technical Skills"
                title="Focused stack mastery across software, AI, and cloud."
                description="We list only the technologies our engineers actively work with and support in production software."
                breadcrumbs={[{ label: 'Skills', href: '/skills' }]}
            />

            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-canvas">
                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {SKILL_GROUPS.map((group) => (
                        <div
                            key={group.title}
                            className="bg-white border border-line rounded-3xl p-7 shadow-soft"
                        >
                            <h2 className="font-heading text-xl font-bold text-forest mb-4">
                                {group.title}
                            </h2>
                            <div className="flex flex-wrap gap-2">
                                {group.items.map((item) => (
                                    <TechBadge key={item} variant="light">
                                        {item}
                                    </TechBadge>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <CtaSection
                title="Looking for engineers fluent in your stack?"
                description="Tell us about your project requirements on our Contact page and we will respond directly."
                primaryLabel="Start a Project"
                primaryHref="/contact"
                secondaryLabel="Explore Services"
                secondaryHref="/services"
            />
        </>
    );
}
