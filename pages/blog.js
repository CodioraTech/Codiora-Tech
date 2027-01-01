import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
    ArrowRight,
    Calendar,
    Check,
    ChevronDown,
    Clock,
    Search,
    SlidersHorizontal,
    X,
} from 'lucide-react';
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
    const [filterOpen, setFilterOpen] = useState(false);
    const filterRef = useRef(null);

    useEffect(() => {
        if (!filterOpen) return undefined;

        const handleOutsideClick = (event) => {
            if (filterRef.current && !filterRef.current.contains(event.target)) {
                setFilterOpen(false);
            }
        };

        const handleEscape = (event) => {
            if (event.key === 'Escape') {
                setFilterOpen(false);
            }
        };

        document.addEventListener('mousedown', handleOutsideClick);
        document.addEventListener('keydown', handleEscape);
        return () => {
            document.removeEventListener('mousedown', handleOutsideClick);
            document.removeEventListener('keydown', handleEscape);
        };
    }, [filterOpen]);

    const featuredArticles = useMemo(
        () => insightsList.filter((article) => article.featured).slice(0, 3),
        []
    );

    const categoryCounts = useMemo(() => {
        const counts = { All: insightsList.length };
        INSIGHT_CATEGORIES.forEach((cat) => {
            if (cat !== 'All') {
                counts[cat] = insightsList.filter((a) => a.category === cat).length;
            }
        });
        return counts;
    }, []);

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

    const hasActiveFilter = activeCategory !== 'All' || Boolean(searchQuery.trim());
    const showFeaturedStrip = !hasActiveFilter;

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
                                                    src={article.image || '/images/blog/ai-business-process-automation.webp'}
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

            {/* Searchable & Cleanly Filtered Library */}
            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-white">
                <div className="max-w-7xl mx-auto">
                    <SectionHeader
                        eyebrow="All Articles"
                        title="Explore Codiora Insights by topic."
                        description={`Browse all ${insightsList.length} detailed guides across our 10 core software, AI, ERP, and cloud architecture categories.`}
                        className="mb-8 sm:mb-10"
                    />

                    {/* Single-Row Clean Search + Topic Filter Dropdown Bar */}
                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-8">
                        {/* Search Input */}
                        <div className="relative flex-1">
                            <Search
                                className="w-4 h-4 text-ink-muted absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                                aria-hidden="true"
                            />
                            <input
                                type="search"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Search guides (e.g. ERP, POS, RAG chatbot, SaaS MVP, automation, Docker)..."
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

                        {/* Compact Accessible Category Filter Dropdown */}
                        <div ref={filterRef} className="relative sm:w-auto shrink-0">
                            <button
                                id="blog-category-filter-btn"
                                type="button"
                                aria-haspopup="listbox"
                                aria-expanded={filterOpen}
                                onClick={() => setFilterOpen((prev) => !prev)}
                                className={`w-full sm:w-auto min-w-[230px] inline-flex items-center justify-between gap-3 px-5 py-3.5 rounded-full text-sm font-medium border transition-all shadow-sm ${
                                    activeCategory !== 'All' || filterOpen
                                        ? 'bg-forest text-white border-forest'
                                        : 'bg-[#F9FAF8] text-[#0D1410] border-line hover:bg-white hover:border-forest/35'
                                }`}
                            >
                                <span className="inline-flex items-center gap-2.5 min-w-0">
                                    <SlidersHorizontal
                                        className={`w-4 h-4 shrink-0 ${
                                            activeCategory !== 'All' || filterOpen
                                                ? 'text-lime-brand'
                                                : 'text-sage'
                                        }`}
                                        aria-hidden="true"
                                    />
                                    <span className="truncate max-w-[200px]">
                                        {activeCategory === 'All' ? 'Filter by Topic' : activeCategory}
                                    </span>
                                </span>
                                <span className="inline-flex items-center gap-2 shrink-0">
                                    <span
                                        className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                                            activeCategory !== 'All' || filterOpen
                                                ? 'bg-lime-brand text-forest'
                                                : 'bg-white border border-line text-ink-muted'
                                        }`}
                                    >
                                        {categoryCounts[activeCategory] ?? insightsList.length}
                                    </span>
                                    <ChevronDown
                                        className={`w-4 h-4 transition-transform duration-200 ${
                                            filterOpen ? 'rotate-180' : ''
                                        }`}
                                        aria-hidden="true"
                                    />
                                </span>
                            </button>

                            {filterOpen && (
                                <div
                                    role="listbox"
                                    aria-labelledby="blog-category-filter-btn"
                                    className="absolute right-0 mt-2.5 w-full sm:w-[340px] max-h-[380px] overflow-y-auto rounded-[22px] bg-white border border-line shadow-elevated p-2 z-30"
                                >
                                    <p className="px-3 pt-2 pb-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-sage">
                                        Topics (10 Categories)
                                    </p>
                                    <div className="space-y-0.5">
                                        {INSIGHT_CATEGORIES.map((category) => {
                                            const isSelected = activeCategory === category;
                                            const label =
                                                category === 'All' ? 'All Topics' : category;

                                            return (
                                                <button
                                                    key={category}
                                                    type="button"
                                                    role="option"
                                                    aria-selected={isSelected}
                                                    onClick={() => {
                                                        setActiveCategory(category);
                                                        setFilterOpen(false);
                                                    }}
                                                    className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-left text-xs sm:text-[13.5px] transition-colors ${
                                                        isSelected
                                                            ? 'bg-[#EEF4E9] text-forest font-semibold'
                                                            : 'text-[#2B352F] hover:bg-[#F7FAF5] hover:text-forest font-medium'
                                                    }`}
                                                >
                                                    <span className="truncate">{label}</span>
                                                    <span className="inline-flex items-center gap-2 shrink-0">
                                                        <span
                                                            className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                                                                isSelected
                                                                    ? 'bg-forest text-lime-brand'
                                                                    : 'bg-[#F4F6F3] text-ink-muted'
                                                            }`}
                                                        >
                                                            {categoryCounts[category]}
                                                        </span>
                                                        {isSelected && (
                                                            <Check
                                                                className="w-3.5 h-3.5 text-forest"
                                                                aria-hidden="true"
                                                            />
                                                        )}
                                                    </span>
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Clean Active Filter Status Bar (Only shown when filtered) */}
                    {hasActiveFilter && (
                        <div className="mb-8 flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 rounded-2xl bg-[#F7FAF5] border border-[#DCE7D7] text-xs sm:text-sm text-forest">
                            <span>
                                Showing <strong>{filteredArticles.length}</strong>{' '}
                                {filteredArticles.length === 1 ? 'article' : 'articles'}
                                {activeCategory !== 'All' ? ` in ${activeCategory}` : ''}
                                {searchQuery.trim() ? ` matching "${searchQuery.trim()}"` : ''}
                            </span>
                            <button
                                type="button"
                                onClick={() => {
                                    setActiveCategory('All');
                                    setSearchQuery('');
                                }}
                                className="inline-flex items-center gap-1 font-semibold text-forest hover:text-sage underline underline-offset-2 transition-colors"
                            >
                                <X className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>Reset filter</span>
                            </button>
                        </div>
                    )}

                    {/* Articles Grid */}
                    {filteredArticles.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                            {filteredArticles.map((article) => {
                                const coverSrc =
                                    article.image || '/images/blog/ai-business-process-automation.webp';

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
                            actionLabel="Browse All Insights"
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
