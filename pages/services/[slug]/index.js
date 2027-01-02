import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import {
    ArrowLeft,
    ArrowRight,
    ArrowUpRight,
    CheckCircle2,
} from 'lucide-react';
import { servicesData, getCoreServices } from '@/lib/services';
import { getServicePartnerPillars } from '@/lib/servicePartnerPillars';
import { getSolutionCardMedia } from '@/lib/serviceDetailMedia';
import { portfolioBySlug, portfolioProjects } from '@/lib/portfolio';
import { SITE_CONFIG } from '@/lib/siteConfig';
import SEO from '@/components/SEO';
import PageHeader from '@/components/ui/PageHeader';
import SectionHeader from '@/components/ui/SectionHeader';
import TechIcon from '@/components/ui/TechIcon';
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

const DEFAULT_HERO_IMAGES = {
    'enterprise-apps': {
        src: '/images/services/enterprise-web-saas-applications.webp',
        alt: 'Enterprise SaaS architecture illustrating cloud, database, privacy, and connected software services',
        fit: 'contain',
        bg: '#2068b4',
    },
    'web-architecture': {
        src: '/images/services/web-architecture-frontend-engineering-v2.webp',
        alt: 'Architectural blueprint concept sketch representing structured design and engineering',
        fit: 'cover',
        bg: '#f2f2f2',
    },
    'web-scraping': {
        src: '/images/services/enterprise-data-automation-integration.webp',
        alt: 'Enterprise data automation and integration isometric illustration with servers and analytics teams',
        fit: 'contain',
        bg: '#FFFFFF',
    },
    'devops-cloud': {
        src: '/images/services/devops-cloud-operations-v2.webp',
        alt: 'Engineer typing beneath holographic DevOps workflow and deployment overlays',
        fit: 'cover',
        bg: '#020612',
    },
    'mobile-innovation': {
        src: '/images/services/mobile-application-engineering.webp',
        alt: 'Cross-platform mobile application engineering showing iOS UI, Android UI, and Flutter build pipeline',
        fit: 'contain',
        bg: '#030d23',
    },
    'immersive-ui-ux': {
        src: '/images/services/product-design-uiux-systems.webp',
        alt: 'UX and UI design systems diagram covering research, wireframes, typography, layouts, and styleguides',
        fit: 'contain',
        bg: '#FFFFFF',
    },
    'growth-marketing': {
        src: '/images/services/technical-seo-web-performance.webp',
        alt: 'Technical SEO and web performance visual with analytics charts, crawler icon, and search interface',
        fit: 'cover',
        bg: '#09121b',
    },
};

function buildDeliverables(service) {
    if (Array.isArray(service.deliverablesList) && service.deliverablesList.length > 0) {
        return service.deliverablesList;
    }
    const items = (service.features || service.capabilities || []).map((title) => ({
        title,
        desc: `Structured around clean engineering standards for ${service.shortTitle || service.title}.`,
    }));
    if (items.length < 4) {
        items.push({
            title: 'Full Code Ownership',
            desc: 'Complete Git repository and documentation handed over cleanly.',
        });
    }
    return items.slice(0, 5);
}

function buildOverviewPoints(service) {
    if (Array.isArray(service.overviewPoints) && service.overviewPoints.length > 0) {
        return service.overviewPoints;
    }
    const caps = service.capabilities || service.features || [];
    return [
        {
            lead: 'Tailored engineering',
            body: service.description || service.summary,
        },
        {
            lead: 'Core focus areas',
            body: caps.length > 0
                ? `include ${caps.slice(0, 3).join(', ')}, designed to plug cleanly into your existing stack.`
                : 'focus on maintainable architecture, clean validation, and smooth production rollouts.',
        },
        {
            lead: 'Practical integration',
            body: 'connects smoothly with your APIs, databases, and operational workflows without unnecessary complexity.',
        },
        {
            lead: 'Quality & handover',
            body: 'delivers responsive layouts, readable code, clear documentation, and full repository ownership.',
        },
    ];
}

function buildValueCards(service, heroImage) {
    const withDetailMedia = (cards) =>
        cards.map((card) => {
            const media = getSolutionCardMedia(service.slug, card.title);
            if (!media) return card;
            return {
                ...card,
                image: media.src,
                fit: media.fit,
                bg: media.bg,
            };
        });

    if (Array.isArray(service.valueCards) && service.valueCards.length === 3) {
        return withDetailMedia(service.valueCards);
    }
    const fallbacks = [
        heroImage,
        {
            src: '/images/services/custom-software-development-v2.webp',
            fit: 'cover',
            bg: '#131416',
        },
        {
            src: '/images/services/devops-cloud-operations-v2.webp',
            fit: 'cover',
            bg: '#020612',
        },
    ];
    if (Array.isArray(service.subServices) && service.subServices.length > 0) {
        const cards = service.subServices.slice(0, 3).map((sub, idx) => {
            const media = fallbacks[idx % fallbacks.length];
            return {
                title: sub.name,
                desc: sub.desc,
                image: media.src,
                fit: media.fit || 'cover',
                bg: media.bg || undefined,
                href: `/services/${service.slug}/${sub.id}`,
            };
        });
        const normalizeWords = (str) =>
            new Set(
                String(str || '')
                    .toLowerCase()
                    .replace(/[^a-z0-9\s]/g, ' ')
                    .split(/\s+/)
                    .filter((w) => w.length >= 2)
                    .map((w) => (w.length > 4 && w.endsWith('s') ? w.slice(0, -1) : w))
            );
        const isTooSimilar = (candidate, existingTitles) => {
            const cWords = normalizeWords(candidate);
            if (cWords.size === 0) return false;
            return existingTitles.some((existing) => {
                if (existing.toLowerCase() === candidate.toLowerCase()) return true;
                const eWords = normalizeWords(existing);
                let overlap = 0;
                for (const w of cWords) {
                    if (eWords.has(w)) overlap += 1;
                }
                return overlap / Math.min(cWords.size, Math.max(1, eWords.size)) >= 0.45;
            });
        };
        const candidateCaps = (service.capabilities || []).filter(
            (cap) => !isTooSimilar(cap, cards.map((c) => c.title))
        );
        let capCursor = 0;
        while (cards.length < 3) {
            const media = fallbacks[cards.length % fallbacks.length];
            const pickedTitle =
                candidateCaps[capCursor++] ||
                (service.capabilities || []).find(
                    (cap) => !cards.some((c) => c.title.toLowerCase() === cap.toLowerCase())
                ) ||
                'Architecture & QA';
            cards.push({
                title: pickedTitle,
                desc: 'Structured implementation, automated checks, and production-ready architecture tailored to your workflows.',
                image: media.src,
                fit: media.fit || 'cover',
                bg: media.bg || undefined,
                href: `/contact?service=${encodeURIComponent(service.title)}`,
            });
        }
        return withDetailMedia(cards);
    }
    return withDetailMedia([
        {
            title: 'Architecture & Scoping',
            desc: 'Clear system design, API contracts, and data models aligned before building.',
            image: fallbacks[0].src,
            fit: fallbacks[0].fit || 'cover',
            bg: fallbacks[0].bg || undefined,
            href: `/contact?service=${encodeURIComponent(service.title)}`,
        },
        {
            title: 'Iterative Delivery',
            desc: 'Working milestones delivered in staging with direct engineering communication.',
            image: fallbacks[1].src,
            fit: fallbacks[1].fit || 'cover',
            bg: fallbacks[1].bg || undefined,
            href: '/process',
        },
        {
            title: 'Quality & Readiness',
            desc: 'Automated builds, responsive QA, security checks, and clean documentation.',
            image: fallbacks[2].src,
            fit: fallbacks[2].fit || 'cover',
            bg: fallbacks[2].bg || undefined,
            href: '/standards',
        },
    ]);
}

export default function ServicePage({ service, slug }) {
    const prefersReducedMotion = useReducedMotion();
    const [deliverIdx, setDeliverIdx] = useState(0);
    const [partnerIdx, setPartnerIdx] = useState(0);

    if (!service) return null;

    const otherCoreServices = getCoreServices().filter((s) => s.slug !== slug);
    const relatedShowcases = resolveRelatedShowcases(service);
    const deliverables = buildDeliverables(service);
    const overviewPoints = buildOverviewPoints(service);
    const partnerPillars = getServicePartnerPillars(slug);
    const heroImage = service.heroImage
        ? {
              src: service.heroImage,
              alt: service.heroImageAlt || service.title,
              fit: service.heroImageFit || 'cover',
              bg: service.heroImageBg || undefined,
          }
        : DEFAULT_HERO_IMAGES[slug] || {
              src: '/images/services/custom-software-development-v2.webp',
              alt: `${service.title} architecture visual`,
              fit: 'cover',
              bg: '#131416',
          };
    const valueCards = buildValueCards(service, heroImage);
    const breadcrumbs = [
        { label: 'Services', href: '/services' },
        { label: service.title, href: `/services/${slug}` },
    ];
    const contactHref = `/contact?service=${encodeURIComponent(service.title)}`;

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
        areaServed: ['BD', 'Global'],
        serviceType: service.title,
    };

    const maxDeliverOffset = Math.max(0, deliverables.length - 1);
    const handleDeliverPrev = () => setDeliverIdx((prev) => (prev - 1 + deliverables.length) % deliverables.length);
    const handleDeliverNext = () => setDeliverIdx((prev) => (prev + 1) % deliverables.length);
    const handlePartnerPrev = () => setPartnerIdx((prev) => (prev - 1 + partnerPillars.length) % partnerPillars.length);
    const handlePartnerNext = () => setPartnerIdx((prev) => (prev + 1) % partnerPillars.length);

    return (
        <>
            <SEO
                title={service.seoTitle || `${service.title} | Codiora Tech`}
                description={service.metaDescription || service.description}
                canonicalPath={`/services/${slug}`}
                breadcrumbs={breadcrumbs}
                extraSchema={serviceSchema}
            />

            {/* 1. Unified Site-Wide Editorial Page Header */}
            <PageHeader
                eyebrow={service.number ? `Service ${service.number}` : 'Service'}
                title={service.title}
                description={service.description}
                breadcrumbs={breadcrumbs}
                actions={
                    <>
                        <Button href={contactHref} variant="primary" size="md" arrow>
                            Book a Discovery Call
                        </Button>
                        <Button href="/case-studies" variant="secondary" size="md">
                            Explore Case Studies
                        </Button>
                    </>
                }
            />

            {/* 2. 2-Column Visual + Capability Breakdown Split */}
            <section className="py-14 sm:py-20 px-5 sm:px-6 lg:px-8 bg-white">
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                    <div className="lg:col-span-6">
                        <div
                            className="relative aspect-[4/3.35] w-full rounded-[28px] overflow-hidden border border-line bg-surface-muted shadow-card"
                            style={heroImage.bg ? { backgroundColor: heroImage.bg } : undefined}
                        >
                            <Image
                                src={heroImage.src}
                                alt={heroImage.alt}
                                fill
                                priority
                                sizes="(max-width: 1024px) 100vw, 50vw"
                                className={
                                    heroImage.fit === 'contain'
                                        ? heroImage.bg === '#FFFFFF'
                                            ? 'object-contain object-center p-4 sm:p-6'
                                            : 'object-contain object-center'
                                        : 'object-cover object-center'
                                }
                            />
                        </div>
                    </div>

                    <div className="lg:col-span-6 space-y-6">
                        <h2 className="font-heading text-[1.95rem] sm:text-[2.45rem] font-medium tracking-[-0.03em] leading-[1.12] text-[#0D1410]">
                            {service.overviewHeading || `Modern ${service.shortTitle || service.title} for Growing Teams`}
                        </h2>

                        <div className="space-y-4 text-sm sm:text-[15px] text-ink-secondary leading-[1.72]">
                            {overviewPoints.map((pt) => (
                                <p key={pt.lead}>
                                    <strong className="font-semibold text-[#0D1410]">{pt.lead}</strong>{' '}
                                    {pt.body}
                                </p>
                            ))}
                        </div>

                        <div className="pt-2">
                            <Button href={contactHref} variant="primary" size="md" arrow>
                                Discuss Your Project
                            </Button>
                        </div>
                    </div>
                </div>
            </section>

            {/* 3. Sliding Deliverables Row ("Our team delivers:") */}
            <section className="py-16 sm:py-20 px-5 sm:px-6 lg:px-8 bg-[#FAFBF8] border-y border-line overflow-x-clip">
                <div className="max-w-7xl mx-auto">
                    <SectionHeader
                        eyebrow="Deliverables"
                        title={`What our ${service.shortTitle || service.title} team delivers.`}
                        description="Practical engineering outcomes structured around maintainability, clarity, and production reliability."
                        className="mb-10 sm:mb-12"
                    />

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                        {Array.from({ length: 4 }).map((_, slotIdx) => {
                            const item = deliverables[(deliverIdx + slotIdx) % deliverables.length];
                            return (
                                <motion.div
                                    key={`${item.title}-${slotIdx}`}
                                    initial={prefersReducedMotion ? false : { opacity: 0.72, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                                    className="rounded-[24px] bg-white border border-line p-6 sm:p-7 flex flex-col justify-between min-h-[215px] shadow-soft"
                                >
                                    <div className="w-10 h-10 rounded-full bg-[#EEF4E9] border border-[#D4E2CC] text-forest flex items-center justify-center mb-6">
                                        <CheckCircle2 className="w-5 h-5 stroke-[1.9]" aria-hidden="true" />
                                    </div>
                                    <div>
                                        <h3 className="font-heading text-lg font-medium tracking-[-0.02em] text-[#0D1410] mb-2">
                                            {item.title}
                                        </h3>
                                        <p className="text-sm text-ink-muted leading-[1.65]">
                                            {item.desc}
                                        </p>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>

                    {deliverables.length > 1 && (
                        <div className="mt-8 flex items-center justify-between gap-4">
                            <button
                                type="button"
                                onClick={handleDeliverPrev}
                                aria-label="Previous deliverable"
                                className="w-10 h-10 rounded-full bg-white hover:bg-[#EEF4E9] border border-line text-forest inline-flex items-center justify-center transition-colors"
                            >
                                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                            </button>

                            <div className="flex items-center gap-2" role="tablist" aria-label="Deliverable slides">
                                {deliverables.map((item, idx) => (
                                    <button
                                        key={item.title}
                                        type="button"
                                        role="tab"
                                        aria-selected={deliverIdx === idx}
                                        aria-label={`Show deliverable ${idx + 1}: ${item.title}`}
                                        onClick={() => setDeliverIdx(idx % (maxDeliverOffset + 1))}
                                        className={`h-2 rounded-full transition-all duration-300 ${
                                            deliverIdx === idx
                                                ? 'w-7 bg-forest'
                                                : 'w-2 bg-[#C5D3BD] hover:bg-sage'
                                        }`}
                                    />
                                ))}
                            </div>

                            <button
                                type="button"
                                onClick={handleDeliverNext}
                                aria-label="Next deliverable"
                                className="w-10 h-10 rounded-full bg-white hover:bg-[#EEF4E9] border border-line text-forest inline-flex items-center justify-center transition-colors"
                            >
                                <ArrowRight className="w-4 h-4" aria-hidden="true" />
                            </button>
                        </div>
                    )}
                </div>
            </section>

            {/* 4. Technologies We Work With (Continuous Auto-Scrolling Marquee) */}
            {service.technologies?.length > 0 && (
                <section className="py-16 sm:py-20 bg-white overflow-x-clip">
                    <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
                        <SectionHeader
                            eyebrow="Tech Stack"
                            title="Built on proven tools your team can adopt cleanly."
                            description="Standard, well-supported frameworks, databases, and runtimes selected around your project requirements."
                            className="mb-10"
                        />
                    </div>

                    <div
                        className="relative max-w-7xl mx-auto px-0 sm:px-6 lg:px-8 editorial-marquee-group"
                        aria-label="Technologies we work with"
                    >
                        <div
                            className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-20 bg-gradient-to-r from-white to-transparent z-10"
                            aria-hidden="true"
                        />
                        <div
                            className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-20 bg-gradient-to-l from-white to-transparent z-10"
                            aria-hidden="true"
                        />

                        {(() => {
                            const repeatCount = Math.max(1, Math.ceil(12 / service.technologies.length));
                            const segmentItems = Array.from({ length: repeatCount }).flatMap(() => service.technologies);
                            return (
                                <div className="editorial-marquee-viewport py-1">
                                    <div
                                        className="editorial-marquee-segment gap-3 pr-3"
                                        style={{ animationDuration: `${Math.max(28, segmentItems.length * 2.4)}s` }}
                                    >
                                        {segmentItems.map((tech, i) => (
                                            <div
                                                key={`a-${tech}-${i}`}
                                                className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-[#F7FAF5] border border-[#DDE7D7] text-sm font-medium text-[#0D1410] shadow-[0_2px_8px_rgba(23,34,27,0.03)] whitespace-nowrap shrink-0"
                                            >
                                                <TechIcon name={tech} />
                                                <span>{tech}</span>
                                            </div>
                                        ))}
                                    </div>
                                    <div
                                        className="editorial-marquee-segment editorial-marquee-segment-clone gap-3 pr-3"
                                        aria-hidden="true"
                                        style={{ animationDuration: `${Math.max(28, segmentItems.length * 2.4)}s` }}
                                    >
                                        {segmentItems.map((tech, i) => (
                                            <div
                                                key={`b-${tech}-${i}`}
                                                className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-[#F7FAF5] border border-[#DDE7D7] text-sm font-medium text-[#0D1410] shadow-[0_2px_8px_rgba(23,34,27,0.03)] whitespace-nowrap shrink-0"
                                            >
                                                <TechIcon name={tech} />
                                                <span>{tech}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            );
                        })()}
                    </div>
                </section>
            )}

            {/* 5. Soft-Sage Framed 3-Column Solutions Panel */}
            <section className="py-6 sm:py-10 px-5 sm:px-6 lg:px-8 bg-white">
                <div className="max-w-7xl mx-auto">
                    <div className="rounded-[30px] bg-gradient-to-br from-[#F2F7EE] via-[#F7FAF5] to-[#ECF3E7] border border-[#DCE7D4] p-7 sm:p-11 lg:p-12">
                        <SectionHeader
                            eyebrow={`${service.shortTitle || service.title} Solutions`}
                            title={`How our ${service.shortTitle || service.title} team delivers value.`}
                            className="mb-10"
                        />

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-9">
                            {valueCards.map((card) => (
                                <Link
                                    key={card.title}
                                    href={contactHref}
                                    className="group flex flex-col justify-between h-full"
                                >
                                    <div>
                                        <div
                                            className="relative aspect-[16/10] w-full rounded-[18px] overflow-hidden border border-[#DCE7D4]/80 bg-white mb-5"
                                            style={card.bg ? { backgroundColor: card.bg } : undefined}
                                        >
                                            <Image
                                                src={card.image}
                                                alt={card.title}
                                                fill
                                                sizes="(max-width: 768px) 100vw, 33vw"
                                                className={
                                                    card.fit === 'contain'
                                                        ? card.bg === '#FFFFFF'
                                                            ? 'object-contain object-center p-3 transition-transform duration-500 ease-out group-hover:scale-[1.03]'
                                                            : 'object-contain object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]'
                                                        : 'object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105'
                                                }
                                            />
                                        </div>
                                        <div>
                                            <h3 className="font-heading text-lg sm:text-[1.2rem] font-semibold tracking-[-0.02em] text-[#0D1410] mb-2.5 group-hover:text-sage transition-colors">
                                                {card.title}
                                            </h3>
                                            <p className="text-sm text-[#4A554D] leading-[1.68]">
                                                {card.desc}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="pt-5 inline-flex items-center gap-1.5 text-sm font-medium text-forest group-hover:text-sage transition-colors">
                                        <span>Explore Details</span>
                                        <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* 6. Related Case Studies (3 Image-Backed Cards) */}
            {relatedShowcases.length > 0 && (
                <section
                    data-testid="related-showcases"
                    className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-white"
                >
                    <div className="max-w-7xl mx-auto">
                        <SectionHeader
                            eyebrow="Related Showcases"
                            title="Selected engineering case studies."
                            description="Inspect representative architectures and product builds delivered with these capabilities."
                            className="mb-10 sm:mb-12"
                        />

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {relatedShowcases.map((project) => (
                                <Link
                                    key={project.slug}
                                    href={`/case-studies/${project.slug}`}
                                    className="group rounded-[22px] overflow-hidden bg-[#F9FAF8] border border-line hover:bg-white hover:border-forest/25 hover:shadow-card transition-all flex flex-col"
                                >
                                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface-muted border-b border-line">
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
                                    <div className="p-6 flex flex-col justify-between flex-1">
                                        <div>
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
                                    </div>
                                </Link>
                            ))}
                        </div>

                        <div className="mt-10">
                            <Link
                                href="/case-studies"
                                className="inline-flex items-center justify-center px-8 py-3 rounded-full bg-[#D5E8C7] hover:bg-lime-brand text-forest text-sm font-medium transition-colors"
                            >
                                Explore Case Studies
                            </Link>
                        </div>
                    </div>
                </section>
            )}

            {/* 7. Service-Specific Horizontal Partner Carousel */}
            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-[#FAFBF8] border-t border-line overflow-x-clip">
                <div className="max-w-7xl mx-auto">
                    <SectionHeader
                        eyebrow="Why Codiora Tech"
                        title={`Choose Codiora Tech as your ${service.shortTitle || service.title} Partner.`}
                        description={`Three focused reasons clients rely on our engineers for ${service.title.toLowerCase()} initiatives.`}
                        className="mb-10 sm:mb-12"
                    />

                    <div className="overflow-hidden">
                        <motion.div
                            className="flex"
                            animate={{ x: `-${partnerIdx * 100}%` }}
                            transition={
                                prefersReducedMotion
                                    ? { duration: 0 }
                                    : { duration: 0.65, ease: [0.22, 1, 0.36, 1] }
                            }
                        >
                            {partnerPillars.map((pillar) => (
                                <div key={pillar.title} className="w-full shrink-0 pr-1">
                                    <div className="rounded-[26px] bg-gradient-to-br from-[#EEF4E9] via-[#F5F9F2] to-[#E5EFE0] border border-[#D4E3CC] p-6 sm:p-9 grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
                                        <div className="lg:col-span-4">
                                            <div
                                                className="relative aspect-[4/3] w-full rounded-[18px] overflow-hidden border border-white shadow-sm bg-white"
                                                style={pillar.imageBg ? { backgroundColor: pillar.imageBg } : undefined}
                                            >
                                                <Image
                                                    src={pillar.image}
                                                    alt={pillar.alt}
                                                    fill
                                                    sizes="(max-width: 1024px) 100vw, 35vw"
                                                    className={
                                                        pillar.imageFit === 'contain'
                                                            ? pillar.imageBg === '#FFFFFF'
                                                                ? 'object-contain object-center p-3'
                                                                : 'object-contain object-center'
                                                            : 'object-cover object-top'
                                                    }
                                                />
                                            </div>
                                        </div>
                                        <div className="lg:col-span-8 space-y-5">
                                            <h3 className="font-heading text-xl sm:text-2xl font-medium tracking-[-0.02em] text-[#0D1410]">
                                                {pillar.title}
                                            </h3>
                                            <ul className="space-y-3">
                                                {pillar.points.map((point) => (
                                                    <li
                                                        key={point}
                                                        className="flex items-start gap-3 text-sm sm:text-[15px] text-ink-secondary leading-[1.68]"
                                                    >
                                                        <CheckCircle2
                                                            className="w-[18px] h-[18px] text-sage shrink-0 mt-0.5"
                                                            aria-hidden="true"
                                                        />
                                                        <span>{point}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </motion.div>
                    </div>

                    <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                        <Button href={contactHref} variant="primary" size="md" arrow>
                            Book a Call
                        </Button>

                        <div className="flex items-center gap-4">
                            <div className="flex items-center gap-2" role="tablist" aria-label="Partner slides">
                                {partnerPillars.map((pillar, idx) => (
                                    <button
                                        key={pillar.title}
                                        type="button"
                                        role="tab"
                                        aria-selected={partnerIdx === idx}
                                        aria-label={`Show partner highlight ${idx + 1}: ${pillar.title}`}
                                        onClick={() => setPartnerIdx(idx)}
                                        className={`h-2 rounded-full transition-all duration-300 ${
                                            partnerIdx === idx
                                                ? 'w-7 bg-forest'
                                                : 'w-2 bg-[#C5D3BD] hover:bg-sage'
                                        }`}
                                    />
                                ))}
                            </div>

                            <div className="flex items-center gap-2">
                                <button
                                    type="button"
                                    onClick={handlePartnerPrev}
                                    aria-label="Previous partner highlight"
                                    className="w-10 h-10 rounded-full bg-white hover:bg-[#EEF4E9] border border-line text-forest inline-flex items-center justify-center transition-colors"
                                >
                                    <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                                </button>
                                <button
                                    type="button"
                                    onClick={handlePartnerNext}
                                    aria-label="Next partner highlight"
                                    className="w-10 h-10 rounded-full bg-white hover:bg-[#EEF4E9] border border-line text-forest inline-flex items-center justify-center transition-colors"
                                >
                                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 8. Explore Other Core Services */}
            <section className="py-16 sm:py-20 px-5 sm:px-6 lg:px-8 bg-white border-t border-line">
                <div className="max-w-7xl mx-auto">
                    <h2 className="font-heading text-xl sm:text-2xl font-medium tracking-[-0.02em] text-[#0D1410] mb-6">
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
                                <h3 className="font-heading text-lg font-medium tracking-[-0.015em] text-[#0D1410] mt-1.5 group-hover:text-sage transition-colors">
                                    {other.title}
                                </h3>
                                <p className="text-sm text-ink-muted mt-1.5 leading-relaxed">
                                    {other.summary}
                                </p>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            <CtaSection
                eyebrow="Start a Project"
                title="Ready to move your roadmap forward?"
                description="Share your requirements and our engineers will outline a clear, practical implementation plan."
                primaryLabel="Get a Free Consultation"
                primaryHref={contactHref}
                secondaryLabel="All Services"
                secondaryHref="/services"
            />
        </>
    );
}
