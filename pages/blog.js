import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Calendar, Clock } from 'lucide-react';
import SEO from '@/components/SEO';
import PageHeader from '@/components/ui/PageHeader';
import SectionHeader from '@/components/ui/SectionHeader';
import { EmptyState } from '@/components/ui/States';
import CtaSection from '@/components/ui/CtaSection';
import { INSIGHT_CATEGORIES, insightsList } from '@/lib/insights';

const ARTICLE_COVERS = {
    'advanced-rag': '/images/editorial/blog-rag-ai.jpg',
    'scaling-websockets': '/images/editorial/blog-cloud-systems.jpg',
    'redux-vs-zustand': '/images/editorial/blog-modern-react.jpg',
    'k8s-edge': '/images/editorial/blog-cloud-systems.jpg',
    'async-culture': '/images/editorial/why-team.jpg',
};

export default function Insights() {
    const [activeCategory, setActiveCategory] = useState('All');

    const filteredArticles =
        activeCategory === 'All'
            ? insightsList
            : insightsList.filter((article) => article.category === activeCategory);

    return (
        <>
            <SEO
                title="Insights & Engineering Notes | Codiora Tech"
                description="Technical articles and architecture notes on software engineering, AI integration, RAG pipelines, web development, and cloud engineering from Codiora Tech."
                canonicalPath="/blog"
                breadcrumbs={[{ label: 'Insights', href: '/blog' }]}
            />

            <PageHeader
                eyebrow="Insights"
                title="Engineering notes, architecture guides, and practical perspectives."
                description="Clear writing on software architecture, applied AI systems, web engineering, and cloud operations, focused on real trade-offs rather than hype."
                breadcrumbs={[{ label: 'Insights', href: '/blog' }]}
            />

            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-white">
                <div className="max-w-7xl mx-auto">
                    <SectionHeader
                        eyebrow="Blog"
                        title="Explore technical articles by topic."
                        description="Architecture breakdowns and production patterns written by the Codiora Tech engineering team."
                        className="mb-10 sm:mb-12"
                    />

                    {/* Category Filter */}
                    <div
                        role="tablist"
                        aria-label="Filter insights by category"
                        className="flex flex-wrap items-center gap-2 mb-12"
                    >
                        {INSIGHT_CATEGORIES.map((category) => {
                            const count =
                                category === 'All'
                                    ? insightsList.length
                                    : insightsList.filter((a) => a.category === category).length;
                            const isActive = activeCategory === category;

                            return (
                                <button
                                    key={category}
                                    type="button"
                                    role="tab"
                                    aria-selected={isActive}
                                    onClick={() => setActiveCategory(category)}
                                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-all ${
                                        isActive
                                            ? 'bg-forest text-white border-forest shadow-soft'
                                            : 'bg-[#F9FAF8] text-ink-muted border-line hover:border-forest/30 hover:text-forest'
                                    }`}
                                >
                                    <span>{category}</span>
                                    <span
                                        className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                                            isActive
                                                ? 'bg-lime-brand text-forest'
                                                : 'bg-white text-ink-muted border border-line'
                                        }`}
                                    >
                                        {count}
                                    </span>
                                </button>
                            );
                        })}
                    </div>

                    {/* Clean Uncluttered Articles Grid Matching Homepage Blog Format */}
                    {filteredArticles.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {filteredArticles.map((article) => {
                                const coverSrc =
                                    ARTICLE_COVERS[article.slug] || '/images/editorial/blog-rag-ai.jpg';

                                return (
                                    <Link
                                        key={article.slug}
                                        href={`/blog/${article.slug}`}
                                        className="group flex flex-col justify-between bg-[#F9FAF8] border border-line rounded-[24px] p-5 sm:p-6 hover:bg-white hover:border-forest/20 hover:shadow-card transition-all duration-300"
                                    >
                                        <div className="mb-5 space-y-2.5">
                                            <div className="flex flex-wrap items-center gap-3 text-xs text-ink-muted">
                                                <span className="inline-flex items-center gap-1.5">
                                                    <Calendar className="w-3.5 h-3.5 text-sage" aria-hidden="true" />
                                                    <time dateTime={article.datePublished}>
                                                        {article.dateLabel}
                                                    </time>
                                                </span>
                                                <span aria-hidden="true">·</span>
                                                <span className="inline-flex items-center gap-1.5">
                                                    <Clock className="w-3.5 h-3.5 text-sage" aria-hidden="true" />
                                                    {article.readTime}
                                                </span>
                                            </div>

                                            <h3 className="font-heading text-lg sm:text-[1.25rem] font-medium tracking-[-0.02em] leading-snug text-[#0D1410] group-hover:text-sage transition-colors">
                                                {article.title}
                                            </h3>

                                            <p className="text-xs sm:text-[13.5px] text-ink-muted leading-[1.6]">
                                                {article.excerpt}
                                            </p>
                                        </div>

                                        <div className="relative aspect-[16/10] w-full rounded-[16px] overflow-hidden border border-line bg-surface-muted">
                                            <Image
                                                src={coverSrc}
                                                alt={article.title}
                                                fill
                                                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                                className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                                            />
                                        </div>
                                    </Link>
                                );
                            })}
                        </div>
                    ) : (
                        <EmptyState
                            title={`No published articles in ${activeCategory} yet`}
                            description="We publish technical notes only when they are reviewed and verified by our engineering team. Explore all available articles in the meantime."
                            actionLabel="View All Insights"
                            onAction={() => setActiveCategory('All')}
                        />
                    )}
                </div>
            </section>

            <CtaSection
                eyebrow="Start a Project"
                title="Have a technical challenge you'd like to discuss?"
                description="Talk directly with our engineers about software architecture, AI integration, or cloud engineering."
                primaryLabel="Start a Conversation"
                primaryHref="/contact"
                secondaryLabel="Explore Services"
                secondaryHref="/services"
            />
        </>
    );
}
