import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import {
    ArrowRight,
    CheckCircle2,
    Cloud,
    Lock,
    Layers,
    ShieldCheck,
    Sliders,
    Workflow,
} from 'lucide-react';
import { servicesData, getCoreServices } from '@/lib/services';
import { portfolioBySlug, portfolioProjects } from '@/lib/portfolio';
import { SITE_CONFIG } from '@/lib/siteConfig';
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

export async function getStaticPaths() {
    const paths = Object.keys(servicesData).map((slug) => ({
        params: { slug },
    }));
    return { paths, fallback: false };
}

export async function getStaticProps({ params }) {
    const service = servicesData[params.slug] || null;
    if (!service) {
        return { notFound: true };
    }
    return { props: { service, slug: params.slug } };
}

function AnimatedRim({ layoutId, active, reducedMotion }) {
    if (!active) return null;
    return (
        <motion.div
            layoutId={reducedMotion ? undefined : layoutId}
            aria-hidden="true"
            transition={
                reducedMotion
                    ? { duration: 0.15 }
                    : { type: 'spring', stiffness: 300, damping: 28 }
            }
            className="pointer-events-none absolute -inset-[2px] rounded-[25px] p-[2px] bg-[linear-gradient(135deg,rgba(255,255,255,0.65)_0%,#C7D3C4_22%,#8F9F8B_50%,#EFF3EE_78%,#B7C4B4_100%)] shadow-[0_24px_46px_-24px_rgba(92,118,88,0.34)] z-0"
        >
            <div className="w-full h-full rounded-[23px] bg-gradient-to-b from-[#F5F9F2] via-[#F9FBF7] to-[#F4F8F1]" />
        </motion.div>
    );
}

/**
 * Distinct discipline-specific editorial block so each of the four flagship
 * service pages delivers genuinely tailored technical depth.
 */
function ServiceUniqueModule({ slug, service }) {
    if (slug === 'product-software-engineering' && service.businessProblems) {
        return (
            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-white border-y border-line">
                <div className="max-w-7xl mx-auto">
                    <SectionHeader
                        eyebrow="Business Problems We Solve"
                        title="Turning operational friction into structured software."
                        description="Custom engineering pays off most when off-the-shelf tools break down around your domain workflows or growth constraints."
                        className="mb-12"
                    />
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {service.businessProblems.map((item, idx) => (
                            <div
                                key={item.problem}
                                className="bg-[#F9FAF8] border border-line rounded-[24px] p-7 flex flex-col justify-between"
                            >
                                <div>
                                    <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white border border-line font-heading text-xs font-semibold text-forest mb-5">
                                        0{idx + 1}
                                    </span>
                                    <h3 className="font-heading text-lg font-medium tracking-[-0.015em] text-[#0D1410] mb-3">
                                        {item.problem}
                                    </h3>
                                    <p className="text-sm text-ink-muted leading-relaxed">
                                        {item.resolution}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        );
    }

    if (slug === 'ai-machine-learning' && service.modelStrategyComparison) {
        const { heading, intro, options } = service.modelStrategyComparison;
        return (
            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-[#17221B] text-white">
                <div className="max-w-7xl mx-auto">
                    <SectionHeader
                        eyebrow="Practical AI Architecture"
                        title={heading}
                        description={intro}
                        dark
                        className="mb-12"
                    />
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        {options.map((opt, idx) => (
                            <div
                                key={opt.label}
                                className={`rounded-[26px] p-8 border ${
                                    idx === 0
                                        ? 'bg-white/[0.07] border-lime-brand/30'
                                        : 'bg-white/[0.04] border-white/15'
                                }`}
                            >
                                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-lime-brand text-xs font-semibold uppercase tracking-wider mb-5">
                                    Path 0{idx + 1}
                                </span>
                                <h3 className="font-heading text-2xl font-medium tracking-[-0.02em] text-white mb-4">
                                    {opt.label}
                                </h3>
                                <div className="space-y-4 text-sm text-white/80 leading-relaxed">
                                    <div>
                                        <p className="text-xs font-semibold uppercase tracking-wider text-lime-brand mb-1">
                                            When it fits best
                                        </p>
                                        <p>{opt.whenToUse}</p>
                                    </div>
                                    <div className="pt-4 border-t border-white/10">
                                        <p className="text-xs font-semibold uppercase tracking-wider text-white/60 mb-1">
                                            Engineering approach
                                        </p>
                                        <p>{opt.approach}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        );
    }

    if (slug === 'business-process-automation') {
        const safeguards = [
            {
                icon: Sliders,
                title: 'Deterministic Rules Where Precision Matters',
                desc: 'Calculations, schema validations, permissions, and state transitions run in deterministic code rather than probabilistic guesswork.',
            },
            {
                icon: ShieldCheck,
                title: 'Human-in-the-Loop Checkpoints',
                desc: 'High-impact actions such as financial approvals, outbound messages, or policy exceptions route into clean review queues before execution.',
            },
            {
                icon: Workflow,
                title: 'Observable Logs & Safe Retries',
                desc: 'Every automated workflow records inputs, decisions, and API outcomes with idempotent retries and clear failure notifications.',
            },
        ];

        return (
            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-[#EEF4E9]/60 border-y border-line">
                <div className="max-w-7xl mx-auto">
                    <SectionHeader
                        eyebrow="Automation Safeguards"
                        title="Designed for operational reliability, not brittle demos."
                        description="Business automation only saves time when teams trust how it behaves on edge cases. We build human oversight and clear error handling into every workflow."
                        className="mb-12"
                    />
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {safeguards.map((item) => {
                            const Icon = item.icon;
                            return (
                                <div
                                    key={item.title}
                                    className="bg-white border border-line rounded-[24px] p-7 shadow-soft"
                                >
                                    <div className="w-11 h-11 rounded-full bg-[#E5EFE0] border border-[#D4E3CC] text-forest flex items-center justify-center mb-5">
                                        <Icon className="w-5 h-5" aria-hidden="true" />
                                    </div>
                                    <h3 className="font-heading text-lg font-medium tracking-[-0.015em] text-[#0D1410] mb-2.5">
                                        {item.title}
                                    </h3>
                                    <p className="text-sm text-ink-muted leading-relaxed">{item.desc}</p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>
        );
    }

    if (slug === 'data-cloud-infrastructure') {
        const pillars = [
            {
                icon: Layers,
                title: 'Reproducible Environments',
                desc: 'Containerized Docker builds and versioned infrastructure configs reduce drift between local development, staging, and production.',
            },
            {
                icon: Lock,
                title: 'Security & Secret Hygiene',
                desc: 'Least-privilege credentials, HTTPS/TLS headers, strict environment separation, and rate-limited public endpoints.',
            },
            {
                icon: Cloud,
                title: 'Observability & Backups',
                desc: 'Structured logs, automated database backups, health probes, and clear alerting so operational issues surface early.',
            },
        ];

        return (
            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-white border-y border-line">
                <div className="max-w-7xl mx-auto">
                    <SectionHeader
                        eyebrow="Infrastructure Pillars"
                        title="Operational fundamentals built into every deployment."
                        description="We favor clean, well-understood infrastructure patterns that your team can operate confidently without unnecessary complexity."
                        className="mb-12"
                    />
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {pillars.map((item) => {
                            const Icon = item.icon;
                            return (
                                <div
                                    key={item.title}
                                    className="bg-[#F9FAF8] border border-line rounded-[24px] p-7"
                                >
                                    <div className="w-11 h-11 rounded-full bg-forest text-lime-brand flex items-center justify-center mb-5">
                                        <Icon className="w-5 h-5" aria-hidden="true" />
                                    </div>
                                    <h3 className="font-heading text-lg font-medium tracking-[-0.015em] text-[#0D1410] mb-2.5">
                                        {item.title}
                                    </h3>
                                    <p className="text-sm text-ink-muted leading-relaxed">{item.desc}</p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>
        );
    }

    return null;
}

export function resolveRelatedShowcases(service) {
    const resolved = [];
    const seen = new Set();

    (service.relatedProjects || []).forEach((item) => {
        const full = portfolioBySlug[item.slug];
        if (full && !seen.has(full.slug)) {
            seen.add(full.slug);
            resolved.push({
                ...full,
                customDesc: item.desc || full.shortDescription,
            });
        }
    });

    for (const candidate of portfolioProjects) {
        if (resolved.length >= 3) break;
        if (!seen.has(candidate.slug)) {
            seen.add(candidate.slug);
            resolved.push({
                ...candidate,
                customDesc: candidate.shortDescription,
            });
        }
    }

    return resolved.slice(0, 3);
}

export default function ServicePage({ service, slug }) {
    const prefersReducedMotion = useReducedMotion();
    const [activeWorkIdx, setActiveWorkIdx] = useState(null);

    if (!service) return null;

    const otherCoreServices = getCoreServices().filter((s) => s.slug !== slug);
    const relatedShowcases = resolveRelatedShowcases(service);
    const breadcrumbs = [
        { label: 'Services', href: '/services' },
        { label: service.title, href: `/services/${slug}` },
    ];

    const serviceSchema = {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: service.title,
        description: service.metaDescription || service.description,
        provider: {
            '@type': 'Organization',
            name: SITE_CONFIG.name,
            url: SITE_CONFIG.domain,
        },
        url: `${SITE_CONFIG.domain}/services/${slug}`,
    };

    const contactServiceParam = service.isCore
        ? service.shortTitle || service.title
        : service.title;

    return (
        <>
            <SEO
                title={service.seoTitle}
                description={service.metaDescription}
                canonicalPath={`/services/${slug}`}
                breadcrumbs={breadcrumbs}
                serviceSchema={serviceSchema}
            />

            <PageHeader
                eyebrow={service.number ? `Service ${service.number}` : 'Service'}
                title={service.title}
                description={service.description}
                breadcrumbs={breadcrumbs}
                actions={
                    <>
                        <Button
                            href={`/contact?service=${encodeURIComponent(contactServiceParam)}`}
                            variant="primary"
                            size="lg"
                            arrow
                        >
                            Discuss {service.shortTitle || service.title}
                        </Button>
                        <Button href="/case-studies" variant="secondary" size="lg">
                            Explore Case Studies
                        </Button>
                    </>
                }
            />

            {/* Overview: Core Capabilities & Technologies */}
            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-[#FAFBF8]">
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    {/* Capabilities Matrix */}
                    <div className="lg:col-span-7 bg-white border border-line rounded-[26px] p-7 sm:p-9 shadow-soft">
                        <span className="text-xs font-semibold uppercase tracking-[0.14em] text-sage">
                            Scope of Work
                        </span>
                        <h2 className="font-heading text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-[#0D1410] mt-2 mb-6">
                            Key capabilities
                        </h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                            {(service.capabilities || service.features || []).map((cap) => (
                                <div
                                    key={cap}
                                    className="flex items-start gap-2.5 p-3.5 rounded-2xl bg-[#F9FAF8] border border-line"
                                >
                                    <CheckCircle2
                                        className="w-4 h-4 text-sage shrink-0 mt-0.5"
                                        aria-hidden="true"
                                    />
                                    <span className="text-sm font-medium text-[#0D1410] leading-snug">
                                        {cap}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right Column: Engineering Standards & Tech Stack */}
                    <div className="lg:col-span-5 space-y-6">
                        <div className="bg-white border border-line rounded-[26px] p-7 shadow-soft">
                            <h2 className="font-heading text-lg font-medium tracking-[-0.015em] text-[#0D1410] mb-4">
                                What you can expect
                            </h2>
                            <ul className="space-y-3">
                                {(service.benefits || []).map((benefit) => (
                                    <li
                                        key={benefit}
                                        className="flex items-start gap-2.5 text-sm text-ink-secondary"
                                    >
                                        <span
                                            className="w-2 h-2 rounded-full bg-lime-brand border border-forest/20 mt-1.5 shrink-0"
                                            aria-hidden="true"
                                        />
                                        <span>{benefit}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {service.technologies && service.technologies.length > 0 && (
                            <div className="bg-white border border-line rounded-[26px] p-7 shadow-soft">
                                <h2 className="font-heading text-lg font-medium tracking-[-0.015em] text-[#0D1410] mb-4">
                                    Technologies we use
                                </h2>
                                <div className="flex flex-wrap gap-2">
                                    {service.technologies.map((tech) => (
                                        <TechBadge key={tech} variant="light">
                                            {tech}
                                        </TechBadge>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </section>

            {/* Unique Discipline Module */}
            <ServiceUniqueModule slug={slug} service={service} />

            {/* Use Cases (for flagship services) */}
            {service.useCases && service.useCases.length > 0 && (
                <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-[#FAFBF8]">
                    <div className="max-w-7xl mx-auto">
                        <SectionHeader
                            eyebrow="Practical Applications"
                            title={`Where ${service.shortTitle || service.title} creates real leverage.`}
                            description="Representative engagement areas where our team regularly helps organizations architect and ship dependable solutions."
                            className="mb-12"
                        />
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {service.useCases.map((uc, idx) => (
                                <div
                                    key={uc.title}
                                    className="bg-white border border-line rounded-[24px] p-7 sm:p-8 shadow-soft"
                                >
                                    <span className="font-heading text-xs font-semibold text-sage tracking-wider">
                                        USE CASE 0{idx + 1}
                                    </span>
                                    <h3 className="font-heading text-xl font-medium tracking-[-0.02em] text-[#0D1410] mt-2 mb-2.5">
                                        {uc.title}
                                    </h3>
                                    <p className="text-sm sm:text-[15px] text-ink-muted leading-relaxed">
                                        {uc.description}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* Specialized Sub-Services */}
            {service.subServices && service.subServices.length > 0 && (
                <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-white border-y border-line">
                    <div className="max-w-7xl mx-auto">
                        <SectionHeader
                            eyebrow="Focused Deliverables"
                            title="Specialized offerings within this practice."
                            description="Explore focused engagement tracks tailored to specific engineering milestones."
                            className="mb-10"
                        />
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {service.subServices.map((sub) => (
                                <Link
                                    key={sub.id}
                                    href={`/services/${slug}/${sub.id}`}
                                    className="group bg-[#F9FAF8] border border-line rounded-[24px] p-7 hover:bg-white hover:border-forest/25 hover:shadow-card transition-all flex flex-col justify-between"
                                >
                                    <div>
                                        <h3 className="font-heading text-xl font-medium tracking-[-0.02em] text-[#0D1410] mb-2.5 group-hover:text-sage transition-colors">
                                            {sub.name}
                                        </h3>
                                        <p className="text-sm text-ink-muted leading-relaxed mb-6">
                                            {sub.desc}
                                        </p>
                                    </div>
                                    <span className="inline-flex items-center gap-2 text-xs font-semibold text-forest">
                                        <span>Explore details</span>
                                        <ArrowRight
                                            className="w-4 h-4 transition-transform group-hover:translate-x-1"
                                            aria-hidden="true"
                                        />
                                    </span>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* Development Approach */}
            {service.approach && service.approach.length > 0 && (
                <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-[#FAFBF8]">
                    <div className="max-w-7xl mx-auto">
                        <SectionHeader
                            eyebrow="Delivery Approach"
                            title="How we execute this practice."
                            action={
                                <Button href="/process" variant="secondary" size="sm" arrow>
                                    Full Process
                                </Button>
                            }
                            className="mb-10"
                        />
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                            {service.approach.map((item) => (
                                <div
                                    key={item.step}
                                    className="bg-white border border-line rounded-[24px] p-6 shadow-soft"
                                >
                                    <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#E5EFE0] border border-[#D4E3CC] font-heading text-xs font-semibold text-forest mb-5">
                                        {item.step}
                                    </span>
                                    <h3 className="font-heading text-lg font-medium tracking-[-0.015em] text-[#0D1410] mb-2">
                                        {item.title}
                                    </h3>
                                    <p className="text-sm text-ink-muted leading-relaxed">
                                        {item.desc}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* Related Showcases (3 Image-Backed Work Showcase Cards) + Other Core Services */}
            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-white border-t border-line">
                <div className="max-w-7xl mx-auto space-y-16">
                    {relatedShowcases.length > 0 && (
                        <div data-testid="related-showcases">
                            <SectionHeader
                                eyebrow="Related Showcases"
                                title="Selected work in this practice."
                                description="Inspect three representative software, AI, and interface builds connected to this capability."
                                className="mb-10 sm:mb-12"
                            />

                            <StaggerContainer
                                stagger={0.09}
                                className="grid grid-cols-1 md:grid-cols-3 gap-6"
                                onMouseLeave={() => setActiveWorkIdx(null)}
                            >
                                {relatedShowcases.map((project, idx) => {
                                    const isHovered = activeWorkIdx === idx;
                                    return (
                                        <StaggerItem key={project.slug} y={22}>
                                            <Link
                                                href={`/case-studies/${project.slug}`}
                                                onMouseEnter={() => setActiveWorkIdx(idx)}
                                                onFocus={() => setActiveWorkIdx(idx)}
                                                className={`group relative rounded-[24px] transition-transform duration-300 block h-full ${
                                                    isHovered ? '-translate-y-1' : ''
                                                }`}
                                            >
                                                <AnimatedRim
                                                    layoutId="service-related-work-rim"
                                                    active={isHovered}
                                                    reducedMotion={prefersReducedMotion}
                                                />

                                                <div className="relative z-10 h-full rounded-[22px] overflow-hidden bg-[#F9FAF8] border border-[#EFF1EE] flex flex-col">
                                                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface-muted">
                                                        <Image
                                                            src={project.image}
                                                            alt={`${project.title}: ${project.projectType}`}
                                                            fill
                                                            sizes="(max-width: 768px) 100vw, 33vw"
                                                            className={`object-cover ${
                                                                project.imagePosition === 'center'
                                                                    ? 'object-center'
                                                                    : 'object-top'
                                                            } transition-transform duration-500 ease-out group-hover:scale-[1.04]`}
                                                        />
                                                    </div>

                                                    <div className="px-5 sm:px-6 py-5 flex flex-col justify-between flex-1">
                                                        <div>
                                                            <p className="text-xs text-ink-muted mb-1">
                                                                {SITE_CONFIG.name} · {project.projectType}
                                                            </p>
                                                            <h3 className="font-heading text-lg sm:text-[1.25rem] font-medium tracking-[-0.02em] text-[#0D1410] group-hover:text-sage transition-colors">
                                                                {project.title}
                                                            </h3>
                                                            <p className="mt-2 text-xs sm:text-sm text-ink-muted leading-relaxed line-clamp-2">
                                                                {project.customDesc}
                                                            </p>
                                                        </div>
                                                    </div>
                                                </div>
                                            </Link>
                                        </StaggerItem>
                                    );
                                })}
                            </StaggerContainer>

                            <ScrollReveal y={14} delay={0.1} className="mt-10">
                                <Link
                                    href="/case-studies"
                                    className="inline-flex items-center justify-center px-8 py-3 rounded-full bg-[#D5E8C7] hover:bg-lime-brand text-forest text-sm font-medium transition-colors"
                                >
                                    Explore Case Studies
                                </Link>
                            </ScrollReveal>
                        </div>
                    )}

                    <div className="pt-8 border-t border-line">
                        <h2 className="font-heading text-xl font-medium tracking-[-0.02em] text-[#0D1410] mb-5">
                            Explore our other core services
                        </h2>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                            {otherCoreServices.slice(0, 3).map((other) => (
                                <Link
                                    key={other.slug}
                                    href={`/services/${other.slug}`}
                                    className="group p-6 rounded-[22px] bg-[#F9FAF8] border border-line hover:bg-white hover:border-forest/25 hover:shadow-soft transition-all"
                                >
                                    <span className="font-heading text-xs font-semibold text-sage">
                                        {other.number}
                                    </span>
                                    <h3 className="font-heading text-lg font-medium tracking-[-0.015em] text-[#0D1410] mt-1 group-hover:text-sage transition-colors">
                                        {other.title}
                                    </h3>
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <CtaSection
                eyebrow="Start a Project"
                title={`Ready to Scope Your ${service.shortTitle || service.title} Project?`}
                description="Share your objectives and technical constraints, and our engineers will follow up with a clear path forward."
                primaryLabel="Start a Conversation"
                primaryHref={`/contact?service=${encodeURIComponent(contactServiceParam)}`}
            />
        </>
    );
}
