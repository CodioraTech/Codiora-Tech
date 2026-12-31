import { useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Calendar, Clock, Search, X } from 'lucide-react';
import SEO from '@/components/SEO';
import PageHeader from '@/components/ui/PageHeader';
import SectionHeader from '@/components/ui/SectionHeader';
import TechBadge from '@/components/ui/TechBadge';
import Button from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/States';
import CtaSection from '@/components/ui/CtaSection';
import { StaggerContainer, StaggerItem } from '@/components/ui/MotionPrimitives';
import { INSIGHT_CATEGORIES, insightsList } from '@/lib/insights';

export default function Insights() {
    const [activeCategory, setActiveCategory] = useState('All');
    const [searchQuery, setSearchQuery] = useState('');

    const featuredArticles = useMemo(
        () => insightsList.filter((article) => article.featured).slice(0, 3),
        []
    );

    const filteredArticles = useMemo(() => {
        const query = searchQuery.trim().toLowerCase();
        return insightsList.filter((article) => {
            const matchesCategory =
                activeCategory === 'All' || article.category === activeCategory;
            if (!matchesCategory) return false;
            if (!query) return true;
            return (
                article.title.toLowerCase().includes(query) ||
                article.excerpt.toLowerCase().includes(query) ||
                article.category.toLowerCase().includes(query) ||
                (article.primaryKeyword || '').toLowerCase().includes(query) ||
                (article.targetAudience || '').toLowerCase().includes(query)
            );
        });
    }, [activeCategory, searchQuery]);

    const showFeaturedStrip = activeCategory === 'All' && !searchQuery.trim();

    return (
        <>
            <SEO
                title="Codiora Insights | Software, AI & Business Technology Blog"
                description="Practical engineering guides, AI automation playbooks, ERP and POS architecture notes, and SaaS strategy from Codiora Tech for startups, SMEs, and growing enterprises."
                canonicalPath="/blog"
                breadcrumbs={[{ label: 'Codiora Insights', href: '/blog' }]}
            />

            <PageHeader
                eyebrow="Codiora Insights"
                title="Practical guides on software, AI automation, and digital architecture."
                description="Research-backed articles built for founders, operations leaders, and technical teams evaluating custom software, ERP and POS systems, applied AI chatbots, and scalable cloud platforms."
                breadcrumbs={[{ label: 'Codiora Insights', href: '/blog' }]}
                actions={
                    <>
                        <Button href="/contact" variant="primary" size="md" arrow>
                            Start a Project
                        </Button>
                        <Button href="/services" variant="secondary" size="md">
                            Explore Services
                        </Button>
                    </>
                }
            />

            {/* Featured Pillar Guides */}
            {showFeaturedStrip && featuredArticles.length > 0 && (
                <section className="py-14 sm:py-20 px-5 sm:px-6 lg:px-8 bg-[#FAFBF8] border-b border-line">
                    <div className="max-w-7xl mx-auto">
                        <SectionHeader
                            eyebrow="Featured Guides"
                            title="Essential playbooks for growing businesses."
                            description="Start with our three flagship decision guides covering AI automation, custom software economics, and retail or wholesale ERP architecture."
                            className="mb-10 sm:mb-12"
                        />

                        <StaggerContainer
                            stagger={0.08}
                            className="grid grid-cols-1 lg:grid-cols-3 gap-6"
                        >
                            {featuredArticles.map((article) => (
                                <StaggerItem key={`featured-${article.slug}`} y={20}>
                                    <Link
                                        href={`/blog/${article.slug}`}
                                        className="group h-full flex flex-col justify-between bg-white border border-line rounded-[24px] overflow-hidden shadow-soft hover:border-forest/25 hover:shadow-card transition-all duration-300"
                                    >
                                        <div>
                                            <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-muted border-b border-line">
                                                <Image
                                                    src={article.image || '/images/editorial/blog-rag-ai.jpg'}
                                                    alt={article.imageAlt || article.title}
                                                    fill
                                                    priority
                                                    sizes="(max-width: 1024px) 100vw, 33vw"
                                                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                                                />
                                            </div>
                                            <div className="p-6 sm:p-7 space-y-3">
                                                <div className="flex flex-wrap items-center justify-between gap-2">
                                                    <TechBadge variant="lime">{article.category}</TechBadge>
                                                    <span className="inline-flex items-center gap-1 text-xs text-ink-muted">
                                                        <Clock className="w-3.5 h-3.5 text-sage" aria-hidden="true" />
                                                        {article.readTime}
                                                    </span>
                                                </div>
                                                <h3 className="font-heading text-xl font-medium tracking-[-0.02em] leading-snug text-[#0D1410] group-hover:text-sage transition-colors">
                                                    {article.title}
                                                </h3>
                                                <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                                                    {article.excerpt}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="px-6 sm:px-7 pb-6 pt-3 border-t border-line/70 flex items-center justify-between text-xs font-semibold text-forest">
                                            <time dateTime={article.datePublished}>{article.dateLabel}</time>
                                            <span className="inline-flex items-center gap-1.5 group-hover:text-sage transition-colors">
                                                <span>Read Full Guide</span>
                                                <ArrowRight
                                                    className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1"
                                                    aria-hidden="true"
                                                />
                                            </span>
                                        </div>
                                    </Link>
                                </StaggerItem>
                            ))}
                        </StaggerContainer>
                    </div>
                </section>
            )}

            {/* Searchable & Categorized Library */}
            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-white">
                <div className="max-w-7xl mx-auto">
                    <SectionHeader
                        eyebrow="All Articles"
                        title="Explore Codiora Insights by topic."
                        description={`Browse all ${insightsList.length} detailed guides across our 10 core software, AI, ERP, and cloud architecture categories.`}
                        className="mb-8 sm:mb-10"
                    />

                    {/* Search Bar */}
                    <div className="relative max-w-2xl mb-7">
                        <Search
                            className="w-4 h-4 text-ink-muted absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                            aria-hidden="true"
                        />
                        <input
                            type="search"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Search guides (e.g. ERP, POS, RAG chatbot, SaaS MVP, automation, Next.js, Docker)..."
                            aria-label="Search Codiora Insights articles"
                            className="w-full bg-[#F9FAF8] border border-line rounded-full pl-11 pr-11 py-3.5 text-sm text-[#0D1410] placeholder:text-ink-muted focus:bg-white focus:border-forest outline-none transition-colors shadow-sm"
                        />
                        {searchQuery && (
                            <button
                                type="button"
                                onClick={() => setSearchQuery('')}
                                aria-label="Clear article search"
                                className="absolute right-3.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-[#EEF2EC] hover:bg-[#E1E8DF] text-ink-muted hover:text-forest flex items-center justify-center transition-colors"
                            >
                                <X className="w-3.5 h-3.5" aria-hidden="true" />
                            </button>
                        )}
                    </div>

                    {/* 10 Required Category Filters */}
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
                                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-medium border transition-all ${
                                        isActive
                                            ? 'bg-forest text-white border-forest shadow-soft'
                                            : 'bg-[#F9FAF8] text-ink-muted border-line hover:border-forest/30 hover:text-forest'
                                    }`}
                                >
                                    <span>{category}</span>
                                    <span
                                        className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${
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

                    {/* Articles Grid */}
                    {filteredArticles.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                            {filteredArticles.map((article) => {
                                const coverSrc =
                                    article.image || '/images/editorial/blog-rag-ai.jpg';

                                return (
                                    <Link
                                        key={article.slug}
                                        href={`/blog/${article.slug}`}
                                        className="group flex flex-col justify-between bg-[#F9FAF8] border border-line rounded-[24px] p-5 sm:p-6 hover:bg-white hover:border-forest/20 hover:shadow-card transition-all duration-300"
                                    >
                                        <div className="mb-5 space-y-3">
                                            <div className="flex flex-wrap items-center justify-between gap-2">
                                                <span className="inline-block px-3 py-1 rounded-full bg-[#EEF4E9] text-forest text-[11px] font-semibold">
                                                    {article.category}
                                                </span>
                                                <span className="inline-flex items-center gap-1 text-xs text-ink-muted">
                                                    <Clock className="w-3.5 h-3.5 text-sage" aria-hidden="true" />
                                                    {article.readTime}
                                                </span>
                                            </div>

                                            <h3 className="font-heading text-lg sm:text-[1.22rem] font-medium tracking-[-0.02em] leading-snug text-[#0D1410] group-hover:text-sage transition-colors">
                                                {article.title}
                                            </h3>

                                            <p className="text-xs sm:text-[13.5px] text-ink-muted leading-[1.62]">
                                                {article.excerpt}
                                            </p>

                                            <div className="flex items-center gap-2 text-xs text-ink-muted pt-1">
                                                <Calendar className="w-3.5 h-3.5 text-sage" aria-hidden="true" />
                                                <time dateTime={article.datePublished}>
                                                    {article.dateLabel}
                                                </time>
                                            </div>
                                        </div>

                                        <div className="relative aspect-[16/10] w-full rounded-[16px] overflow-hidden border border-line bg-surface-muted">
                                            <Image
                                                src={coverSrc}
                                                alt={article.imageAlt || article.title}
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
                            title={
                                searchQuery.trim()
                                    ? `No articles matched "${searchQuery.trim()}"`
                                    : `No published articles in ${activeCategory} yet`
                            }
                            description="Try another keyword or explore all published guides across our 10 software, AI, and cloud categories."
                            actionLabel="View All Insights"
                            onAction={() => {
                                setActiveCategory('All');
                                setSearchQuery('');
                            }}
                        />
                    )}
                </div>
            </section>

            <CtaSection
                eyebrow="Start a Project"
                title="Need Engineering Advice on Software, AI, or ERP Architecture?"
                description="Talk directly with our engineers about custom software development, workflow automation, or cloud systems for your business."
                primaryLabel="Start a Conversation"
                primaryHref="/contact"
            />
        </>
    );
}
