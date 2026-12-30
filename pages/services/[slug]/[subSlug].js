import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { servicesData } from '@/lib/services';
import { SITE_CONFIG } from '@/lib/siteConfig';
import SEO from '@/components/SEO';
import PageHeader from '@/components/ui/PageHeader';
import TechBadge from '@/components/ui/TechBadge';
import ProcessTimeline from '@/components/ui/ProcessTimeline';
import Button from '@/components/ui/Button';
import CtaSection from '@/components/ui/CtaSection';

export async function getStaticPaths() {
    const paths = [];
    Object.keys(servicesData).forEach((slug) => {
        const service = servicesData[slug];
        if (service.subServices) {
            service.subServices.forEach((sub) => {
                paths.push({
                    params: { slug, subSlug: sub.id },
                });
            });
        }
    });

    return { paths, fallback: false };
}

export async function getStaticProps({ params }) {
    const service = servicesData[params.slug] || null;
    const subService = service?.subServices?.find((s) => s.id === params.subSlug) || null;
    if (!service || !subService) {
        return { notFound: true };
    }
    return { props: { service, subService, slug: params.slug } };
}

export default function SubServicePage({ service, subService, slug }) {
    if (!service || !subService) return null;

    const { details } = subService;
    const breadcrumbs = [
        { label: 'Services', href: '/services' },
        { label: service.title, href: `/services/${slug}` },
        { label: subService.name, href: `/services/${slug}/${subService.id}` },
    ];

    const serviceSchema = {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: subService.name,
        description: subService.desc,
        provider: {
            '@type': 'Organization',
            name: SITE_CONFIG.name,
            url: SITE_CONFIG.domain,
        },
        url: `${SITE_CONFIG.domain}/services/${slug}/${subService.id}`,
    };

    return (
        <>
            <SEO
                title={`${subService.name} | Codiora Tech`}
                description={subService.desc}
                canonicalPath={`/services/${slug}/${subService.id}`}
                breadcrumbs={breadcrumbs}
                serviceSchema={serviceSchema}
            />

            <PageHeader
                eyebrow={service.title}
                title={subService.name}
                description={subService.desc}
                breadcrumbs={breadcrumbs}
                actions={
                    <>
                        <Button
                            href={`/contact?service=${encodeURIComponent(service.shortTitle || service.title)}`}
                            variant="primary"
                            size="md"
                            arrow
                        >
                            Discuss This Capability
                        </Button>
                        <Link
                            href={`/services/${slug}`}
                            className="inline-flex items-center gap-2 text-sm font-semibold text-ink-muted hover:text-forest transition-colors px-3 py-2"
                        >
                            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                            <span>Back to {service.title}</span>
                        </Link>
                    </>
                }
            />

            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-canvas">
                <div className="max-w-7xl mx-auto space-y-16">
                    {/* What We Do + Stack */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                        <div className="lg:col-span-7 bg-white border border-line rounded-3xl p-8 sm:p-10 shadow-soft">
                            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-sage">
                                Engineering Scope
                            </span>
                            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-forest mt-2 mb-4">
                                What we build
                            </h2>
                            <p className="text-base text-ink-secondary leading-relaxed">
                                {details.whatWeDo}
                            </p>
                        </div>

                        <div className="lg:col-span-5 bg-white border border-line rounded-3xl p-8 shadow-soft">
                            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-sage">
                                Technology Stack
                            </span>
                            <h2 className="font-heading text-xl font-bold text-forest mt-2 mb-4">
                                Core tools &amp; frameworks
                            </h2>
                            <div className="flex flex-wrap gap-2">
                                {(details.technologies || []).map((tech) => (
                                    <TechBadge key={tech} variant="light">
                                        {tech}
                                    </TechBadge>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Execution Stages */}
                    <div>
                        <div className="mb-8">
                            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-sage">
                                Execution Steps
                            </span>
                            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-forest mt-2">
                                How we deliver {subService.name}
                            </h2>
                        </div>
                        <ProcessTimeline steps={details.process || []} columns={4} />
                    </div>
                </div>
            </section>

            <CtaSection
                title={`Planning a ${subService.name} initiative?`}
                description="Let's review your technical requirements and define a clear delivery plan."
                primaryLabel="Let's Talk"
                primaryHref={`/contact?service=${encodeURIComponent(service.shortTitle || service.title)}`}
                secondaryLabel={`More in ${service.title}`}
                secondaryHref={`/services/${slug}`}
            />
        </>
    );
}
