import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
    ArrowLeft,
    ArrowRight,
    BookOpen,
    Calendar,
    Check,
    CheckCircle2,
    ChevronDown,
    Clock,
    Layers,
    Share2,
    ShieldCheck,
    Users,
} from 'lucide-react';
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
    const [openFaqIdx, setOpenFaqIdx] = useState(0);

    if (!post) return null;

    const coverImage = post.image || '/images/blog/ai-business-process-automation.webp';
    const coverAlt = post.imageAlt || post.title;
    const coverWidth = post.imageWidth || 1200;
    const coverHeight = post.imageHeight || 750;
    const articleKeywords = Array.isArray(post.keywords) && post.keywords.length > 0
        ? post.keywords
        : [post.primaryKeyword, post.category, 'Codiora Tech'].filter(Boolean);
    const hasKeyTakeaways = Array.isArray(post.keyTakeaways) && post.keyTakeaways.length > 0;
    const hasFaqs = Array.isArray(post.faqs) && post.faqs.length > 0;
    const hasRelatedPortfolio =
        Array.isArray(post.relatedPortfolio) && post.relatedPortfolio.length > 0;

    const breadcrumbs = [
        { label: 'Codiora Insights', href: '/blog' },
        { label: post.title, href: `/blog/${slug}` },
    ];

    const articleSchema = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: post.title,
        image: {
            '@type': 'ImageObject',
            url: `${SITE_CONFIG.domain}${coverImage}`,
            width: coverWidth,
            height: coverHeight,
            caption: coverAlt,
        },
        datePublished: post.datePublished,
        dateModified: post.datePublished,
        articleSection: post.category,
        keywords: articleKeywords.join(', '),
        inLanguage: 'en',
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
        mainEntityOfPage: `${SITE_CONFIG.domain}/blog/${slug}`,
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
                title={`${post.title} | Codiora Insights`}
                description={post.metaDesc || post.excerpt}
                canonicalPath={`/blog/${slug}`}
                ogType="article"
                ogImage={coverImage}
                ogImageWidth={coverWidth}
                ogImageHeight={coverHeight}
                ogImageAlt={coverAlt}
                keywords={articleKeywords}
                articleMeta={{
                    publishedTime: post.datePublished,
                    modifiedTime: post.datePublished,
                    section: post.category,
                    author: post.author || SITE_CONFIG.name,
                }}
                breadcrumbs={breadcrumbs}
                articleSchema={articleSchema}
                schemaData={hasFaqs ? { faqItems: post.faqs } : undefined}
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

                            <div className="mt-6 pt-5 border-t border-[#D3E0C9] flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-forest">
                                <span className="font-semibold uppercase tracking-[0.12em] text-sage">
                                    By {post.author || SITE_CONFIG.name}
                                </span>
                                {post.targetAudience && (
                                    <span className="inline-flex items-center gap-1.5 text-ink-muted">
                                        <Users className="w-3.5 h-3.5 text-sage" aria-hidden="true" />
                                        <span>For {post.targetAudience}</span>
                                    </span>
                                )}
                            </div>
                        </ScrollReveal>
                    </div>
                </div>
            </section>

            {/* Cover Visual + Detailed Article Reading Body */}
            <article className="bg-white pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8">
                <div className="max-w-5xl mx-auto">
                    {/* Verified SEO Cover Image (16:10) */}
                    <figure className="mb-12 sm:mb-16">
                        <div className="relative aspect-[16/10] w-full rounded-[24px] sm:rounded-[28px] overflow-hidden border border-line bg-white shadow-soft">
                            <Image
                                src={coverImage}
                                alt={coverAlt}
                                fill
                                priority
                                sizes="(max-width: 1024px) 100vw, 1024px"
                                className="object-cover"
                            />
                        </div>
                        <figcaption className="sr-only">{coverAlt}</figcaption>
                    </figure>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
                        {/* Main Prose Content */}
                        <div className="lg:col-span-8 space-y-11">
                            {/* Executive Key Takeaways */}
                            {hasKeyTakeaways && (
                                <section
                                    id="key-takeaways"
                                    className="scroll-mt-28 rounded-[24px] bg-[#F5F9F2] border border-[#D8E5CE] p-6 sm:p-8"
                                >
                                    <div className="flex items-center gap-2.5 mb-4">
                                        <span className="w-8 h-8 rounded-full bg-forest text-lime-brand flex items-center justify-center shrink-0">
                                            <BookOpen className="w-4 h-4" aria-hidden="true" />
                                        </span>
                                        <h2 className="font-heading text-lg sm:text-xl font-medium tracking-[-0.02em] text-[#0D1410]">
                                            Key Takeaways
                                        </h2>
                                    </div>
                                    <ul className="space-y-3">
                                        {post.keyTakeaways.map((item) => (
                                            <li
                                                key={item}
                                                className="flex items-start gap-2.5 text-sm text-forest leading-relaxed"
                                            >
                                                <CheckCircle2
                                                    className="w-4 h-4 text-sage shrink-0 mt-0.5"
                                                    aria-hidden="true"
                                                />
                                                <span>{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </section>
                            )}

                            {/* Detailed Numbered Sections */}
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

                                    <p className="text-sm sm:text-base text-ink-secondary leading-[1.82]">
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

                                    {section.table && (
                                        <div className="mt-5 overflow-x-auto rounded-2xl border border-line bg-white shadow-sm">
                                            <table className="w-full text-left border-collapse min-w-[520px]">
                                                <thead>
                                                    <tr className="bg-[#F4F7F2] border-b border-line">
                                                        {section.table.headers.map((header) => (
                                                            <th
                                                                key={header}
                                                                scope="col"
                                                                className="px-4 py-3.5 font-heading text-xs font-semibold uppercase tracking-wider text-forest"
                                                            >
                                                                {header}
                                                            </th>
                                                        ))}
                                                    </tr>
                                                </thead>
                                                <tbody className="divide-y divide-line text-xs sm:text-sm">
                                                    {section.table.rows.map((row, rowIdx) => (
                                                        <tr
                                                            key={`row-${rowIdx}`}
                                                            className="hover:bg-[#FAFBF8] transition-colors"
                                                        >
                                                            {row.map((cell, cellIdx) => (
                                                                <td
                                                                    key={`cell-${rowIdx}-${cellIdx}`}
                                                                    className={`px-4 py-3.5 align-top leading-relaxed ${
                                                                        cellIdx === 0
                                                                            ? 'font-medium text-[#0D1410]'
                                                                            : 'text-ink-muted'
                                                                    }`}
                                                                >
                                                                    {cell}
                                                                </td>
                                                            ))}
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </div>
                                    )}
                                </section>
                            ))}

                            {/* Article FAQ Section */}
                            {hasFaqs && (
                                <section
                                    id="article-faq"
                                    className="scroll-mt-28 pt-4 space-y-5"
                                >
                                    <div>
                                        <span className="text-xs font-semibold uppercase tracking-[0.14em] text-sage">
                                            Common Questions
                                        </span>
                                        <h2 className="font-heading text-2xl font-medium tracking-[-0.02em] text-[#0D1410] mt-1">
                                            Frequently Asked Questions
                                        </h2>
                                    </div>

                                    <div className="divide-y divide-line border border-line rounded-[24px] bg-[#FAFBF8] px-5 sm:px-7">
                                        {post.faqs.map((faq, idx) => {
                                            const isOpen = openFaqIdx === idx;
                                            return (
                                                <div key={faq.q}>
                                                    <button
                                                        type="button"
                                                        aria-expanded={isOpen}
                                                        onClick={() =>
                                                            setOpenFaqIdx(isOpen ? -1 : idx)
                                                        }
                                                        className="w-full py-4 sm:py-5 flex items-center justify-between gap-4 text-left group"
                                                    >
                                                        <span className="font-heading text-sm sm:text-base font-medium text-[#0D1410] group-hover:text-sage transition-colors">
                                                            {faq.q}
                                                        </span>
                                                        <ChevronDown
                                                            className={`w-4 h-4 text-forest shrink-0 transition-transform duration-200 ${
                                                                isOpen ? 'rotate-180' : ''
                                                            }`}
                                                            aria-hidden="true"
                                                        />
                                                    </button>
                                                    {isOpen && (
                                                        <p className="pb-5 text-sm text-ink-muted leading-relaxed pr-6">
                                                            {faq.a}
                                                        </p>
                                                    )}
                                                </div>
                                            );
                                        })}
                                    </div>
                                </section>
                            )}

                            {/* Related Portfolio Showcases */}
                            {hasRelatedPortfolio && (
                                <div className="rounded-[24px] bg-[#F9FAF8] border border-line p-6 sm:p-7 space-y-4">
                                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-sage">
                                        <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                                        <span>Related Codiora Tech Showcases</span>
                                    </div>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        {post.relatedPortfolio.map((proj) => (
                                            <Link
                                                key={proj.slug}
                                                href={`/case-studies/${proj.slug}`}
                                                className="group bg-white border border-line rounded-2xl p-4 hover:border-forest/30 hover:shadow-soft transition-all flex items-center justify-between gap-3"
                                            >
                                                <div className="min-w-0">
                                                    <p className="font-heading text-sm font-semibold text-[#0D1410] group-hover:text-sage transition-colors truncate">
                                                        {proj.title}
                                                    </p>
                                                    <p className="text-xs text-ink-muted mt-0.5 line-clamp-1">
                                                        {proj.note}
                                                    </p>
                                                </div>
                                                <ArrowRight
                                                    className="w-4 h-4 text-ink-muted group-hover:text-forest group-hover:translate-x-0.5 transition-all shrink-0"
                                                    aria-hidden="true"
                                                />
                                            </Link>
                                        ))}
                                    </div>
                                </div>
                            )}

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
                                            Planning a similar platform or workflow for your company? Explore how our engineers design and ship this practice.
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
                                    <span>Back to Codiora Insights</span>
                                </Link>
                                <Button href="/contact" variant="lime" size="sm" arrow>
                                    Discuss This Topic
                                </Button>
                            </div>
                        </div>

                        {/* Sticky Sidebar: Table of Contents + Direct Consultation */}
                        <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
                            <div className="bg-[#F9FAF8] border border-line rounded-[24px] p-6">
                                <h2 className="font-heading text-xs font-bold uppercase tracking-[0.14em] text-sage mb-4">
                                    Table of Contents
                                </h2>
                                <nav aria-label="Article table of contents">
                                    <ol className="space-y-2.5">
                                        {hasKeyTakeaways && (
                                            <li>
                                                <a
                                                    href="#key-takeaways"
                                                    className="flex items-start gap-2.5 text-xs sm:text-sm text-ink-muted hover:text-forest transition-colors leading-snug"
                                                >
                                                    <span className="font-heading font-bold text-sage shrink-0">
                                                        00
                                                    </span>
                                                    <span>Key Takeaways</span>
                                                </a>
                                            </li>
                                        )}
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
                                        {hasFaqs && (
                                            <li>
                                                <a
                                                    href="#article-faq"
                                                    className="flex items-start gap-2.5 text-xs sm:text-sm text-ink-muted hover:text-forest transition-colors leading-snug"
                                                >
                                                    <span className="font-heading font-bold text-sage shrink-0">
                                                        QA
                                                    </span>
                                                    <span>Frequently Asked Questions</span>
                                                </a>
                                            </li>
                                        )}
                                    </ol>
                                </nav>
                            </div>

                            <div className="bg-white border border-line rounded-[24px] p-6 shadow-soft space-y-4">
                                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-sage">
                                    <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                                    <span>Mutual NDA Available</span>
                                </span>
                                <h3 className="font-heading text-lg font-medium text-[#0D1410] leading-snug">
                                    Planning a similar build for your business?
                                </h3>
                                <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                                    Share your technical goals and constraints with our engineering leadership in Dhaka for a clear, honest scoping conversation.
                                </p>
                                <Button href="/contact" variant="primary" size="sm" arrow className="w-full">
                                    Book Technical Consultation
                                </Button>
                                <Link
                                    href="/nda"
                                    className="block text-center text-xs font-semibold text-ink-muted hover:text-forest underline underline-offset-2 transition-colors"
                                >
                                    Review our A-to-Z Mutual NDA policy
                                </Link>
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

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {related.slice(0, 3).map((item) => (
                                <Link
                                    key={item.slug}
                                    href={`/blog/${item.slug}`}
                                    className="group flex flex-col justify-between bg-white border border-line rounded-[24px] p-5 hover:border-forest/25 hover:shadow-card transition-all duration-300"
                                >
                                    <div className="mb-4 space-y-2">
                                        <div className="flex items-center gap-2 text-[11px] text-ink-muted">
                                            <span className="font-semibold text-sage truncate">
                                                {item.category}
                                            </span>
                                            <span aria-hidden="true">·</span>
                                            <span className="shrink-0">{item.readTime}</span>
                                        </div>
                                        <h3 className="font-heading text-base font-medium text-[#0D1410] group-hover:text-sage transition-colors leading-snug">
                                            {item.title}
                                        </h3>
                                        <p className="text-xs text-ink-muted leading-relaxed line-clamp-2">
                                            {item.excerpt}
                                        </p>
                                    </div>
                                    <div className="relative aspect-[16/10] w-full rounded-[14px] overflow-hidden border border-line bg-surface-muted">
                                        <Image
                                            src={item.image || '/images/blog/ai-business-process-automation.webp'}
                                            alt={item.imageAlt || item.title}
                                            fill
                                            sizes="(max-width: 768px) 100vw, 320px"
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
