import Link from 'next/link';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import SEO from '@/components/SEO';
import PageHeader from '@/components/ui/PageHeader';
import SectionHeader from '@/components/ui/SectionHeader';
import ServiceCard from '@/components/ui/ServiceCard';
import Button from '@/components/ui/Button';
import CtaSection from '@/components/ui/CtaSection';
import { getCoreServices, servicesData } from '@/lib/services';

const SPECIALIZED_SLUGS = [
    'enterprise-apps',
    'web-architecture',
    'web-scraping',
    'devops-cloud',
    'mobile-innovation',
    'immersive-ui-ux',
    'growth-marketing',
];

export default function Services() {
    const coreServices = getCoreServices();
    const specializedServices = SPECIALIZED_SLUGS.map((slug) => servicesData[slug]).filter(Boolean);

    return (
        <>
            <SEO
                title="Services | Software Development, AI & Cloud | Codiora Tech"
                description="Explore Codiora Tech's four core engineering practices: Software Development, AI Engineering, AI & Business Automation, and Cloud Engineering."
                canonicalPath="/services"
                breadcrumbs={[{ label: 'Services', href: '/services' }]}
            />

            <PageHeader
                eyebrow="Capabilities"
                title="Software, AI, and cloud services built for clarity and scale."
                description="We partner with businesses to design, build, and modernize digital products—combining full-stack software engineering, applied AI integration, operational automation, and resilient cloud infrastructure."
                breadcrumbs={[{ label: 'Services', href: '/services' }]}
                actions={
                    <>
                        <Button href="/contact" variant="primary" size="md" arrow>
                            Start a Project
                        </Button>
                        <Button href="/process" variant="secondary" size="md">
                            See Our Process
                        </Button>
                    </>
                }
            />

            {/* Core 4 Flagship Services */}
            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-canvas">
                <div className="max-w-7xl mx-auto">
                    <SectionHeader
                        eyebrow="Core Practices"
                        title="Four core disciplines, engineered end to end."
                        description="Each practice can be engaged independently or combined into a unified product delivery roadmap."
                        className="mb-12"
                    />

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        {coreServices.map((service, index) => (
                            <ServiceCard
                                key={service.slug}
                                service={service}
                                variant="bento"
                                featured={index === 0}
                            />
                        ))}
                    </div>
                </div>
            </section>

            {/* Specialized Capabilities Directory (Preserving all existing tracks) */}
            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-white border-y border-line">
                <div className="max-w-7xl mx-auto">
                    <SectionHeader
                        eyebrow="Specialized Tracks"
                        title="Focused engineering capabilities across the product lifecycle."
                        description="Targeted tracks supporting product teams with frontend architecture, data automation, mobile companion apps, UI/UX systems, and technical SEO."
                        className="mb-12"
                    />

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {specializedServices.map((service) => (
                            <Link
                                key={service.slug}
                                href={`/services/${service.slug}`}
                                className="group bg-canvas border border-line rounded-3xl p-7 hover:bg-white hover:border-forest/25 hover:shadow-card transition-all duration-300 flex flex-col justify-between"
                            >
                                <div>
                                    <h3 className="font-heading text-xl font-bold text-forest mb-2.5 group-hover:text-sage transition-colors">
                                        {service.title}
                                    </h3>
                                    <p className="text-sm text-ink-muted leading-relaxed mb-5">
                                        {service.summary}
                                    </p>
                                    <ul className="space-y-2 mb-6">
                                        {(service.capabilities || []).slice(0, 3).map((cap) => (
                                            <li
                                                key={cap}
                                                className="flex items-start gap-2 text-xs text-ink-secondary"
                                            >
                                                <CheckCircle2
                                                    className="w-3.5 h-3.5 text-sage shrink-0 mt-0.5"
                                                    aria-hidden="true"
                                                />
                                                <span>{cap}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="pt-4 border-t border-line flex items-center justify-between text-xs font-semibold text-forest">
                                    <span>View Capability</span>
                                    <ArrowRight
                                        className="w-4 h-4 text-ink-muted group-hover:text-forest group-hover:translate-x-1 transition-all"
                                        aria-hidden="true"
                                    />
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* How Engagements Start */}
            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-canvas">
                <div className="max-w-7xl mx-auto">
                    <div className="bg-white border border-line rounded-3xl p-8 sm:p-12">
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                            <div className="lg:col-span-5">
                                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-sage">
                                    Not sure where to start?
                                </span>
                                <h2 className="font-heading text-2xl sm:text-3xl font-bold text-forest mt-2 mb-3">
                                    Begin with a structured technical scoping conversation.
                                </h2>
                                <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                                    Share your goals, existing stack, or workflow bottleneck. We help clarify architecture trade-offs, realistic milestones, and whether custom software, AI integration, or process automation makes the most practical sense.
                                </p>
                            </div>
                            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
                                {[
                                    {
                                        step: '01',
                                        title: 'Problem Review',
                                        desc: 'Understand operational needs, constraints, and existing systems.',
                                    },
                                    {
                                        step: '02',
                                        title: 'Architecture Scope',
                                        desc: 'Outline practical technical options, stack choices, and phases.',
                                    },
                                    {
                                        step: '03',
                                        title: 'Delivery Plan',
                                        desc: 'Agree on milestones, communication cadence, and clear ownership.',
                                    },
                                ].map((item) => (
                                    <div
                                        key={item.step}
                                        className="bg-canvas border border-line rounded-2xl p-5"
                                    >
                                        <span className="font-heading text-xs font-bold text-sage">
                                            {item.step}
                                        </span>
                                        <h3 className="font-heading text-base font-bold text-forest mt-2 mb-1.5">
                                            {item.title}
                                        </h3>
                                        <p className="text-xs text-ink-muted leading-relaxed">
                                            {item.desc}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <CtaSection
                title="Need a technical partner for your next initiative?"
                description="Tell us what you are building and we will help map a clear, realistic engineering plan."
                primaryLabel="Discuss Your Project"
                primaryHref="/contact"
                secondaryLabel="View Our Work"
                secondaryHref="/portfolio"
            />
        </>
    );
}
