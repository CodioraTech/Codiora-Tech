import Link from 'next/link';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import SEO from '@/components/SEO';
import PageHeader from '@/components/ui/PageHeader';
import SectionHeader from '@/components/ui/SectionHeader';
import ServiceCard from '@/components/ui/ServiceCard';
import Button from '@/components/ui/Button';
import CtaSection from '@/components/ui/CtaSection';
import { StaggerContainer, StaggerItem } from '@/components/ui/MotionPrimitives';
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

const SCOPING_STEPS = [
    {
        step: '01',
        title: 'Problem Review',
        desc: 'Understand operational needs, constraints, and existing systems clearly before writing code.',
    },
    {
        step: '02',
        title: 'Architecture Scope',
        desc: 'Outline practical technical options, stack choices, and realistic delivery phases.',
    },
    {
        step: '03',
        title: 'Delivery Plan',
        desc: 'Align on milestones, communication cadence, and full repository ownership.',
    },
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
                description="We partner with businesses to design, build, and modernize digital products by combining full-stack software engineering, applied AI integration, operational automation, and resilient cloud infrastructure."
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
            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-white">
                <div className="max-w-7xl mx-auto">
                    <SectionHeader
                        eyebrow="Core Practices"
                        title="Four core disciplines, engineered end to end."
                        description="Each practice can be engaged independently or combined into a unified product delivery roadmap tailored to your goals."
                        className="mb-12 sm:mb-14"
                    />

                    <StaggerContainer stagger={0.08} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        {coreServices.map((service, index) => (
                            <StaggerItem key={service.slug} y={22}>
                                <ServiceCard
                                    service={service}
                                    variant="bento"
                                    featured={index === 0}
                                />
                            </StaggerItem>
                        ))}
                    </StaggerContainer>
                </div>
            </section>

            {/* Specialized Capabilities Directory */}
            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-[#FAFBF8] border-y border-line">
                <div className="max-w-7xl mx-auto">
                    <SectionHeader
                        eyebrow="Specialized Tracks"
                        title="Focused engineering capabilities across the lifecycle."
                        description="Targeted tracks supporting product teams with frontend architecture, data automation, mobile companion apps, UI/UX systems, and technical SEO."
                        className="mb-12 sm:mb-14"
                    />

                    <StaggerContainer stagger={0.07} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {specializedServices.map((service) => (
                            <StaggerItem key={service.slug} y={20}>
                                <Link
                                    href={`/services/${service.slug}`}
                                    className="group bg-white border border-line rounded-[24px] p-7 hover:border-forest/25 hover:shadow-card transition-all duration-300 flex flex-col justify-between h-full"
                                >
                                    <div>
                                        <h3 className="font-heading text-xl font-medium tracking-[-0.02em] text-[#0D1410] mb-2.5 group-hover:text-sage transition-colors">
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
                            </StaggerItem>
                        ))}
                    </StaggerContainer>
                </div>
            </section>

            {/* How Engagements Start (Unified Editorial Format) */}
            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-white">
                <div className="max-w-7xl mx-auto">
                    <SectionHeader
                        eyebrow="Not sure where to start?"
                        title="Begin with a structured technical scoping session."
                        description="Share your goals, existing stack, or workflow bottleneck. We help clarify architecture trade-offs, realistic milestones, and the most practical path forward."
                        className="mb-12 sm:mb-14"
                    />

                    <StaggerContainer stagger={0.1} className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {SCOPING_STEPS.map((item) => (
                            <StaggerItem key={item.step} y={20}>
                                <div className="bg-[#F9FAF8] border border-line rounded-[24px] p-7 sm:p-8 h-full flex flex-col justify-between">
                                    <div>
                                        <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#D5E8C7] text-forest font-heading text-xs font-bold mb-6">
                                            {item.step}
                                        </span>
                                        <h3 className="font-heading text-xl font-medium tracking-[-0.02em] text-[#0D1410] mb-2.5">
                                            {item.title}
                                        </h3>
                                        <p className="text-sm text-ink-muted leading-[1.65]">
                                            {item.desc}
                                        </p>
                                    </div>
                                </div>
                            </StaggerItem>
                        ))}
                    </StaggerContainer>
                </div>
            </section>

            <CtaSection
                eyebrow="Start a Project"
                title="Need a technical partner for your next initiative?"
                description="Tell us what you are building and we will help map a clear, realistic engineering plan."
                primaryLabel="Discuss Your Project"
                primaryHref="/contact"
                secondaryLabel="Explore Case Studies"
                secondaryHref="/case-studies"
            />
        </>
    );
}
