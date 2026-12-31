import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, CheckCircle2, Cpu, Layers, Wrench } from 'lucide-react';
import SEO from '@/components/SEO';
import PageHeader from '@/components/ui/PageHeader';
import TechBadge from '@/components/ui/TechBadge';
import ProjectCard from '@/components/ui/ProjectCard';
import Button from '@/components/ui/Button';
import CtaSection from '@/components/ui/CtaSection';
import { portfolioBySlug, portfolioProjects, getRelatedProjects } from '@/lib/portfolio';

export async function getStaticPaths() {
    const paths = portfolioProjects.map((project) => ({
        params: { slug: project.slug },
    }));
    return { paths, fallback: false };
}

export async function getStaticProps({ params }) {
    const project = portfolioBySlug[params.slug] || null;
    if (!project) {
        return { notFound: true };
    }
    const related = getRelatedProjects(project.relatedSlugs);
    return {
        props: {
            project,
            related,
            slug: params.slug,
        },
    };
}

export default function ProjectDetailPage({ project, related = [], slug }) {
    if (!project) return null;

    const breadcrumbs = [
        { label: 'Our Work', href: '/portfolio' },
        { label: project.title, href: `/portfolio/${slug}` },
    ];

    return (
        <>
            <SEO
                title={`${project.title} | Case Study | Codiora Tech`}
                description={`${project.title}: ${project.tagline} (${project.projectType} by Codiora Tech).`}
                canonicalPath={`/portfolio/${slug}`}
                ogImage={project.image}
                breadcrumbs={breadcrumbs}
            />

            <PageHeader
                eyebrow={`${project.category} · ${project.projectType}`}
                title={project.title}
                description={project.tagline}
                breadcrumbs={breadcrumbs}
                meta={
                    <>
                        <TechBadge variant="lime">{project.projectType}</TechBadge>
                        <TechBadge variant="white">{project.category}</TechBadge>
                    </>
                }
                actions={
                    <>
                        <Button href="/contact" variant="primary" size="md" arrow>
                            Build Something Similar
                        </Button>
                        <Link
                            href="/portfolio"
                            className="inline-flex items-center gap-2 text-sm font-semibold text-ink-muted hover:text-forest transition-colors px-3 py-2"
                        >
                            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                            <span>All Work</span>
                        </Link>
                    </>
                }
            />

            {/* Main Visual & Overview */}
            <section className="py-14 sm:py-20 px-5 sm:px-6 lg:px-8 bg-canvas">
                <div className="max-w-6xl mx-auto space-y-14">
                    {/* Screenshot Showcase */}
                    <div className="relative aspect-[4/3] sm:aspect-[16/10] w-full rounded-[2rem] overflow-hidden border border-line bg-surface-muted shadow-card">
                        <Image
                            src={project.image}
                            alt={`${project.title}: ${project.tagline}`}
                            fill
                            priority
                            sizes="(max-width: 1200px) 100vw, 1152px"
                            className={`object-cover ${
                                project.imagePosition === 'center' ? 'object-center' : 'object-top'
                            }`}
                        />
                    </div>

                    {/* Overview + Tech Stack Sidebar */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                        <div className="lg:col-span-8 bg-white border border-line rounded-3xl p-7 sm:p-10 shadow-soft space-y-6">
                            <div>
                                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-sage">
                                    Project Overview
                                </span>
                                <h2 className="font-heading text-2xl sm:text-3xl font-bold text-forest mt-2 mb-3">
                                    Context &amp; Scope
                                </h2>
                                <p className="text-base text-ink-secondary leading-relaxed">
                                    {project.overview}
                                </p>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-line">
                                <div>
                                    <h3 className="font-heading text-lg font-bold text-forest mb-2">
                                        Problem &amp; Objective
                                    </h3>
                                    <p className="text-sm text-ink-muted leading-relaxed">
                                        {project.objective}
                                    </p>
                                </div>
                                <div>
                                    <h3 className="font-heading text-lg font-bold text-forest mb-2">
                                        Engineered Solution
                                    </h3>
                                    <p className="text-sm text-ink-muted leading-relaxed">
                                        {project.solution}
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="lg:col-span-4 space-y-6">
                            <div className="bg-white border border-line rounded-3xl p-7 shadow-soft">
                                <h2 className="font-heading text-base font-bold text-forest mb-4">
                                    Technology Stack
                                </h2>
                                <div className="flex flex-wrap gap-2">
                                    {project.technologies.map((tech) => (
                                        <TechBadge key={tech} variant="light">
                                            {tech}
                                        </TechBadge>
                                    ))}
                                </div>
                            </div>

                            <div className="bg-sage-subtle border border-sage-light rounded-3xl p-6">
                                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-sage mb-1.5">
                                    Project Classification
                                </p>
                                <p className="font-heading text-base font-bold text-forest mb-2">
                                    {project.projectType}
                                </p>
                                <p className="text-xs text-ink-muted leading-relaxed">
                                    Published to demonstrate architecture patterns and interface quality without fabricated client metrics or unverified business outcomes.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Additional Interface Views Gallery */}
                    {project.gallery && project.gallery.length > 0 && (
                        <div className="space-y-6">
                            <div>
                                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-sage">
                                    Interface Walkthrough
                                </span>
                                <h2 className="font-heading text-2xl sm:text-3xl font-bold text-forest mt-2">
                                    Additional Screens &amp; Layout Detail
                                </h2>
                            </div>
                            <div className="grid grid-cols-1 gap-6">
                                {project.gallery.map((shot) => (
                                    <figure
                                        key={shot.src}
                                        className="bg-white border border-line rounded-[2rem] overflow-hidden shadow-soft"
                                    >
                                        <div className="relative aspect-[4/3] w-full bg-surface-muted">
                                            <Image
                                                src={shot.src}
                                                alt={shot.alt}
                                                fill
                                                sizes="(max-width: 1200px) 100vw, 1152px"
                                                className="object-cover object-top"
                                            />
                                        </div>
                                        {shot.caption && (
                                            <figcaption className="px-6 py-4 text-xs sm:text-sm text-ink-muted border-t border-line">
                                                {shot.caption}
                                            </figcaption>
                                        )}
                                    </figure>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Key Features */}
                    <div className="bg-white border border-line rounded-3xl p-7 sm:p-10 shadow-soft">
                        <span className="text-xs font-semibold uppercase tracking-[0.14em] text-sage">
                            Capabilities Built
                        </span>
                        <h2 className="font-heading text-2xl sm:text-3xl font-bold text-forest mt-2 mb-6">
                            Key features
                        </h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {project.features.map((feature) => (
                                <div
                                    key={feature}
                                    className="flex items-start gap-3 p-4 rounded-2xl bg-canvas border border-line"
                                >
                                    <CheckCircle2
                                        className="w-4 h-4 text-sage shrink-0 mt-0.5"
                                        aria-hidden="true"
                                    />
                                    <span className="text-sm text-forest leading-relaxed">
                                        {feature}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Technical Architecture, Challenges, Implementation */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="bg-white border border-line rounded-3xl p-7 shadow-soft">
                            <div className="w-10 h-10 rounded-2xl bg-lime-soft border border-lime-border text-forest flex items-center justify-center mb-5">
                                <Layers className="w-5 h-5" aria-hidden="true" />
                            </div>
                            <h3 className="font-heading text-lg font-bold text-forest mb-2.5">
                                Technical Architecture
                            </h3>
                            <p className="text-sm text-ink-muted leading-relaxed">
                                {project.architecture}
                            </p>
                        </div>

                        <div className="bg-white border border-line rounded-3xl p-7 shadow-soft">
                            <div className="w-10 h-10 rounded-2xl bg-surface-muted border border-line text-forest flex items-center justify-center mb-5">
                                <Cpu className="w-5 h-5" aria-hidden="true" />
                            </div>
                            <h3 className="font-heading text-lg font-bold text-forest mb-2.5">
                                Development Challenges
                            </h3>
                            <p className="text-sm text-ink-muted leading-relaxed">
                                {project.challenges}
                            </p>
                        </div>

                        <div className="bg-white border border-line rounded-3xl p-7 shadow-soft">
                            <div className="w-10 h-10 rounded-2xl bg-surface-muted border border-line text-forest flex items-center justify-center mb-5">
                                <Wrench className="w-5 h-5" aria-hidden="true" />
                            </div>
                            <h3 className="font-heading text-lg font-bold text-forest mb-2.5">
                                Implementation Details
                            </h3>
                            <p className="text-sm text-ink-muted leading-relaxed">
                                {project.implementation}
                            </p>
                        </div>
                    </div>

                    {/* Related Service Banner */}
                    {project.relatedService && (
                        <div className="bg-forest text-white rounded-3xl p-7 sm:p-9 border border-forest-soft flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                            <div>
                                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-lime-brand">
                                    Related Capability
                                </span>
                                <h2 className="font-heading text-2xl font-bold text-white mt-1.5">
                                    {project.relatedService.title}
                                </h2>
                                <p className="text-sm text-white/75 mt-1 max-w-xl">
                                    {project.relatedService.desc}
                                </p>
                            </div>
                            <Button
                                href={project.relatedService.url}
                                variant="lime"
                                size="md"
                                arrow
                                className="shrink-0"
                            >
                                Explore Service
                            </Button>
                        </div>
                    )}
                </div>
            </section>

            {/* Related Projects */}
            {related.length > 0 && (
                <section className="py-16 sm:py-20 px-5 sm:px-6 lg:px-8 bg-white border-t border-line">
                    <div className="max-w-7xl mx-auto">
                        <div className="flex items-center justify-between gap-4 mb-10">
                            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-forest">
                                Related showcases
                            </h2>
                            <Link
                                href="/portfolio"
                                className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest hover:text-sage transition-colors"
                            >
                                <span>View all</span>
                                <ArrowRight className="w-4 h-4" aria-hidden="true" />
                            </Link>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
                            {related.map((item) => (
                                <ProjectCard key={item.slug} project={item} />
                            ))}
                        </div>
                    </div>
                </section>
            )}

            <CtaSection
                title="Have a similar architecture in mind?"
                description="Tell us about your software or AI goals and we will help you scope the right technical path."
                primaryLabel="Start a Conversation"
                primaryHref="/contact"
                secondaryLabel="Back to Our Work"
                secondaryHref="/portfolio"
            />
        </>
    );
}
