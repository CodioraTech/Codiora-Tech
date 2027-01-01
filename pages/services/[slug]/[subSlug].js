import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft } from 'lucide-react';
import { servicesData } from '@/lib/services';
import { SITE_CONFIG } from '@/lib/siteConfig';
import { resolveRelatedShowcases } from './index';
import SEO from '@/components/SEO';
import PageHeader from '@/components/ui/PageHeader';
import SectionHeader from '@/components/ui/SectionHeader';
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
    const relatedShowcases = resolveRelatedShowcases(service);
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

            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-[#FAFBF8]">
                <div className="max-w-7xl mx-auto space-y-16">
                    {/* What We Do + Stack */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                        <div className="lg:col-span-7 bg-white border border-line rounded-[26px] p-8 sm:p-10 shadow-soft">
                            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-sage">
                                Engineering Scope
                            </span>
                            <h2 className="font-heading text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-[#0D1410] mt-2 mb-4">
                                What we build
                            </h2>
                            <p className="text-base text-ink-secondary leading-relaxed">
                                {details.whatWeDo}
                            </p>
                        </div>

                        <div className="lg:col-span-5 bg-white border border-line rounded-[26px] p-8 shadow-soft">
                            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-sage">
                                Technology Stack
                            </span>
                            <h2 className="font-heading text-xl font-medium tracking-[-0.02em] text-[#0D1410] mt-2 mb-4">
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
                        <SectionHeader
                            eyebrow="Execution Steps"
                            title={`How we deliver ${subService.name}.`}
                            description="Clear engineering checkpoints from discovery through launch."
                            className="mb-10"
                        />
                        <ProcessTimeline steps={details.process || []} columns={4} />
                    </div>
                </div>
            </section>

            {/* Related Showcases (3 Image Cards) */}
            {relatedShowcases.length > 0 && (
                <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-white border-t border-line">
                    <div className="max-w-7xl mx-auto">
                        <SectionHeader
                            eyebrow="Related Showcases"
                            title="Selected work in this practice."
                            description="Inspect three representative projects built with these capabilities."
                            className="mb-10 sm:mb-12"
                        />

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {relatedShowcases.map((project) => (
                                <Link
                                    key={project.slug}
                                    href={`/case-studies/${project.slug}`}
                                    className="group rounded-[22px] overflow-hidden bg-[#F9FAF8] border border-line hover:bg-white hover:border-forest/25 hover:shadow-card transition-all flex flex-col"
                                >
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
                                    <div className="px-5 sm:px-6 py-5">
                                        <p className="text-xs text-ink-muted mb-1">
                                            {SITE_CONFIG.name} · {project.projectType}
                                        </p>
                                        <h3 className="font-heading text-lg font-medium tracking-[-0.02em] text-[#0D1410] group-hover:text-sage transition-colors">
                                            {project.title}
                                        </h3>
                                        <p className="mt-2 text-xs sm:text-sm text-ink-muted leading-relaxed line-clamp-2">
                                            {project.customDesc}
                                        </p>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            <CtaSection
                eyebrow="Start a Project"
                title={`Planning a ${subService.name} Initiative?`}
                description="Let us review your technical requirements and outline a clear, realistic delivery plan."
                primaryLabel="Let's Talk"
                primaryHref={`/contact?service=${encodeURIComponent(service.shortTitle || service.title)}`}
            />
        </>
    );
}
