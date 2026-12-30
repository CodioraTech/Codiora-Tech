import Link from 'next/link';
import {
    ArrowRight,
    CheckCircle2,
    Cloud,
    Code2,
    Cpu,
    Lock,
    Layers,
    ShieldCheck,
    Sliders,
    Workflow,
} from 'lucide-react';
import { servicesData, getCoreServices } from '@/lib/services';
import { SITE_CONFIG } from '@/lib/siteConfig';
import SEO from '@/components/SEO';
import PageHeader from '@/components/ui/PageHeader';
import SectionHeader from '@/components/ui/SectionHeader';
import TechBadge from '@/components/ui/TechBadge';
import Button from '@/components/ui/Button';
import CtaSection from '@/components/ui/CtaSection';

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

/**
 * Distinct discipline-specific editorial block so each of the four flagship
 * service pages delivers genuinely tailored technical depth—not a duplicated template.
 */
function ServiceUniqueModule({ slug, service }) {
    if (slug === 'software-development' && service.businessProblems) {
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
                                className="bg-canvas border border-line rounded-3xl p-7 flex flex-col justify-between"
                            >
                                <div>
                                    <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white border border-line font-heading text-xs font-bold text-forest mb-5">
                                        0{idx + 1}
                                    </span>
                                    <h3 className="font-heading text-lg font-bold text-forest mb-3">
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

    if (slug === 'ai-engineering' && service.modelStrategyComparison) {
        const { heading, intro, options } = service.modelStrategyComparison;
        return (
            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-forest text-white">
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
                                className={`rounded-3xl p-8 border ${
                                    idx === 0
                                        ? 'bg-white/[0.07] border-lime-brand/30'
                                        : 'bg-white/[0.04] border-white/15'
                                }`}
                            >
                                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-lime-brand text-xs font-semibold uppercase tracking-wider mb-5">
                                    Path 0{idx + 1}
                                </span>
                                <h3 className="font-heading text-2xl font-bold text-white mb-4">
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

    if (slug === 'ai-automation') {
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
            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-sage-subtle border-y border-sage-light">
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
                                    className="bg-white border border-line rounded-3xl p-7 shadow-soft"
                                >
                                    <div className="w-11 h-11 rounded-2xl bg-lime-soft border border-lime-border text-forest flex items-center justify-center mb-5">
                                        <Icon className="w-5 h-5" aria-hidden="true" />
                                    </div>
                                    <h3 className="font-heading text-lg font-bold text-forest mb-2.5">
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

    if (slug === 'cloud-engineering') {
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
                                    className="bg-canvas border border-line rounded-3xl p-7"
                                >
                                    <div className="w-11 h-11 rounded-2xl bg-forest text-lime-brand flex items-center justify-center mb-5">
                                        <Icon className="w-5 h-5" aria-hidden="true" />
                                    </div>
                                    <h3 className="font-heading text-lg font-bold text-forest mb-2.5">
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

export default function ServicePage({ service, slug }) {
    if (!service) return null;

    const otherCoreServices = getCoreServices().filter((s) => s.slug !== slug);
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
                        <Button href="/portfolio" variant="secondary" size="lg">
                            View Selected Work
                        </Button>
                    </>
                }
            />

            {/* Overview: Core Capabilities & Technologies */}
            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-canvas">
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    {/* Capabilities Matrix */}
                    <div className="lg:col-span-7 bg-white border border-line rounded-3xl p-7 sm:p-9 shadow-soft">
                        <span className="text-xs font-semibold uppercase tracking-[0.14em] text-sage">
                            Scope of Work
                        </span>
                        <h2 className="font-heading text-2xl sm:text-3xl font-bold text-forest mt-2 mb-6">
                            Key capabilities
                        </h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                            {(service.capabilities || service.features || []).map((cap) => (
                                <div
                                    key={cap}
                                    className="flex items-start gap-2.5 p-3.5 rounded-2xl bg-canvas border border-line"
                                >
                                    <CheckCircle2
                                        className="w-4 h-4 text-sage shrink-0 mt-0.5"
                                        aria-hidden="true"
                                    />
                                    <span className="text-sm font-medium text-forest leading-snug">
                                        {cap}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right Column: Engineering Standards & Tech Stack */}
                    <div className="lg:col-span-5 space-y-6">
                        <div className="bg-white border border-line rounded-3xl p-7 shadow-soft">
                            <h2 className="font-heading text-lg font-bold text-forest mb-4">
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
                            <div className="bg-white border border-line rounded-3xl p-7 shadow-soft">
                                <h2 className="font-heading text-lg font-bold text-forest mb-4">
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
                <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-canvas">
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
                                    className="bg-white border border-line rounded-3xl p-7 sm:p-8 shadow-soft"
                                >
                                    <span className="font-heading text-xs font-bold text-sage tracking-wider">
                                        USE CASE 0{idx + 1}
                                    </span>
                                    <h3 className="font-heading text-xl font-bold text-forest mt-2 mb-2.5">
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
                            className="mb-10"
                        />
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {service.subServices.map((sub) => (
                                <Link
                                    key={sub.id}
                                    href={`/services/${slug}/${sub.id}`}
                                    className="group bg-canvas border border-line rounded-3xl p-7 hover:bg-white hover:border-forest/25 hover:shadow-card transition-all flex flex-col justify-between"
                                >
                                    <div>
                                        <h3 className="font-heading text-xl font-bold text-forest mb-2.5 group-hover:text-sage transition-colors">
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
                <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-canvas">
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
                                    className="bg-white border border-line rounded-3xl p-6 shadow-soft"
                                >
                                    <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-lime-soft border border-lime-border font-heading text-xs font-bold text-forest mb-5">
                                        {item.step}
                                    </span>
                                    <h3 className="font-heading text-lg font-bold text-forest mb-2">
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

            {/* Related Showcase Work & Other Core Services */}
            <section className="py-16 sm:py-20 px-5 sm:px-6 lg:px-8 bg-white border-t border-line">
                <div className="max-w-7xl mx-auto space-y-14">
                    {service.relatedProjects && service.relatedProjects.length > 0 && (
                        <div>
                            <h2 className="font-heading text-2xl font-bold text-forest mb-6">
                                Related showcases
                            </h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                {service.relatedProjects.map((project) => (
                                    <Link
                                        key={project.slug}
                                        href={`/portfolio/${project.slug}`}
                                        className="group bg-canvas border border-line rounded-2xl p-6 hover:bg-white hover:border-forest/25 hover:shadow-soft transition-all flex items-center justify-between gap-4"
                                    >
                                        <div>
                                            <h3 className="font-heading text-lg font-bold text-forest group-hover:text-sage transition-colors">
                                                {project.title}
                                            </h3>
                                            <p className="text-sm text-ink-muted mt-1">{project.desc}</p>
                                        </div>
                                        <ArrowRight
                                            className="w-5 h-5 text-ink-muted group-hover:text-forest group-hover:translate-x-1 transition-all shrink-0"
                                            aria-hidden="true"
                                        />
                                    </Link>
                                ))}
                            </div>
                        </div>
                    )}

                    <div>
                        <h2 className="font-heading text-lg font-bold text-forest mb-4">
                            Explore our other core services
                        </h2>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                            {otherCoreServices.slice(0, 3).map((other) => (
                                <Link
                                    key={other.slug}
                                    href={`/services/${other.slug}`}
                                    className="group p-5 rounded-2xl bg-canvas border border-line hover:bg-white hover:border-forest/25 transition-all"
                                >
                                    <span className="font-heading text-xs font-bold text-sage">
                                        {other.number}
                                    </span>
                                    <h3 className="font-heading text-base font-bold text-forest mt-1 group-hover:text-sage transition-colors">
                                        {other.title}
                                    </h3>
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <CtaSection
                title={`Ready to scope your ${service.shortTitle || service.title} project?`}
                description="Share your objectives and technical constraints, and we will follow up with a clear path forward."
                primaryLabel="Start a Conversation"
                primaryHref={`/contact?service=${encodeURIComponent(contactServiceParam)}`}
                secondaryLabel="All Services"
                secondaryHref="/services"
            />
        </>
    );
}
