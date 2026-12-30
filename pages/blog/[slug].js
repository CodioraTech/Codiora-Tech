import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, ArrowRight, Calendar, Check, CheckCircle2, Clock, Share2 } from 'lucide-react';
import SEO from '@/components/SEO';
import Breadcrumbs from '@/components/Breadcrumbs';
import TechBadge from '@/components/ui/TechBadge';
import Button from '@/components/ui/Button';
import CtaSection from '@/components/ui/CtaSection';
import { ScrollReveal } from '@/components/ui/MotionPrimitives';
import { SITE_CONFIG } from '@/lib/siteConfig';
import { insightsBySlug, insightsList, getRelatedInsights } from '@/lib/insights';

export async function getStaticPaths() {
    const paths = insightsList.map((article) => ({
        params: { slug: article.slug },
    }));
    return { paths, fallback: false };
}

export async function getStaticProps({ params }) {
    const post = insightsBySlug[params.slug] || null;
    if (!post) {
        return { notFound: true };
    }
    const related = getRelatedInsights(post.relatedSlugs);
    return {
        props: {
            post,
            related,
            slug: params.slug,
        },
    };
}

export default function InsightArticle({ post, related = [], slug }) {
    const [copied, setCopied] = useState(false);

    if (!post) return null;

    const coverImage = post.image || '/images/editorial/blog-rag-ai.jpg';

    const breadcrumbs = [
        { label: 'Insights', href: '/blog' },
        { label: post.title, href: `/blog/${slug}` },
    ];

    const articleSchema = {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        headline: post.title,
        image: `${SITE_CONFIG.domain}${coverImage}`,
        datePublished: post.datePublished,
        author: {
            '@type': 'Organization',
            name: post.author || SITE_CONFIG.name,
            url: SITE_CONFIG.domain,
        },
        publisher: {
            '@type': 'Organization',
            name: SITE_CONFIG.name,
            logo: {
                '@type': 'ImageObject',
                url: SITE_CONFIG.logoUrl,
            },
        },
        description: post.metaDesc || post.excerpt,
    };

    const handleShare = () => {
        if (typeof window === 'undefined' || !navigator.clipboard) return;
        navigator.clipboard.writeText(window.location.href);
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
    };

    return (
        <>
            <SEO
                title={`${post.title} | Insights | Codiora Tech`}
                description={post.metaDesc || post.excerpt}
                canonicalPath={`/blog/${slug}`}
                ogType="article"
                ogImage={coverImage}
                breadcrumbs={breadcrumbs}
                articleSchema={articleSchema}
            />

            {/* Editorial Article Header */}
            <section className="bg-white pt-24 sm:pt-28 pb-8 px-4 sm:px-6 lg:px-8">
                <div className="max-w-5xl mx-auto">
                    <div className="rounded-[26px] sm:rounded-[32px] bg-gradient-to-br from-[#EEF4E9] via-[#F6F9F3] to-[#E2EDD9] border border-[#D8E5CE] px-6 py-10 sm:px-11 sm:py-14">
                        <div className="mb-6">
                            <Breadcrumbs items={breadcrumbs} flush />
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
                            <div className="flex flex-wrap items-center gap-3 text-xs text-ink-muted">
                                <TechBadge variant="lime">{post.category}</TechBadge>
                                <span className="inline-flex items-center gap-1.5 font-medium text-forest">
                                    <Calendar className="w-3.5 h-3.5 text-sage" aria-hidden="true" />
                                    <time dateTime={post.datePublished}>{post.dateLabel}</time>
                                </span>
                                <span aria-hidden="true">·</span>
                                <span className="inline-flex items-center gap-1.5 font-medium text-forest">
                                    <Clock className="w-3.5 h-3.5 text-sage" aria-hidden="true" />
                                    {post.readTime}
                                </span>
                            </div>

                            <button
                                type="button"
                                onClick={handleShare}
                                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-line hover:border-forest/30 text-xs font-semibold text-forest transition-colors shadow-sm"
                            >
                                {copied ? (
                                    <>
                                        <Check className="w-3.5 h-3.5 text-sage" aria-hidden="true" />
                                        <span>Link Copied</span>
                                    </>
                                ) : (
                                    <>
                                        <Share2 className="w-3.5 h-3.5 text-sage" aria-hidden="true" />
                                        <span>Share Article</span>
                                    </>
                                )}
                            </button>
                        </div>

                        <ScrollReveal y={16} duration={0.5}>
                            <h1 className="font-heading text-3xl sm:text-4xl lg:text-[3rem] font-medium tracking-[-0.03em] leading-[1.12] text-[#0D1410]">
                                {post.title}
                            </h1>

                            <p className="mt-5 text-sm sm:text-base lg:text-lg text-ink-muted leading-relaxed max-w-3xl">
                                {post.excerpt}
                            </p>

                            <p className="mt-5 text-xs font-semibold uppercase tracking-[0.12em] text-sage">
                                By {post.author || SITE_CONFIG.name}
                            </p>
                        </ScrollReveal>
                    </div>
                </div>
            </section>

            {/* Cover Visual + Article Reading Body */}
            <article className="bg-white pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8">
                <div className="max-w-5xl mx-auto">
                    {/* Verified Local Editorial Cover Image */}
                    <div className="relative aspect-[16/9] w-full rounded-[24px] sm:rounded-[28px] overflow-hidden border border-line bg-surface-muted shadow-soft mb-12 sm:mb-16">
                        <Image
                            src={coverImage}
                            alt={post.title}
                            fill
                            priority
                            sizes="(max-width: 1024px) 100vw, 1024px"
                            className="object-cover"
                        />
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
                        {/* Main Prose Content */}
                        <div className="lg:col-span-8 space-y-10">
                            {post.sections.map((section, idx) => (
                                <section
                                    key={section.heading}
                                    id={`section-${idx}`}
                                    className="scroll-mt-28 space-y-4"
                                >
                                    <div className="flex items-center gap-3">
                                        <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-[#E3EEDB] text-forest font-heading text-xs font-bold shrink-0">
                                            0{idx + 1}
                                        </span>
                                        <h2 className="font-heading text-xl sm:text-2xl font-medium tracking-[-0.02em] text-[#0D1410]">
                                            {section.heading}
                                        </h2>
                                    </div>

                                    <p className="text-sm sm:text-base text-ink-secondary leading-[1.8]">
                                        {section.body}
                                    </p>

                                    {section.bullets && section.bullets.length > 0 && (
                                        <ul className="mt-4 bg-[#F9FAF8] border border-line rounded-2xl p-5 sm:p-6 space-y-3">
                                            {section.bullets.map((bullet) => (
                                                <li
                                                    key={bullet}
                                                    className="flex items-start gap-2.5 text-sm text-forest leading-relaxed"
                                                >
                                                    <CheckCircle2
                                                        className="w-4 h-4 text-sage shrink-0 mt-0.5"
                                                        aria-hidden="true"
                                                    />
                                                    <span>{bullet}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                </section>
                            ))}

                            {/* Related Service Highlight */}
                            {post.relatedService && (
                                <div className="p-6 sm:p-8 rounded-[24px] bg-[#F5F9F2] border border-[#D8E5CE] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
                                    <div>
                                        <span className="text-xs font-semibold uppercase tracking-[0.14em] text-sage">
                                            Related Practice
                                        </span>
                                        <h3 className="font-heading text-xl font-medium text-[#0D1410] mt-1">
                                            {post.relatedService.name}
                                        </h3>
                                        <p className="text-sm text-ink-muted mt-1.5 max-w-md leading-relaxed">
                                            Planning a similar architecture for your product or team? Explore how our engineers approach this practice.
                                        </p>
                                    </div>
                                    <Button
                                        href={post.relatedService.url}
                                        variant="primary"
                                        size="sm"
                                        arrow
                                        className="shrink-0"
                                    >
                                        {post.relatedService.anchorText}
                                    </Button>
                                </div>
                            )}

                            {/* Bottom Back Link */}
                            <div className="pt-8 border-t border-line flex flex-wrap items-center justify-between gap-4">
                                <Link
                                    href="/blog"
                                    className="inline-flex items-center gap-2 text-sm font-semibold text-forest hover:text-sage transition-colors"
                                >
                                    <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                                    <span>Back to all insights</span>
                                </Link>
                                <Button href="/contact" variant="lime" size="sm" arrow>
                                    Discuss This Topic
                                </Button>
                            </div>
                        </div>

                        {/* Sticky Sidebar: In This Article + Direct Inquiry */}
                        <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
                            <div className="bg-[#F9FAF8] border border-line rounded-[24px] p-6">
                                <h2 className="font-heading text-xs font-bold uppercase tracking-[0.14em] text-sage mb-4">
                                    In This Article
                                </h2>
                                <nav aria-label="Article sections">
                                    <ol className="space-y-2.5">
                                        {post.sections.map((section, idx) => (
                                            <li key={`toc-${section.heading}`}>
                                                <a
                                                    href={`#section-${idx}`}
                                                    className="flex items-start gap-2.5 text-xs sm:text-sm text-ink-muted hover:text-forest transition-colors leading-snug"
                                                >
                                                    <span className="font-heading font-bold text-sage shrink-0">
                                                        0{idx + 1}
                                                    </span>
                                                    <span>{section.heading}</span>
                                                </a>
                                            </li>
                                        ))}
                                    </ol>
                                </nav>
                            </div>

                            <div className="bg-white border border-line rounded-[24px] p-6 shadow-soft space-y-4">
                                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-sage">
                                    Engineering Consultation
                                </span>
                                <h3 className="font-heading text-lg font-medium text-[#0D1410] leading-snug">
                                    Building something similar?
                                </h3>
                                <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                                    Share your technical goals and constraints with our engineers in Dhaka for a practical architecture review.
                                </p>
                                <Button href="/contact" variant="primary" size="sm" arrow className="w-full">
                                    Start a Conversation
                                </Button>
                            </div>
                        </aside>
                    </div>
                </div>
            </article>

            {/* Related Articles Grid */}
            {related.length > 0 && (
                <section className="py-16 sm:py-20 px-5 sm:px-6 lg:px-8 bg-[#FAFBF8] border-t border-line">
                    <div className="max-w-5xl mx-auto">
                        <div className="flex items-center justify-between gap-4 mb-8">
                            <h2 className="font-heading text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-[#0D1410]">
                                Continue reading
                            </h2>
                            <Link
                                href="/blog"
                                className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest hover:text-sage transition-colors"
                            >
                                <span>All articles</span>
                                <ArrowRight className="w-4 h-4" aria-hidden="true" />
                            </Link>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {related.map((item) => (
                                <Link
                                    key={item.slug}
                                    href={`/blog/${item.slug}`}
                                    className="group flex flex-col justify-between bg-white border border-line rounded-[24px] p-5 sm:p-6 hover:border-forest/25 hover:shadow-card transition-all duration-300"
                                >
                                    <div className="mb-5 space-y-2.5">
                                        <div className="flex items-center gap-2.5 text-xs text-ink-muted">
                                            <span className="font-semibold text-sage">{item.category}</span>
                                            <span aria-hidden="true">·</span>
                                            <span>{item.readTime}</span>
                                        </div>
                                        <h3 className="font-heading text-lg font-medium text-[#0D1410] group-hover:text-sage transition-colors leading-snug">
                                            {item.title}
                                        </h3>
                                        <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                                            {item.excerpt}
                                        </p>
                                    </div>
                                    <div className="relative aspect-[16/9] w-full rounded-[16px] overflow-hidden border border-line bg-surface-muted">
                                        <Image
                                            src={item.image || '/images/editorial/blog-rag-ai.jpg'}
                                            alt={item.title}
                                            fill
                                            sizes="(max-width: 768px) 100vw, 480px"
                                            className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                                        />
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            <CtaSection />
        </>
    );
}
