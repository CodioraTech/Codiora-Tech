import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, BookOpen, Calendar, Clock } from 'lucide-react';
import SEO from '@/components/SEO';
import PageHeader from '@/components/ui/PageHeader';
import TechBadge from '@/components/ui/TechBadge';
import { EmptyState } from '@/components/ui/States';
import CtaSection from '@/components/ui/CtaSection';
import { INSIGHT_CATEGORIES, insightsList } from '@/lib/insights';

function InsightCover({ accent = 'forest', category }) {
    const bgClass =
        accent === 'forest'
            ? 'bg-forest text-white'
            : accent === 'sage'
            ? 'bg-sage-subtle text-forest'
            : 'bg-surface-muted text-forest';

    const stroke = accent === 'forest' ? 'rgba(184,233,134,0.28)' : 'rgba(23,34,27,0.12)';
    const dot = accent === 'forest' ? '#B8E986' : '#4E6355';

    return (
        <div className={`relative aspect-[16/9] w-full overflow-hidden border-b border-line ${bgClass}`}>
            <svg
                viewBox="0 0 400 225"
                fill="none"
                aria-hidden="true"
                className="absolute inset-0 w-full h-full"
            >
                <defs>
                    <pattern id={`grid-${accent}-${category}`} width="32" height="32" patternUnits="userSpaceOnUse">
                        <path d="M 32 0 L 0 0 0 32" fill="none" stroke={stroke} strokeWidth="0.8" />
                    </pattern>
                </defs>
                <rect width="400" height="225" fill={`url(#grid-${accent}-${category})`} />
                <circle cx="310" cy="112" r="68" stroke={stroke} strokeWidth="1.2" />
                <circle cx="310" cy="112" r="36" stroke={stroke} strokeWidth="1.2" strokeDasharray="4 4" />
                <circle cx="310" cy="112" r="5" fill={dot} />
                <circle cx="242" cy="112" r="3.5" fill={dot} />
                <circle cx="310" cy="44" r="3.5" fill={dot} />
            </svg>

            <div className="relative z-10 h-full p-6 flex flex-col justify-between">
                <div className="flex items-center justify-between">
                    <span
                        className={`px-3 py-1 rounded-full text-[11px] font-semibold border ${
                            accent === 'forest'
                                ? 'bg-white/10 border-white/15 text-lime-brand'
                                : 'bg-white border-line text-forest'
                        }`}
                    >
                        {category}
                    </span>
                    <BookOpen
                        className={`w-4 h-4 ${accent === 'forest' ? 'text-white/50' : 'text-sage'}`}
                        aria-hidden="true"
                    />
                </div>
                <span
                    className={`text-[11px] font-mono uppercase tracking-[0.14em] ${
                        accent === 'forest' ? 'text-white/60' : 'text-ink-muted'
                    }`}
                >
                    Codiora Tech Engineering Note
                </span>
            </div>
        </div>
    );
}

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
                description="Clear writing on software architecture, applied AI systems, web engineering, and cloud operations—focused on real trade-offs rather than hype."
                breadcrumbs={[{ label: 'Insights', href: '/blog' }]}
            />

            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-canvas">
                <div className="max-w-7xl mx-auto">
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
                                            : 'bg-white text-ink-muted border-line hover:border-forest/30 hover:text-forest'
                                    }`}
                                >
                                    <span>{category}</span>
                                    <span
                                        className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                                            isActive
                                                ? 'bg-lime-brand text-forest'
                                                : 'bg-surface-muted text-ink-muted'
                                        }`}
                                    >
                                        {count}
                                    </span>
                                </button>
                            );
                        })}
                    </div>

                    {/* Articles Grid or Honest Empty State */}
                    {filteredArticles.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                            {filteredArticles.map((article) => (
                                <Link
                                    key={article.slug}
                                    href={`/blog/${article.slug}`}
                                    className="group bg-white border border-line rounded-3xl overflow-hidden shadow-soft hover:border-forest/25 hover:shadow-card transition-all duration-300 flex flex-col justify-between"
                                >
                                    <div>
                                        <InsightCover accent={article.accent} category={article.category} />

                                        <div className="p-6 sm:p-7">
                                            <div className="flex flex-wrap items-center gap-3 text-xs text-ink-muted mb-3">
                                                <span className="inline-flex items-center gap-1.5">
                                                    <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                                                    {article.dateLabel}
                                                </span>
                                                <span aria-hidden="true">·</span>
                                                <span className="inline-flex items-center gap-1.5">
                                                    <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                                                    {article.readTime}
                                                </span>
                                            </div>

                                            <h2 className="font-heading text-xl font-bold text-forest leading-snug mb-3 group-hover:text-sage transition-colors">
                                                {article.title}
                                            </h2>

                                            <p className="text-sm text-ink-muted leading-relaxed">
                                                {article.excerpt}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="px-6 sm:px-7 pb-6 pt-4 border-t border-line flex items-center justify-between text-xs font-semibold text-forest">
                                        <span>{article.author}</span>
                                        <span className="inline-flex items-center gap-1 text-sage group-hover:text-forest transition-colors">
                                            Read article
                                            <ArrowRight
                                                className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5"
                                                aria-hidden="true"
                                            />
                                        </span>
                                    </div>
                                </Link>
                            ))}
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
