import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Calendar, Check, Clock, Share2 } from 'lucide-react';
import SEO from '@/components/SEO';
import Breadcrumbs from '@/components/Breadcrumbs';
import TechBadge from '@/components/ui/TechBadge';
import CtaSection from '@/components/ui/CtaSection';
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
    const related = post ? getRelatedInsights(post.relatedSlugs) : [];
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

    const breadcrumbs = [
        { label: 'Insights', href: '/blog' },
        { label: post.title, href: `/blog/${slug}` },
    ];

    const articleSchema = {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        headline: post.title,
        datePublished: post.datePublished,
        author: {
            '@type': 'Organization',
            name: post.author,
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
        description: post.metaDesc,
        mainEntityOfPage: `${SITE_CONFIG.domain}/blog/${slug}`,
    };

    const handleCopyLink = () => {
        if (typeof window !== 'undefined' && navigator.clipboard) {
            navigator.clipboard.writeText(`${SITE_CONFIG.domain}/blog/${slug}`);
            setCopied(true);
            setTimeout(() => setCopied(false), 2500);
        }
    };

    return (
        <>
            <SEO
                title={`${post.title} | Insights | Codiora Tech`}
                description={post.metaDesc}
                canonicalPath={`/blog/${slug}`}
                ogType="article"
                breadcrumbs={breadcrumbs}
                articleSchema={articleSchema}
            />

            <article className="bg-canvas min-h-screen pt-28 sm:pt-32 pb-16">
                <div className="max-w-4xl mx-auto px-5 sm:px-6 lg:px-8">
                    <div className="mb-8">
                        <Breadcrumbs items={breadcrumbs} flush />
                    </div>

                    {/* Article Header */}
                    <header className="pb-10 border-b border-line">
                        <div className="flex flex-wrap items-center gap-3 mb-5">
                            <TechBadge variant="lime">{post.category}</TechBadge>
                            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted">
                                <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                                {post.dateLabel}
                            </span>
                            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted">
                                <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                                {post.readTime}
                            </span>
                        </div>

                        <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.025em] leading-[1.12] text-forest">
                            {post.title}
                        </h1>

                        <p className="mt-5 text-base sm:text-lg text-ink-muted leading-relaxed">
                            {post.excerpt}
                        </p>

                        <div className="mt-7 flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-line">
                            <div className="text-sm">
                                <span className="font-semibold text-forest">{post.author}</span>
                                <span className="text-ink-muted"> · {SITE_CONFIG.location.short}</span>
                            </div>

                            <button
                                type="button"
                                onClick={handleCopyLink}
                                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-line hover:border-forest/30 text-xs font-semibold text-forest transition-colors"
                            >
                                {copied ? (
                                    <>
                                        <Check className="w-3.5 h-3.5 text-sage" aria-hidden="true" />
                                        <span>Link Copied</span>
                                    </>
                                ) : (
                                    <>
                                        <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
                                        <span>Share Article</span>
                                    </>
                                )}
                            </button>
                        </div>
                    </header>

                    {/* Article Body */}
                    <div className="py-10 sm:py-12 space-y-10">
                        {post.sections.map((section) => (
                            <section key={section.heading} className="space-y-4">
                                <h2 className="font-heading text-2xl sm:text-[1.65rem] font-bold text-forest tracking-[-0.02em]">
                                    {section.heading}
                                </h2>
                                <p className="text-base sm:text-[17px] text-ink-secondary leading-[1.78]">
                                    {section.body}
                                </p>
                                {section.bullets && section.bullets.length > 0 && (
                                    <ul className="space-y-2.5 pt-2 pl-1">
                                        {section.bullets.map((bullet) => (
                                            <li
                                                key={bullet}
                                                className="flex items-start gap-3 text-sm sm:text-base text-ink-secondary leading-relaxed"
                                            >
                                                <span
                                                    className="w-2 h-2 rounded-full bg-lime-brand border border-forest/30 mt-2 shrink-0"
                                                    aria-hidden="true"
                                                />
                                                <span>{bullet}</span>
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </section>
                        ))}
                    </div>

                    {/* Related Capability Callout */}
                    {post.relatedService && (
                        <div className="p-7 sm:p-8 rounded-3xl bg-white border border-line shadow-soft flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
                            <div>
                                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-sage">
                                    Related Capability
                                </span>
                                <h3 className="font-heading text-xl font-bold text-forest mt-1">
                                    {post.relatedService.name}
                                </h3>
                                <p className="text-sm text-ink-muted mt-1">
                                    Looking to apply these patterns in a production codebase?
                                </p>
                            </div>
                            <Link
                                href={post.relatedService.url}
                                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-forest text-white text-xs font-semibold hover:bg-forest-muted transition-colors shrink-0"
                            >
                                <span>{post.relatedService.anchorText}</span>
                                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                            </Link>
                        </div>
                    )}

                    {/* Related Articles */}
                    {related.length > 0 && (
                        <div className="mt-14 pt-10 border-t border-line">
                            <h2 className="font-heading text-xl font-bold text-forest mb-6">
                                Related reading
                            </h2>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                {related.map((item) => (
                                    <Link
                                        key={item.slug}
                                        href={`/blog/${item.slug}`}
                                        className="group bg-white border border-line rounded-2xl p-6 hover:border-forest/25 hover:shadow-soft transition-all"
                                    >
                                        <span className="text-xs font-semibold text-sage">
                                            {item.category} · {item.readTime}
                                        </span>
                                        <h3 className="font-heading text-lg font-bold text-forest mt-2 mb-2 group-hover:text-sage transition-colors">
                                            {item.title}
                                        </h3>
                                        <p className="text-xs text-ink-muted leading-relaxed line-clamp-2">
                                            {item.excerpt}
                                        </p>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Footer Nav */}
                    <div className="mt-12 pt-8 border-t border-line flex flex-wrap items-center justify-between gap-4">
                        <Link
                            href="/blog"
                            className="inline-flex items-center gap-2 text-sm font-semibold text-forest hover:text-sage transition-colors"
                        >
                            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                            <span>Back to all insights</span>
                        </Link>
                        <Link
                            href="/contact"
                            className="inline-flex items-center gap-2 text-sm font-semibold text-sage hover:text-forest transition-colors"
                        >
                            <span>Discuss a project</span>
                            <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </Link>
                    </div>
                </div>
            </article>

            <CtaSection
                title="Need help designing your next architecture?"
                description="Reach out to our engineering team for custom software development, AI engineering, or cloud infrastructure."
                primaryLabel="Let's Talk"
                primaryHref="/contact"
                secondaryLabel="All Insights"
                secondaryHref="/blog"
            />
        </>
    );
}
