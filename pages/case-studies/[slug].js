import Image from 'next/image';
import Link from 'next/link';
import {
    ArrowLeft,
    ArrowRight,
    CheckCircle2,
    Cpu,
    FileCheck2,
    Layers,
    Lightbulb,
    Search,
    Shield,
    ShieldCheck,
    Wrench,
} from 'lucide-react';
import SEO from '@/components/SEO';
import Breadcrumbs from '@/components/Breadcrumbs';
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

export default function CaseStudyDetailPage({ project, related = [], slug }) {
    if (!project) return null;

    const breadcrumbs = [
        { label: 'Case Studies', href: '/case-studies' },
        { label: project.title, href: `/case-studies/${slug}` },
    ];

    const constraintsList =
        Array.isArray(project.constraints) && project.constraints.length > 0
            ? project.constraints
            : [project.challenges].filter(Boolean);
    const contextParagraphs = Array.isArray(project.contextParagraphs)
        ? project.contextParagraphs
        : [];
    const solutionPoints = (project.features || []).slice(0, 6);
    const architectureDetails = Array.isArray(project.architectureDetails)
        ? project.architectureDetails
        : [];
    const deliverables = Array.isArray(project.deliverables) ? project.deliverables : [];
    const qaAndSecurity = Array.isArray(project.qaAndSecurity) ? project.qaAndSecurity : [];
    const secondaryShot = project.gallery?.[0] || null;
    const extraGallery = (project.gallery || []).slice(1);

    return (
        <>
            <SEO
                title={`${project.title} | Case Study | Codiora Tech`}
                description={`${project.title}: ${project.tagline} (${project.projectType} by Codiora Tech).`}
                canonicalPath={`/case-studies/${slug}`}
                ogImage={project.image}
                breadcrumbs={breadcrumbs}
            />

            {/* Clean Editorial Case Study Hero */}
            <section className="pt-28 sm:pt-36 pb-12 sm:pb-16 px-5 sm:px-6 lg:px-8 bg-white">
                <div className="max-w-5xl mx-auto">
                    <div className="mb-6">
                        <Breadcrumbs items={breadcrumbs} />
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5 mb-5">
                        <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#EEF4E9] border border-[#D4E3CC] text-xs font-medium text-forest">
                            {project.category}
                        </span>
                        <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#F9FAF8] border border-line text-xs font-medium text-ink-muted">
                            {project.projectType}
                        </span>
                    </div>

                    <h1 className="font-heading text-[2.25rem] sm:text-[3.1rem] lg:text-[3.65rem] font-medium tracking-[-0.03em] leading-[1.08] text-[#0D1410] max-w-4xl">
                        {project.title}
                    </h1>

                    <p className="mt-5 text-base sm:text-[17px] text-ink-secondary leading-[1.7] max-w-3xl">
                        {project.tagline}
                    </p>

                    <div className="mt-8 flex flex-wrap items-center gap-3.5">
                        <Button href="/contact" variant="primary" size="md" arrow>
                            Build Something Similar
                        </Button>
                        <Link
                            href="/case-studies"
                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#F9FAF8] hover:bg-[#EEF4E9] border border-line text-sm font-medium text-forest transition-colors"
                        >
                            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                            <span>All Case Studies</span>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Full-Width Case Study Visual */}
            <section className="pb-14 sm:pb-20 px-5 sm:px-6 lg:px-8 bg-white">
                <div className="max-w-5xl mx-auto">
                    <div className="relative aspect-[16/10] w-full rounded-[28px] overflow-hidden border border-line bg-surface-muted shadow-card">
                        <Image
                            src={project.image}
                            alt={`${project.title}: ${project.tagline}`}
                            fill
                            priority
                            sizes="(max-width: 1024px) 100vw, 1024px"
                            className={`object-cover ${
                                project.imagePosition === 'center' ? 'object-center' : 'object-top'
                            }`}
                        />
                    </div>
                </div>
            </section>

            {/* Extended Structured Editorial Narrative */}
            <section className="py-12 sm:py-16 px-5 sm:px-6 lg:px-8 bg-white border-t border-line/70">
                <div className="max-w-5xl mx-auto space-y-14 sm:space-y-16">
                    {/* 01. Background and Problem Statement */}
                    <div className="space-y-4">
                        <div className="flex items-center gap-3">
                            <span className="w-9 h-9 rounded-xl bg-[#EEF4E9] border border-[#D4E3CC] text-forest inline-flex items-center justify-center shrink-0">
                                <Lightbulb className="w-4 h-4 stroke-[1.9]" aria-hidden="true" />
                            </span>
                            <h2 className="font-heading text-2xl sm:text-[1.9rem] font-medium tracking-[-0.025em] text-[#0D1410]">
                                Background and Problem Statement
                            </h2>
                        </div>

                        <p className="text-[15.5px] sm:text-base text-ink-secondary leading-[1.78] max-w-4xl">
                            {project.overview}
                        </p>

                        {contextParagraphs.map((paragraph, idx) => (
                            <p
                                key={idx}
                                className="text-[15px] text-ink-secondary/95 leading-[1.76] max-w-4xl"
                            >
                                {paragraph}
                            </p>
                        ))}

                        {project.objective && (
                            <div className="pt-2 border-l-2 border-lime-brand pl-5 max-w-3xl">
                                <p className="text-xs font-heading font-semibold uppercase tracking-[0.1em] text-sage mb-1">
                                    Core Engineering Objective
                                </p>
                                <p className="text-[15px] text-forest leading-[1.7]">
                                    {project.objective}
                                </p>
                            </div>
                        )}
                    </div>

                    {/* 02. Soft-Sage Callout Panel: Key Engineering Constraints */}
                    <div className="rounded-[26px] bg-gradient-to-br from-[#F2F7EE] via-[#F7FAF5] to-[#ECF3E7] border border-[#DCE7D4] p-7 sm:p-10 space-y-5">
                        <div className="flex items-center gap-3">
                            <span className="w-9 h-9 rounded-xl bg-white border border-[#D4E3CC] text-forest inline-flex items-center justify-center shrink-0">
                                <Search className="w-4 h-4 stroke-[1.9]" aria-hidden="true" />
                            </span>
                            <h2 className="font-heading text-xl sm:text-[1.65rem] font-medium tracking-[-0.02em] text-[#0D1410]">
                                Key Engineering Constraints
                            </h2>
                        </div>

                        <p className="text-sm sm:text-[15px] text-ink-secondary leading-relaxed">
                            Before designing the implementation, the following technical and UX requirements shaped our architecture:
                        </p>

                        <ul className="space-y-3.5">
                            {constraintsList.map((item, i) => (
                                <li
                                    key={i}
                                    className="flex items-start gap-3 text-sm sm:text-[15px] text-forest leading-[1.65]"
                                >
                                    <span
                                        className="w-1.5 h-1.5 rounded-full bg-sage shrink-0 mt-2.5"
                                        aria-hidden="true"
                                    />
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* 03. Our Approach & Solution (2-Column Split) */}
                    <div className="space-y-6">
                        <div className="flex items-center gap-3">
                            <span className="w-9 h-9 rounded-xl bg-[#EEF4E9] border border-[#D4E3CC] text-forest inline-flex items-center justify-center shrink-0">
                                <ShieldCheck className="w-4 h-4 stroke-[1.9]" aria-hidden="true" />
                            </span>
                            <h2 className="font-heading text-2xl sm:text-[1.9rem] font-medium tracking-[-0.025em] text-[#0D1410]">
                                Our Approach &amp; Solution
                            </h2>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
                            <div className="lg:col-span-7 space-y-5">
                                <p className="text-[15.5px] text-ink-secondary leading-[1.78]">
                                    {project.solution}
                                </p>

                                {solutionPoints.length > 0 && (
                                    <div className="space-y-3 pt-1">
                                        <h3 className="font-heading text-sm font-semibold uppercase tracking-[0.08em] text-sage">
                                            Key Capabilities Implemented
                                        </h3>
                                        <ul className="space-y-2.5">
                                            {solutionPoints.map((feature) => (
                                                <li
                                                    key={feature}
                                                    className="flex items-start gap-2.5 text-sm sm:text-[15px] text-[#0D1410] leading-[1.62]"
                                                >
                                                    <CheckCircle2
                                                        className="w-4 h-4 text-sage shrink-0 mt-1"
                                                        aria-hidden="true"
                                                    />
                                                    <span>{feature}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                )}
                            </div>

                            <div className="lg:col-span-5 space-y-5">
                                {secondaryShot ? (
                                    <figure className="rounded-[22px] overflow-hidden border border-line bg-surface-muted shadow-soft">
                                        <div className="relative aspect-[4/3] w-full">
                                            <Image
                                                src={secondaryShot.src}
                                                alt={secondaryShot.alt}
                                                fill
                                                sizes="(max-width: 1024px) 100vw, 400px"
                                                className="object-cover object-top"
                                            />
                                        </div>
                                        {secondaryShot.caption && (
                                            <figcaption className="px-4 py-3 text-xs text-ink-muted bg-[#FAFBF8] border-t border-line">
                                                {secondaryShot.caption}
                                            </figcaption>
                                        )}
                                    </figure>
                                ) : (
                                    <div className="rounded-[22px] bg-[#FAFBF8] border border-line p-6 sm:p-7 space-y-4">
                                        <h3 className="font-heading text-base font-medium text-[#0D1410]">
                                            Engagement Snapshot
                                        </h3>
                                        <dl className="space-y-3 text-sm">
                                            <div className="flex items-center justify-between gap-4 pb-2.5 border-b border-line/80">
                                                <dt className="text-ink-muted">Discipline</dt>
                                                <dd className="font-medium text-[#0D1410] text-right">{project.category}</dd>
                                            </div>
                                            <div className="flex items-center justify-between gap-4 pb-2.5 border-b border-line/80">
                                                <dt className="text-ink-muted">Domain</dt>
                                                <dd className="font-medium text-[#0D1410] text-right">{project.projectType}</dd>
                                            </div>
                                            <div className="flex items-center justify-between gap-4 pb-2.5 border-b border-line/80">
                                                <dt className="text-ink-muted">Ownership</dt>
                                                <dd className="font-medium text-[#0D1410] text-right">Full Code &amp; IP</dd>
                                            </div>
                                            <div className="flex items-center justify-between gap-4">
                                                <dt className="text-ink-muted">Delivery</dt>
                                                <dd className="font-medium text-[#0D1410] text-right">Direct Engineers</dd>
                                            </div>
                                        </dl>
                                    </div>
                                )}

                                {secondaryShot && (
                                    <div className="rounded-[22px] bg-[#FAFBF8] border border-line p-6 space-y-3.5">
                                        <h3 className="font-heading text-sm font-semibold text-[#0D1410]">
                                            Engagement Snapshot
                                        </h3>
                                        <dl className="space-y-2.5 text-sm">
                                            <div className="flex items-center justify-between gap-4 pb-2 border-b border-line/80">
                                                <dt className="text-ink-muted">Discipline</dt>
                                                <dd className="font-medium text-[#0D1410] text-right">{project.category}</dd>
                                            </div>
                                            <div className="flex items-center justify-between gap-4 pb-2 border-b border-line/80">
                                                <dt className="text-ink-muted">Domain</dt>
                                                <dd className="font-medium text-[#0D1410] text-right">{project.projectType}</dd>
                                            </div>
                                            <div className="flex items-center justify-between gap-4">
                                                <dt className="text-ink-muted">Ownership</dt>
                                                <dd className="font-medium text-[#0D1410] text-right">Full Code &amp; IP</dd>
                                            </div>
                                        </dl>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* 04. System Architecture Breakdown */}
                    <div className="space-y-6 pt-2">
                        <div className="flex items-center gap-3">
                            <span className="w-9 h-9 rounded-xl bg-[#EEF4E9] border border-[#D4E3CC] text-forest inline-flex items-center justify-center shrink-0">
                                <Layers className="w-4 h-4 stroke-[1.9]" aria-hidden="true" />
                            </span>
                            <h2 className="font-heading text-2xl sm:text-[1.9rem] font-medium tracking-[-0.025em] text-[#0D1410]">
                                System Architecture Breakdown
                            </h2>
                        </div>

                        {architectureDetails.length > 0 ? (
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                {architectureDetails.map((item, idx) => (
                                    <div
                                        key={item.layer}
                                        className="rounded-[22px] bg-[#F9FAF8] border border-line p-6 sm:p-7 flex flex-col justify-between"
                                    >
                                        <div>
                                            <span className="font-heading text-xs font-semibold text-sage tracking-[0.06em]">
                                                0{idx + 1}
                                            </span>
                                            <h3 className="font-heading text-lg font-medium text-[#0D1410] mt-2 mb-2">
                                                {item.layer}
                                            </h3>
                                            <p className="text-sm text-ink-muted leading-[1.68]">
                                                {item.detail}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="bg-[#F9FAF8] border border-line rounded-[24px] p-7">
                                    <div className="w-10 h-10 rounded-xl bg-white border border-line text-forest flex items-center justify-center mb-4">
                                        <Layers className="w-5 h-5" aria-hidden="true" />
                                    </div>
                                    <h3 className="font-heading text-lg font-medium text-[#0D1410] mb-2">
                                        Technical Architecture
                                    </h3>
                                    <p className="text-sm text-ink-muted leading-relaxed">
                                        {project.architecture}
                                    </p>
                                </div>
                                <div className="bg-[#F9FAF8] border border-line rounded-[24px] p-7">
                                    <div className="w-10 h-10 rounded-xl bg-white border border-line text-forest flex items-center justify-center mb-4">
                                        <Wrench className="w-5 h-5" aria-hidden="true" />
                                    </div>
                                    <h3 className="font-heading text-lg font-medium text-[#0D1410] mb-2">
                                        Implementation Detail
                                    </h3>
                                    <p className="text-sm text-ink-muted leading-relaxed">
                                        {project.implementation}
                                    </p>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* 05. Deliverables & Quality/Security Standards */}
                    {(deliverables.length > 0 || qaAndSecurity.length > 0) && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                            {deliverables.length > 0 && (
                                <div className="rounded-[24px] bg-white border border-line p-7 sm:p-8 shadow-soft space-y-4">
                                    <div className="flex items-center gap-3">
                                        <span className="w-9 h-9 rounded-xl bg-[#EEF4E9] border border-[#D4E3CC] text-forest inline-flex items-center justify-center shrink-0">
                                            <FileCheck2 className="w-4 h-4 stroke-[1.9]" aria-hidden="true" />
                                        </span>
                                        <h2 className="font-heading text-xl font-medium text-[#0D1410]">
                                            Engineering Deliverables
                                        </h2>
                                    </div>
                                    <ul className="space-y-3 pt-1">
                                        {deliverables.map((item) => (
                                            <li
                                                key={item}
                                                className="flex items-start gap-2.5 text-sm text-ink-secondary leading-[1.62]"
                                            >
                                                <CheckCircle2
                                                    className="w-4 h-4 text-sage shrink-0 mt-0.5"
                                                    aria-hidden="true"
                                                />
                                                <span>{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}

                            {qaAndSecurity.length > 0 && (
                                <div className="rounded-[24px] bg-white border border-line p-7 sm:p-8 shadow-soft space-y-4">
                                    <div className="flex items-center gap-3">
                                        <span className="w-9 h-9 rounded-xl bg-[#EEF4E9] border border-[#D4E3CC] text-forest inline-flex items-center justify-center shrink-0">
                                            <Shield className="w-4 h-4 stroke-[1.9]" aria-hidden="true" />
                                        </span>
                                        <h2 className="font-heading text-xl font-medium text-[#0D1410]">
                                            Quality, Accessibility &amp; Security
                                        </h2>
                                    </div>
                                    <ul className="space-y-3 pt-1">
                                        {qaAndSecurity.map((item) => (
                                            <li
                                                key={item}
                                                className="flex items-start gap-2.5 text-sm text-ink-secondary leading-[1.62]"
                                            >
                                                <CheckCircle2
                                                    className="w-4 h-4 text-sage shrink-0 mt-0.5"
                                                    aria-hidden="true"
                                                />
                                                <span>{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                        </div>
                    )}

                    {/* 06. Core Technology Stack */}
                    <div className="rounded-[24px] bg-[#FAFBF8] border border-line p-7 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                        <div className="flex items-center gap-3 shrink-0">
                            <span className="w-10 h-10 rounded-xl bg-white border border-line text-forest inline-flex items-center justify-center">
                                <Cpu className="w-5 h-5" aria-hidden="true" />
                            </span>
                            <div>
                                <h2 className="font-heading text-lg font-medium text-[#0D1410]">
                                    Core Technology Stack
                                </h2>
                                <p className="text-xs text-ink-muted">
                                    Standard open-source tools with zero vendor lock-in
                                </p>
                            </div>
                        </div>
                        <div className="flex flex-wrap gap-2">
                            {project.technologies.map((tech) => (
                                <TechBadge key={tech} variant="white">
                                    {tech}
                                </TechBadge>
                            ))}
                        </div>
                    </div>

                    {/* Additional Interface Walkthrough Views */}
                    {extraGallery.length > 0 && (
                        <div className="space-y-6 pt-2">
                            <h2 className="font-heading text-2xl font-medium tracking-[-0.02em] text-[#0D1410]">
                                Additional Interface Views
                            </h2>
                            <div className="grid grid-cols-1 gap-6">
                                {extraGallery.map((shot) => (
                                    <figure
                                        key={shot.src}
                                        className="bg-white border border-line rounded-[24px] overflow-hidden shadow-soft"
                                    >
                                        <div className="relative aspect-[16/10] w-full bg-surface-muted">
                                            <Image
                                                src={shot.src}
                                                alt={shot.alt}
                                                fill
                                                sizes="(max-width: 1024px) 100vw, 1024px"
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

                    {/* Related Capability Callout */}
                    {project.relatedService && (
                        <div className="rounded-[26px] bg-forest text-white p-7 sm:p-9 border border-forest-soft flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                            <div>
                                <span className="text-xs font-medium text-lime-brand tracking-[0.04em]">
                                    Related Capability
                                </span>
                                <h2 className="font-heading text-2xl font-medium text-white mt-1.5">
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

            {/* Related Case Studies */}
            {related.length > 0 && (
                <section className="py-16 sm:py-20 px-5 sm:px-6 lg:px-8 bg-[#FAFBF8] border-t border-line">
                    <div className="max-w-7xl mx-auto">
                        <div className="flex items-center justify-between gap-4 mb-10">
                            <h2 className="font-heading text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-[#0D1410]">
                                Related case studies
                            </h2>
                            <Link
                                href="/case-studies"
                                className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest hover:text-sage transition-colors"
                            >
                                <span>Explore All Case Studies</span>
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
                eyebrow="Case Studies"
                title="Have a similar architecture in mind?"
                description="Tell us about your software or AI goals and we will help you scope the right technical path."
                primaryLabel="Get a Free Consultation"
                primaryHref="/contact"
                secondaryLabel="Back to Case Studies"
                secondaryHref="/case-studies"
            />
        </>
    );
}
