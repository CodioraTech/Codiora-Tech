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
import { portfolioBySlug, portfolioProjects } from '@/lib/portfolio';
import { SITE_CONFIG } from '@/lib/siteConfig';
import SEO from '@/components/SEO';
import Breadcrumbs from '@/components/Breadcrumbs';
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
        src: '/images/blog/erp-pos-cloud-retail-systems.webp',
        alt: 'Enterprise SaaS application and dashboard architecture',
    },
    'web-architecture': {
        src: '/images/blog/custom-web-application-development.webp',
        alt: 'Modern web architecture and frontend engineering',
    },
    'web-scraping': {
        src: '/images/blog/ai-business-process-automation.webp',
        alt: 'Structured data ingestion and automated ETL workflows',
    },
    'devops-cloud': {
        src: '/images/services/devops.webp',
        alt: 'Modern cloud infrastructure and DevOps operations',
    },
    'mobile-innovation': {
        src: '/images/services/mobile.webp',
        alt: 'Cross-platform mobile application screens and ergonomics',
    },
    'immersive-ui-ux': {
        src: '/images/services/uiux.webp',
        alt: 'Wireframe user flows and modular UI/UX design systems',
    },
    'growth-marketing': {
        src: '/images/blog/industry-digital-platforms.webp',
        alt: 'Technical SEO architecture and performance analytics',
    },
};

const PARTNER_PILLARS = [
    {
        title: 'Direct Senior Engineers on Every Build',
        image: '/images/why/why.webp',
        alt: 'Codiora Tech engineers collaborating directly with clients',
        points: [
            'Communicate straight with the engineers architecting your software, without layers of account managers.',
            'Written technical specifications and clear milestone reviews keep scope aligned across sprints.',
            'Flexible engagement cadence matched to your internal team schedule and timezone.',
        ],
    },
    {
        title: 'Clean Architecture & Zero Vendor Lock-In',
        image: '/images/services/web-architecture.webp',
        alt: 'Clean modular software architecture blueprint',
        points: [
            'Built on proven open-source foundations including React, Next.js, Node.js, Python, PostgreSQL, and Docker.',
            'Modular code boundaries and documented APIs let your team extend features confidently.',
            '100% source code, repository, and cloud configuration ownership handed over upon completion.',
        ],
    },
    {
        title: 'Security, Accessibility & Production Hygiene',
        image: '/images/services/devops.webp',
        alt: 'Hardened cloud servers and security monitoring setup',
        points: [
            'Input validation, secret hygiene, rate limiting, and hardened HTTP headers built in from day one.',
            'Responsive layouts and WCAG-conscious contrast verified across mobile, tablet, and desktop.',
            'Repeatable CI/CD builds and staging previews keep releases calm and predictable.',
        ],
    },
];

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
    if (Array.isArray(service.valueCards) && service.valueCards.length === 3) {
        return service.valueCards;
    }
    const fallbacks = [
        heroImage.src,
        '/images/blog/custom-web-application-development.webp',
        '/images/services/devops.webp',
    ];
    if (Array.isArray(service.subServices) && service.subServices.length > 0) {
        const cards = service.subServices.slice(0, 3).map((sub, idx) => ({
            title: sub.name,
            desc: sub.desc,
            image: fallbacks[idx % fallbacks.length],
            href: `/services/${service.slug}/${sub.id}`,
        }));
        while (cards.length < 3) {
            cards.push({
                title: service.capabilities?.[cards.length] || 'Architecture & QA',
                desc: 'Structured code reviews, validation checks, and reliable cloud readiness.',
                image: fallbacks[cards.length % fallbacks.length],
                href: `/contact?service=${encodeURIComponent(service.title)}`,
            });
        }
        return cards;
    }
    return [
        {
            title: 'Architecture & Scoping',
            desc: 'Clear system design, API contracts, and data models aligned before building.',
            image: fallbacks[0],
            href: `/contact?service=${encodeURIComponent(service.title)}`,
        },
        {
            title: 'Iterative Delivery',
            desc: 'Working milestones delivered in staging with direct engineering communication.',
            image: fallbacks[1],
            href: '/process',
        },
        {
            title: 'Quality & Readiness',
            desc: 'Automated builds, responsive QA, security checks, and clean documentation.',
            image: fallbacks[2],
            href: '/standards',
        },
    ];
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
    const heroImage = service.heroImage
        ? { src: service.heroImage, alt: service.heroImageAlt || service.title }
        : DEFAULT_HERO_IMAGES[slug] || {
              src: '/images/services/web-architecture.webp',
              alt: `${service.title} architecture visual`,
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
    const handlePartnerPrev = () => setPartnerIdx((prev) => (prev - 1 + PARTNER_PILLARS.length) % PARTNER_PILLARS.length);
    const handlePartnerNext = () => setPartnerIdx((prev) => (prev + 1) % PARTNER_PILLARS.length);

    return (
        <>
            <SEO
                title={service.seoTitle || `${service.title} | Codiora Tech`}
                description={service.metaDescription || service.description}
                canonicalPath={`/services/${slug}`}
                breadcrumbs={breadcrumbs}
                extraSchema={serviceSchema}
            />

            {/* 1. Clean Editorial Service Hero */}
            <section className="pt-28 sm:pt-36 pb-10 sm:pb-14 px-5 sm:px-6 lg:px-8 bg-white">
                <div className="max-w-7xl mx-auto">
                    <div className="mb-6">
                        <Breadcrumbs items={breadcrumbs} />
                    </div>

                    <div className="max-w-3xl">
                        {service.number && (
                            <span className="inline-block font-heading text-xs font-semibold uppercase tracking-[0.14em] text-sage mb-3">
                                Service {service.number}
                            </span>
                        )}
                        <h1 className="font-heading text-[2.35rem] sm:text-[3.3rem] lg:text-[3.85rem] font-semibold tracking-[-0.03em] leading-[1.06] text-[#0D1410]">
                            {service.title}
                        </h1>
                        <p className="mt-5 text-[15.5px] sm:text-[17px] text-[#455048] leading-[1.7] max-w-[60ch]">
                            {service.description}
                        </p>
                    </div>
                </div>
            </section>

            {/* 2. 2-Column Visual + Capability Breakdown Split */}
            <section className="py-10 sm:py-16 px-5 sm:px-6 lg:px-8 bg-white">
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                    <div className="lg:col-span-6">
                        <div className="relative aspect-[4/3.4] w-full rounded-[28px] overflow-hidden border border-line bg-surface-muted shadow-card">
                            <Image
                                src={heroImage.src}
                                alt={heroImage.alt}
                                fill
                                priority
                                sizes="(max-width: 1024px) 100vw, 50vw"
                                className="object-cover object-center"
                            />
                        </div>
                    </div>

                    <div className="lg:col-span-6 space-y-6">
                        <h2 className="font-heading text-[1.9rem] sm:text-[2.4rem] font-semibold tracking-[-0.025em] leading-[1.15] text-[#0D1410]">
                            {service.overviewHeading || `Modern ${service.shortTitle || service.title} for Growing Teams`}
                        </h2>

                        <div className="space-y-4 text-[15px] text-[#3E4942] leading-[1.72]">
                            {overviewPoints.map((pt) => (
                                <p key={pt.lead}>
                                    <strong className="font-semibold text-[#0D1410]">{pt.lead}</strong>{' '}
                                    {pt.body}
                                </p>
                            ))}
                        </div>

                        <div className="pt-2">
                            <Button href={contactHref} variant="primary" size="md" arrow>
                                Book a Discovery Call
                            </Button>
                        </div>
                    </div>
                </div>
            </section>

            {/* 3. Sliding Deliverables Row ("Our team delivers:") */}
            <section className="py-16 sm:py-20 px-5 sm:px-6 lg:px-8 bg-white overflow-x-clip">
                <div className="max-w-7xl mx-auto">
                    <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
                        <h2 className="font-heading text-[1.85rem] sm:text-[2.35rem] font-semibold tracking-[-0.025em] text-[#0D1410]">
                            Our {service.shortTitle || service.title} team delivers:
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                        {Array.from({ length: 4 }).map((_, slotIdx) => {
                            const item = deliverables[(deliverIdx + slotIdx) % deliverables.length];
                            return (
                                <motion.div
                                    key={`${item.title}-${slotIdx}`}
                                    initial={prefersReducedMotion ? false : { opacity: 0.72, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                                    className="rounded-[22px] bg-[#F2F6EF] border border-[#DDE7D7] p-6 sm:p-7 flex flex-col justify-between min-h-[215px]"
                                >
                                    <div className="w-10 h-10 rounded-full bg-white border border-[#D4E2CC] text-forest flex items-center justify-center mb-6">
                                        <CheckCircle2 className="w-5 h-5 stroke-[1.9]" aria-hidden="true" />
                                    </div>
                                    <div>
                                        <h3 className="font-heading text-[1.125rem] font-semibold tracking-[-0.015em] text-[#0D1410] mb-2">
                                            {item.title}
                                        </h3>
                                        <p className="text-[14px] text-[#455048] leading-[1.6]">
                                            {item.desc}
                                        </p>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>

                    {/* Controls: Prev / Dots / Next */}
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

            {/* 4. Technologies We Work With */}
            {service.technologies?.length > 0 && (
                <section className="py-14 sm:py-16 px-5 sm:px-6 lg:px-8 bg-white border-t border-line/70">
                    <div className="max-w-7xl mx-auto">
                        <span className="block font-heading text-xs font-semibold uppercase tracking-[0.14em] text-sage mb-2.5">
                            Technologies we work with
                        </span>
                        <h2 className="font-heading text-[1.75rem] sm:text-[2.25rem] font-semibold tracking-[-0.025em] leading-[1.18] text-[#0D1410] max-w-2xl mb-8">
                            Built on proven tools your engineering team can adopt cleanly.
                        </h2>

                        <div className="flex flex-wrap gap-3">
                            {service.technologies.map((tech) => (
                                <TechBadge
                                    key={tech}
                                    variant="light"
                                    className="px-5 py-2.5 text-sm font-medium border border-[#DDE7D7] bg-[#F7FAF5]"
                                >
                                    {tech}
                                </TechBadge>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* 5. Soft-Sage Framed 3-Column Solutions Panel */}
            <section className="py-12 sm:py-16 px-5 sm:px-6 lg:px-8 bg-white">
                <div className="max-w-7xl mx-auto">
                    <div className="rounded-[30px] bg-gradient-to-br from-[#F2F7EE] via-[#F7FAF5] to-[#ECF3E7] border border-[#DCE7D4] p-7 sm:p-11 lg:p-12">
                        <span className="block font-heading text-xs font-semibold uppercase tracking-[0.14em] text-sage mb-2">
                            {service.shortTitle || service.title} Solutions
                        </span>
                        <h2 className="font-heading text-[1.85rem] sm:text-[2.4rem] font-semibold tracking-[-0.025em] leading-[1.15] text-[#0D1410] max-w-xl mb-10">
                            How Our {service.shortTitle || service.title} Team Delivers Value
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {valueCards.map((card) => (
                                <Link
                                    key={card.title}
                                    href={card.href}
                                    className="group bg-white rounded-[22px] border border-[#DCE7D4] overflow-hidden flex flex-col justify-between hover:shadow-card transition-all duration-300"
                                >
                                    <div>
                                        <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-muted border-b border-line">
                                            <Image
                                                src={card.image}
                                                alt={card.title}
                                                fill
                                                sizes="(max-width: 768px) 100vw, 33vw"
                                                className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                                            />
                                        </div>
                                        <div className="p-6 pb-4">
                                            <h3 className="font-heading text-lg font-semibold tracking-[-0.015em] text-[#0D1410] mb-2 group-hover:text-sage transition-colors">
                                                {card.title}
                                            </h3>
                                            <p className="text-[14px] text-[#455048] leading-[1.65]">
                                                {card.desc}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="px-6 pb-6 pt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-forest group-hover:text-sage transition-colors">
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
                    className="py-16 sm:py-20 px-5 sm:px-6 lg:px-8 bg-white"
                >
                    <div className="max-w-7xl mx-auto">
                        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
                            <div>
                                <span className="block font-heading text-xs font-semibold uppercase tracking-[0.14em] text-sage mb-2">
                                    Related Showcases
                                </span>
                                <h2 className="font-heading text-[1.85rem] sm:text-[2.3rem] font-semibold tracking-[-0.025em] text-[#0D1410]">
                                    Selected engineering case studies
                                </h2>
                            </div>
                        </div>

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
                                            <h3 className="font-heading text-lg font-semibold tracking-[-0.015em] text-[#0D1410] group-hover:text-sage transition-colors">
                                                {project.title}
                                            </h3>
                                            <p className="mt-2 text-[13.5px] text-[#455048] leading-relaxed line-clamp-2">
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
                                className="inline-flex items-center justify-center px-8 py-3 rounded-full bg-[#D5E8C7] hover:bg-lime-brand text-forest text-sm font-semibold transition-colors"
                            >
                                Explore Case Studies
                            </Link>
                        </div>
                    </div>
                </section>
            )}

            {/* 7. Horizontal Partner Card Carousel ("Choose Codiora Tech as your Partner") */}
            <section className="py-16 sm:py-20 px-5 sm:px-6 lg:px-8 bg-[#FAFBF8] border-t border-line overflow-x-clip">
                <div className="max-w-7xl mx-auto">
                    <h2 className="font-heading text-[1.9rem] sm:text-[2.4rem] font-semibold tracking-[-0.025em] leading-[1.15] text-[#0D1410] max-w-xl mb-10">
                        Choose Codiora Tech as your {service.shortTitle || service.title} Partner
                    </h2>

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
                            {PARTNER_PILLARS.map((pillar) => (
                                <div key={pillar.title} className="w-full shrink-0 pr-1">
                                    <div className="rounded-[26px] bg-gradient-to-br from-[#EEF4E9] via-[#F5F9F2] to-[#E5EFE0] border border-[#D4E3CC] p-6 sm:p-9 grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
                                        <div className="lg:col-span-4">
                                            <div className="relative aspect-[4/3] w-full rounded-[18px] overflow-hidden border border-white shadow-sm">
                                                <Image
                                                    src={pillar.image}
                                                    alt={pillar.alt}
                                                    fill
                                                    sizes="(max-width: 1024px) 100vw, 35vw"
                                                    className="object-cover object-top"
                                                />
                                            </div>
                                        </div>
                                        <div className="lg:col-span-8 space-y-5">
                                            <h3 className="font-heading text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-[#0D1410]">
                                                {pillar.title}
                                            </h3>
                                            <ul className="space-y-3">
                                                {pillar.points.map((point) => (
                                                    <li
                                                        key={point}
                                                        className="flex items-start gap-3 text-[14.5px] sm:text-[15px] text-[#2F3A33] leading-[1.65]"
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

                    <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
                        <Button href={contactHref} variant="primary" size="md" arrow>
                            Book a Call
                        </Button>

                        <div className="flex items-center gap-4">
                            <div className="flex items-center gap-2" role="tablist" aria-label="Partner slides">
                                {PARTNER_PILLARS.map((pillar, idx) => (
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

            {/* 8. Explore Other Core Practices */}
            <section className="py-16 sm:py-20 px-5 sm:px-6 lg:px-8 bg-white border-t border-line">
                <div className="max-w-7xl mx-auto">
                    <h2 className="font-heading text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-[#0D1410] mb-6">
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
                                <h3 className="font-heading text-lg font-semibold tracking-[-0.015em] text-[#0D1410] mt-1.5 group-hover:text-sage transition-colors">
                                    {other.title}
                                </h3>
                                <p className="text-sm text-[#455048] mt-1.5 leading-relaxed">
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
