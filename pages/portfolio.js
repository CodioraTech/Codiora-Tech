import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import SEO from '@/components/SEO';
import PageHeader from '@/components/ui/PageHeader';
import SectionHeader from '@/components/ui/SectionHeader';
import ProjectCard from '@/components/ui/ProjectCard';
import { EmptyState } from '@/components/ui/States';
import CtaSection from '@/components/ui/CtaSection';
import { StaggerContainer, StaggerItem } from '@/components/ui/MotionPrimitives';
import { PORTFOLIO_CATEGORIES, portfolioProjects } from '@/lib/portfolio';

const ENGINEERING_COMMITMENTS = [
    {
        number: '01',
        title: 'Full Source Code Ownership',
        desc: 'Repositories, infrastructure configurations, and documentation belong to your organization upon handover.',
    },
    {
        number: '02',
        title: 'No Proprietary Lock-In',
        desc: 'We build on standard open-source frameworks and databases so your team can host, extend, and maintain systems freely.',
    },
    {
        number: '03',
        title: 'Honest Representation',
        desc: 'Every showcase below clearly states whether it is an internal prototype, architecture concept, or client build without inflated claims.',
    },
    {
        number: '04',
        title: 'Production-Minded Quality',
        desc: 'We prioritize accessibility, clean validation, responsive design, and clear error handling across every codebase.',
    },
];

export default function Portfolio() {
    const [activeCategory, setActiveCategory] = useState('All');

    const filteredProjects =
        activeCategory === 'All'
            ? portfolioProjects
            : portfolioProjects.filter((project) => project.category === activeCategory);

    return (
        <>
            <SEO
                title="Our Work & Engineering Showcases | Codiora Tech"
                description="Explore Codiora Tech's software development, AI engineering, automation, and cloud architecture showcases and internal prototypes."
                canonicalPath="/portfolio"
                breadcrumbs={[{ label: 'Our Work', href: '/portfolio' }]}
            />

            <PageHeader
                eyebrow="Our Work"
                title="Selected showcases & engineering prototypes."
                description="A structured look at how Codiora Tech designs and builds web platforms, AI-powered assistants, automation pipelines, and cloud architectures. Each build transparently labels its project type."
                breadcrumbs={[{ label: 'Our Work', href: '/portfolio' }]}
            />

            {/* Filter & Project Discovery Grid */}
            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-white">
                <div className="max-w-7xl mx-auto">
                    <SectionHeader
                        eyebrow="Work Showcase"
                        title="Explore builds by engineering discipline."
                        description="Filter across full-stack software, AI engineering, business automation, and cloud architecture prototypes."
                        className="mb-10 sm:mb-12"
                    />

                    {/* Category Filter Bar */}
                    <div
                        role="tablist"
                        aria-label="Filter projects by category"
                        className="flex flex-wrap items-center gap-2.5 mb-12"
                    >
                        {PORTFOLIO_CATEGORIES.map((category) => {
                            const count =
                                category === 'All'
                                    ? portfolioProjects.length
                                    : portfolioProjects.filter((p) => p.category === category).length;
                            const active = activeCategory === category;

                            return (
                                <button
                                    key={category}
                                    type="button"
                                    role="tab"
                                    aria-selected={active}
                                    onClick={() => setActiveCategory(category)}
                                    className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold border transition-all ${
                                        active
                                            ? 'bg-forest text-white border-forest shadow-soft'
                                            : 'bg-[#F9FAF8] text-ink-muted border-line hover:border-forest/30 hover:text-forest'
                                    }`}
                                >
                                    <span>{category}</span>
                                    <span
                                        className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                                            active
                                                ? 'bg-lime-brand text-forest'
                                                : 'bg-white text-ink-muted border border-line'
                                        }`}
                                    >
                                        {count}
                                    </span>
                                </button>
                            );
                        })}
                    </div>

                    {/* Grid or Empty State */}
                    {filteredProjects.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                            {filteredProjects.map((project, idx) => (
                                <ProjectCard
                                    key={project.slug}
                                    project={project}
                                    priority={idx < 2}
                                />
                            ))}
                        </div>
                    ) : (
                        <EmptyState
                            title="No showcases in this category yet"
                            description="Try selecting another category or view all published showcases."
                            actionLabel="View All Work"
                            onAction={() => setActiveCategory('All')}
                        />
                    )}
                </div>
            </section>

            {/* Engineering Commitments */}
            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-[#FAFBF8] border-y border-line">
                <div className="max-w-7xl mx-auto">
                    <SectionHeader
                        eyebrow="Delivery Standards"
                        title="What stays consistent across every build."
                        description="Clear engineering defaults that keep your codebase transparent, portable, and ready for real growth."
                        className="mb-12 sm:mb-14"
                    />

                    <StaggerContainer stagger={0.08} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {ENGINEERING_COMMITMENTS.map((item) => (
                            <StaggerItem key={item.number} y={20}>
                                <div className="bg-white border border-line rounded-[24px] p-7 h-full">
                                    <div className="flex items-center justify-between mb-5">
                                        <span className="font-heading text-xs font-bold text-sage tracking-wider">
                                            {item.number}
                                        </span>
                                        <CheckCircle2 className="w-4 h-4 text-sage" aria-hidden="true" />
                                    </div>
                                    <h3 className="font-heading text-lg font-medium tracking-[-0.015em] text-[#0D1410] mb-2">
                                        {item.title}
                                    </h3>
                                    <p className="text-sm text-ink-muted leading-relaxed">{item.desc}</p>
                                </div>
                            </StaggerItem>
                        ))}
                    </StaggerContainer>
                </div>
            </section>

            <CtaSection
                eyebrow="Start a Project"
                title="Planning a custom software or AI project?"
                description="Share your product concept or workflow challenge and let's map out the architecture together."
                primaryLabel="Start a Project"
                primaryHref="/contact"
                secondaryLabel="Explore Services"
                secondaryHref="/services"
            />
        </>
    );
}
