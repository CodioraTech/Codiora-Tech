import { Cloud, Code2, Cpu, LayoutGrid } from 'lucide-react';
import SEO from '@/components/SEO';
import PageHeader from '@/components/ui/PageHeader';
import SectionHeader from '@/components/ui/SectionHeader';
import FounderMessage from '@/components/FounderMessage';
import CtaSection from '@/components/ui/CtaSection';

const DISCIPLINES = [
    {
        icon: Code2,
        title: 'Full-Stack Software Engineering',
        desc: 'Engineers specializing in React, Next.js, TypeScript, Node.js, NestJS, Python, and relational/document database architecture.',
    },
    {
        icon: Cpu,
        title: 'AI & Automation Engineering',
        desc: 'Practitioners building grounded LLM applications, RAG pipelines, document processing workflows, and intelligent task agents.',
    },
    {
        icon: Cloud,
        title: 'Cloud & Infrastructure',
        desc: 'Specialists managing Docker containerization, AWS/Vercel deployments, CI/CD automation, observability, and security hardening.',
    },
    {
        icon: LayoutGrid,
        title: 'Product Design & QA',
        desc: 'Design and quality focus ensuring user flows, responsive layouts, WCAG accessibility, and functional verification meet production standards.',
    },
];

export default function Team() {
    return (
        <>
            <SEO
                title="Our Team & Disciplines | Codiora Tech"
                description="Meet the founder-led engineering team and core technical disciplines behind Codiora Tech in Dhaka, Bangladesh."
                canonicalPath="/team"
                breadcrumbs={[{ label: 'Team', href: '/team' }]}
            />

            <PageHeader
                eyebrow="Team"
                title="Founder-led engineering built around direct accountability."
                description="Rather than hiding engineers behind layers of account managers, Codiora Tech structures delivery around multidisciplinary engineering squads collaborating directly with clients."
                breadcrumbs={[{ label: 'Team', href: '/team' }]}
            />

            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-canvas">
                <div className="max-w-7xl mx-auto space-y-20">
                    <div className="max-w-5xl mx-auto">
                        <FounderMessage />
                    </div>

                    <div>
                        <SectionHeader
                            eyebrow="Core Disciplines"
                            title="How our technical capabilities come together."
                            className="mb-10"
                        />
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {DISCIPLINES.map((item) => {
                                const Icon = item.icon;
                                return (
                                    <div
                                        key={item.title}
                                        className="bg-white border border-line rounded-3xl p-7 shadow-soft"
                                    >
                                        <div className="w-11 h-11 rounded-2xl bg-lime-soft border border-lime-border text-forest flex items-center justify-center mb-5">
                                            <Icon className="w-5 h-5" aria-hidden="true" />
                                        </div>
                                        <h3 className="font-heading text-xl font-bold text-forest mb-2">
                                            {item.title}
                                        </h3>
                                        <p className="text-sm text-ink-muted leading-relaxed">
                                            {item.desc}
                                        </p>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </section>

            <CtaSection
                title="Interested in working with us or joining the team?"
                description="Reach out for a project discussion or explore open opportunities on our Careers page."
                primaryLabel="Contact Us"
                primaryHref="/contact"
                secondaryLabel="Explore Careers"
                secondaryHref="/careers"
            />
        </>
    );
}
