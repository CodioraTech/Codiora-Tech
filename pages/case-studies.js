import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import SEO from '@/components/SEO';
import PageHeader from '@/components/ui/PageHeader';
import SectionHeader from '@/components/ui/SectionHeader';
import TechBadge from '@/components/ui/TechBadge';
import { EmptyState } from '@/components/ui/States';
import CtaSection from '@/components/ui/CtaSection';
import { ScrollReveal, StaggerContainer, StaggerItem } from '@/components/ui/MotionPrimitives';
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
        title: 'Transparent Engineering Scope',
        desc: 'Every case study documents the real problem, architectural choices, feature set, and stack behind each digital product.',
    },
    {
        number: '04',
        title: 'Production-Minded Quality',
        desc: 'We prioritize accessibility, clean validation, responsive design, and clear error handling across every codebase.',
    },
];

export default function CaseStudiesPage() {
    const [activeCategory, setActiveCategory] = useState('All');

    const filteredProjects =
        activeCategory === 'All'
            ? portfolioProjects
            : portfolioProjects.filter((project) => project.category === activeCategory);

    return (
        <>
            <SEO
                title="Case Studies | Software & AI Engineering | Codiora Tech"
                description="Explore Codiora Tech case studies covering custom software development, applied AI engineering, automation pipelines, mobile apps, and cloud architecture."
                canonicalPath="/case-studies"
                breadcrumbs={[{ label: 'Case Studies', href: '/case-studies' }]}
            />

            <PageHeader
                eyebrow="Case Studies"
                title="Case Studies: Showcasing Our Engineering Work"
                description="Explore detailed architectural breakdowns of web platforms, AI assistants, automation pipelines, and cloud-ready digital products crafted by Codiora Tech."
                breadcrumbs={[{ label: 'Case Studies', href: '/case-studies' }]}
            />

            {/* Editorial Case Studies Listing (2-Column Horizontal Rows) */}
            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-white">
                <div className="max-w-7xl mx-auto">
                    <SectionHeader
                        eyebrow="Selected Builds"
                        title="Architecture breakdowns by discipline."
                        description="Filter across software engineering, applied AI, business automation, mobile apps, and cloud systems."
                        className="mb-10 sm:mb-12"
                    />

                    {/* Category Filter Bar */}
                    <div
                        role="tablist"
                        aria-label="Filter case studies by category"
                        className="flex flex-wrap items-center gap-2.5 mb-12 sm:mb-16"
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

                    {/* Horizontal Editorial Case Study Rows */}
                    {filteredProjects.length > 0 ? (
                        <div className="divide-y divide-line border-t border-b border-line">
                            {filteredProjects.map((project, idx) => (
                                <ScrollReveal key={project.slug} y={20} amount={0.1}>
                                    <article className="py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center group">
                                        {/* Left Editorial Text Column */}
                                        <div className="lg:col-span-6 space-y-4">
                                            <div className="flex flex-wrap items-center gap-2.5">
                                                <span className="text-xs font-medium text-sage tracking-[0.02em]">
                                                    {project.category}
                                                </span>
                                                <span className="text-[#CBD6C5]" aria-hidden="true">
                                                    /
                                                </span>
                                                <span className="text-xs text-ink-muted">
                                                    {project.projectType}
                                                </span>
                                            </div>

                                            <h2 className="font-heading text-2xl sm:text-[2.15rem] lg:text-[2.35rem] font-medium tracking-[-0.028em] leading-[1.15] text-[#0D1410]">
                                                <Link
                                                    href={`/case-studies/${project.slug}`}
                                                    className="hover:text-sage transition-colors"
                                                >
                                                    {project.title}
                                                </Link>
                                            </h2>

                                            <p className="text-sm sm:text-[15.5px] text-ink-secondary leading-[1.68] max-w-xl">
                                                {project.shortDescription || project.tagline}
                                            </p>

                                            <p className="text-sm text-ink-muted leading-[1.65] max-w-xl">
                                                {project.solution || project.objective}
                                            </p>

                                            {project.technologies?.length > 0 && (
                                                <div className="flex flex-wrap gap-2 pt-1">
                                                    {project.technologies.slice(0, 4).map((tech) => (
                                                        <TechBadge key={tech} variant="light">
                                                            {tech}
                                                        </TechBadge>
                                                    ))}
                                                </div>
                                            )}

                                            <div className="pt-2">
                                                <Link
                                                    href={`/case-studies/${project.slug}`}
                                                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest hover:text-sage transition-colors"
                                                >
                                                    <span className="underline decoration-[#B8E986] decoration-2 underline-offset-4">
                                                        Learn more about this case study
                                                    </span>
                                                    <ArrowUpRight
                                                        className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                                        aria-hidden="true"
                                                    />
                                                </Link>
                                            </div>
                                        </div>

                                        {/* Right Large Rounded Showcase Image */}
                                        <div className="lg:col-span-6">
                                            <Link
                                                href={`/case-studies/${project.slug}`}
                                                aria-label={`Read ${project.title} case study`}
                                                className="block relative aspect-[16/10] w-full rounded-[24px] overflow-hidden border border-line bg-surface-muted shadow-soft"
                                            >
                                                <Image
                                                    src={project.image}
                                                    alt={`${project.title}: ${project.tagline}`}
                                                    fill
                                                    priority={idx < 2}
                                                    sizes="(max-width: 1024px) 100vw, 50vw"
                                                    className={`object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] ${
                                                        project.imagePosition === 'center'
                                                            ? 'object-center'
                                                            : 'object-top'
                                                    }`}
                                                />
                                            </Link>
                                        </div>
                                    </article>
                                </ScrollReveal>
                            ))}
                        </div>
                    ) : (
                        <EmptyState
                            title="No case studies in this category"
                            description="Try selecting a different engineering discipline to inspect more builds."
                            actionLabel="Explore All Case Studies"
                            onAction={() => setActiveCategory('All')}
                        />
                    )}
                </div>
            </section>

            {/* Engineering Principles Band */}
            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-[#FAFBF8] border-t border-line">
                <div className="max-w-7xl mx-auto">
                    <SectionHeader
                        eyebrow="Delivery Standards"
                        title="How every case study is engineered."
                        description="Consistent architecture habits we bring to client builds, internal prototypes, and modernization initiatives."
                        className="mb-12"
                    />

                    <StaggerContainer stagger={0.08} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {ENGINEERING_COMMITMENTS.map((item) => (
                            <StaggerItem key={item.number} y={20}>
                                <div className="h-full bg-white border border-line rounded-[24px] p-7 shadow-soft">
                                    <div className="flex items-center justify-between mb-5">
                                        <span className="font-heading text-xs font-semibold text-sage">
                                            {item.number}
                                        </span>
                                        <CheckCircle2 className="w-4 h-4 text-sage" aria-hidden="true" />
                                    </div>
                                    <h3 className="font-heading text-lg font-medium tracking-[-0.02em] text-[#0D1410] mb-2">
                                        {item.title}
                                    </h3>
                                    <p className="text-sm text-ink-muted leading-relaxed">
                                        {item.desc}
                                    </p>
                                </div>
                            </StaggerItem>
                        ))}
                    </StaggerContainer>
                </div>
            </section>

            <CtaSection
                eyebrow="Start Building"
                title="Ready to Build Something Dependable?"
                description="Share your product requirements or modernization goals and our engineers will outline a clear technical roadmap."
                primaryLabel="Get a Free Consultation"
                primaryHref="/contact"
            />
        </>
    );
}
