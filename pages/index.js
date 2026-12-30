import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import {
    ArrowDown,
    ArrowLeft,
    ArrowRight,
    Calendar,
    ChevronDown,
    Cloud,
    Code2,
    Cpu,
    Plus,
    ShieldCheck,
    Workflow,
} from 'lucide-react';
import SEO from '@/components/SEO';
import CtaSection from '@/components/ui/CtaSection';
import { getCoreServices } from '@/lib/services';
import { portfolioProjects } from '@/lib/portfolio';
import { insightsList } from '@/lib/insights';
import { SITE_CONFIG } from '@/lib/siteConfig';

const SERVICE_ICONS = {
    code: Code2,
    cpu: Cpu,
    workflow: Workflow,
    cloud: Cloud,
};

const STACK_STRIP = [
    'Next.js',
    'React',
    'TypeScript',
    'Node.js',
    'Python',
    'PostgreSQL',
    'Docker',
];

const HIGHLIGHTS = [
    {
        value: '04',
        label: 'Core engineering practices',
    },
    {
        value: '08',
        label: 'Structured delivery stages',
    },
    {
        value: '100%',
        label: 'Client source code ownership',
    },
];

const WHY_ITEMS = [
    {
        title: 'Tailored Solutions',
        description:
            'We do not force businesses into one-size-fits-all templates. Every software platform, API, and AI workflow is architected around your real operational requirements.',
    },
    {
        title: 'Scalable & Future-Ready',
        description:
            'Built on proven open-source foundations—React, Next.js, Node.js, Python, PostgreSQL, and Docker—so your system evolves cleanly without vendor lock-in.',
    },
    {
        title: 'Practical AI Integration',
        description:
            'We advise honestly on when standard deterministic software, RAG-grounded LLMs, or custom ML best fits the problem—paired with clear human oversight.',
    },
    {
        title: 'Security & Accessibility First',
        description:
            'Input validation, rate limiting, environment secret hygiene, responsive ergonomics, and WCAG-conscious accessibility are built in from day one.',
    },
];

const ENGINEERING_STANDARDS = [
    {
        step: '01',
        tag: 'Architecture & Maintainability',
        statement:
            'Every system starts with clear data models, modular interfaces, and readable codebases—so your internal engineers can extend the product cleanly long after launch.',
        owner: 'Software Engineering Practice',
        role: 'Full-Stack & SaaS Systems',
        iconKey: 'code',
    },
    {
        step: '02',
        tag: 'Founder-Led Technical Oversight',
        statement:
            'You collaborate directly with the engineers making architectural decisions—backed by written technical specs, staging links, and clear milestone reviews.',
        owner: SITE_CONFIG.founder.name,
        role: `${SITE_CONFIG.founder.role} · ${SITE_CONFIG.name}`,
        iconKey: 'shield',
        useFounderPhoto: true,
    },
    {
        step: '03',
        tag: 'Grounded AI & Human Oversight',
        statement:
            'We apply LLMs, retrieval pipelines, and workflow agents only where they solve real bottlenecks—paired with schema validation, fallbacks, and transparent boundaries.',
        owner: 'AI Engineering Practice',
        role: 'Applied AI & Automation',
        iconKey: 'cpu',
    },
    {
        step: '04',
        tag: 'Security & Full Code Ownership',
        statement:
            'Strict server-side validation, environment secret hygiene, reproducible containers, and complete repository ownership are standard defaults—never paid add-ons.',
        owner: 'Cloud & Delivery Practice',
        role: 'Infrastructure & Reliability',
        iconKey: 'cloud',
    },
];

function InsightEditorialThumb({ article, featured = false }) {
    const isDark = article.accent === 'forest';
    const isSage = article.accent === 'sage';

    return (
        <div
            className={`relative aspect-[16/10] w-full rounded-[18px] overflow-hidden border transition-all duration-300 ${
                isDark
                    ? 'bg-gradient-to-br from-[#17221B] via-[#26382C] to-[#4E6552] border-forest/20'
                    : isSage
                    ? 'bg-gradient-to-br from-[#536854] via-[#6F886C] to-[#B7CFA6] border-[#C5D8B7]'
                    : 'bg-gradient-to-br from-[#2B3B31] via-[#4A5E50] to-[#879E7B] border-line'
            }`}
        >
            {/* Clean architectural diagram artwork unique to each verified article */}
            <svg
                viewBox="0 0 400 250"
                fill="none"
                aria-hidden="true"
                className="absolute inset-0 w-full h-full opacity-75 transition-transform duration-500 ease-out group-hover:scale-105"
            >
                <defs>
                    <pattern
                        id={`home-insight-grid-${article.slug}`}
                        width="28"
                        height="28"
                        patternUnits="userSpaceOnUse"
                    >
                        <path
                            d="M 28 0 L 0 0 0 28"
                            fill="none"
                            stroke="rgba(255,255,255,0.12)"
                            strokeWidth="0.8"
                        />
                    </pattern>
                </defs>
                <rect width="400" height="250" fill={`url(#home-insight-grid-${article.slug})`} />

                {article.slug === 'advanced-rag' && (
                    <>
                        <rect x="42" y="64" width="84" height="44" rx="10" stroke="rgba(255,255,255,0.55)" strokeWidth="1.4" />
                        <rect x="158" y="64" width="84" height="44" rx="10" stroke="rgba(205,230,181,0.9)" strokeWidth="1.6" />
                        <rect x="274" y="64" width="84" height="44" rx="10" stroke="rgba(255,255,255,0.55)" strokeWidth="1.4" />
                        <path d="M126 86H158M242 86H274" stroke="#CDE6B5" strokeWidth="1.6" />
                        <rect x="116" y="146" width="168" height="46" rx="12" stroke="rgba(255,255,255,0.45)" strokeWidth="1.3" strokeDasharray="4 4" />
                        <path d="M200 108V146" stroke="#CDE6B5" strokeWidth="1.5" />
                        <circle cx="158" cy="86" r="3.5" fill="#CDE6B5" />
                        <circle cx="242" cy="86" r="3.5" fill="#CDE6B5" />
                        <circle cx="200" cy="146" r="4" fill="#CDE6B5" />
                    </>
                )}

                {article.slug === 'scaling-websockets' && (
                    <>
                        <circle cx="200" cy="125" r="68" stroke="rgba(255,255,255,0.28)" strokeWidth="1.3" />
                        <circle cx="200" cy="125" r="38" stroke="rgba(205,230,181,0.75)" strokeWidth="1.5" strokeDasharray="5 5" />
                        <line x1="78" y1="125" x2="322" y2="125" stroke="rgba(255,255,255,0.35)" strokeWidth="1.2" />
                        <line x1="200" y1="36" x2="200" y2="214" stroke="rgba(255,255,255,0.35)" strokeWidth="1.2" />
                        <circle cx="200" cy="125" r="6" fill="#CDE6B5" />
                        <circle cx="132" cy="125" r="4" fill="#FFFFFF" />
                        <circle cx="268" cy="125" r="4" fill="#FFFFFF" />
                        <circle cx="200" cy="57" r="4" fill="#FFFFFF" />
                        <circle cx="200" cy="193" r="4" fill="#FFFFFF" />
                    </>
                )}

                {article.slug !== 'advanced-rag' && article.slug !== 'scaling-websockets' && (
                    <>
                        <rect x="64" y="48" width="272" height="154" rx="16" stroke="rgba(255,255,255,0.45)" strokeWidth="1.4" />
                        <line x1="64" y1="84" x2="336" y2="84" stroke="rgba(255,255,255,0.25)" strokeWidth="1.1" />
                        <circle cx="88" cy="66" r="4" fill="#CDE6B5" />
                        <circle cx="104" cy="66" r="4" fill="rgba(255,255,255,0.45)" />
                        <rect x="92" y="106" width="96" height="72" rx="10" stroke="rgba(205,230,181,0.8)" strokeWidth="1.4" />
                        <rect x="208" y="106" width="100" height="30" rx="8" stroke="rgba(255,255,255,0.45)" strokeWidth="1.2" />
                        <rect x="208" y="148" width="100" height="30" rx="8" stroke="rgba(255,255,255,0.45)" strokeWidth="1.2" />
                    </>
                )}
            </svg>

            {/* Category + Read time metadata top corners */}
            <div className="relative z-10 h-full p-4 flex flex-col justify-between">
                <div className="flex items-center justify-between gap-2">
                    <span className="px-2.5 py-1 rounded-full bg-forest/45 border border-white/20 backdrop-blur-sm text-[10px] font-semibold text-white">
                        {article.category}
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-forest/45 border border-white/20 backdrop-blur-sm text-[10px] font-medium text-white/90">
                        {article.readTime}
                    </span>
                </div>

                {/* Centered Read More floating pill matching Truvista blog card */}
                <div className="flex justify-center">
                    <span
                        className={`inline-flex items-center justify-center px-4 py-1.5 rounded-full text-xs font-semibold transition-all duration-300 shadow-soft ${
                            featured
                                ? 'bg-white text-forest group-hover:bg-[#CDE6B5]'
                                : 'bg-white/90 text-forest opacity-90 sm:opacity-0 sm:translate-y-1 sm:group-hover:opacity-100 sm:group-hover:translate-y-0 group-hover:bg-[#CDE6B5]'
                        }`}
                    >
                        Read More
                    </span>
                </div>

                <div className="text-[10px] font-mono uppercase tracking-[0.14em] text-white/75">
                    Codiora Tech · Engineering Note
                </div>
            </div>
        </div>
    );
}

export default function Home() {
    const coreServices = getCoreServices();
    const showcaseProjects = portfolioProjects.slice(0, 3);
    const recentInsights = insightsList.slice(0, 3);

    const [openWhy, setOpenWhy] = useState(0);
    const [activeServiceIdx, setActiveServiceIdx] = useState(1);
    const [standardsOffset, setStandardsOffset] = useState(0);

    const visibleStandards = [0, 1, 2].map(
        (slot) => ENGINEERING_STANDARDS[(standardsOffset + slot) % ENGINEERING_STANDARDS.length]
    );

    const handlePrevStandard = () => {
        setStandardsOffset(
            (prev) => (prev - 1 + ENGINEERING_STANDARDS.length) % ENGINEERING_STANDARDS.length
        );
    };

    const handleNextStandard = () => {
        setStandardsOffset((prev) => (prev + 1) % ENGINEERING_STANDARDS.length);
    };

    return (
        <>
            <SEO
                title="Codiora Tech | Software Development & AI Engineering"
                description="Codiora Tech helps businesses turn complex ideas into custom software platforms, intelligent AI solutions, business automation, and scalable cloud systems."
                canonicalPath="/"
            />

            <div className="bg-white text-forest">
                {/* ============================================================
                    1. FRAMED SOFT-SAGE EDITORIAL HERO (Desktop + Mobile Match)
                       Integrated transparent Navbar floats inside the top edge.
                ============================================================ */}
                <section className="bg-white sm:pt-3 sm:px-4 lg:px-6 pb-3">
                    <div className="max-w-[1380px] mx-auto">
                        <div className="relative overflow-hidden rounded-b-[28px] sm:rounded-[32px] min-h-[580px] sm:min-h-[640px] lg:min-h-[690px] flex flex-col justify-between pt-24 sm:pt-28 pb-9 sm:pb-12 lg:pb-14 px-5 sm:px-10 lg:px-14 text-white bg-gradient-to-br from-[#506451] via-[#71886C] to-[#BBD2AC] shadow-card">
                            {/* Subtle organic light diffusion matching reference */}
                            <div
                                className="absolute -bottom-24 -right-24 w-[420px] h-[420px] rounded-full bg-[#DCF0C8]/45 blur-3xl pointer-events-none"
                                aria-hidden="true"
                            />
                            <div
                                className="absolute -top-24 -left-24 w-[380px] h-[380px] rounded-full bg-[#1E2E22]/50 blur-3xl pointer-events-none"
                                aria-hidden="true"
                            />

                            {/* Upper Row: Right-aligned editorial intro + twin pill CTAs */}
                            <div className="relative z-10 flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 pt-3 sm:pt-6">
                                <div className="inline-flex items-center gap-2 self-start px-3.5 py-1.5 rounded-full bg-forest/30 border border-white/20 backdrop-blur-sm text-xs font-medium text-white/95 whitespace-nowrap">
                                    <span className="w-1.5 h-1.5 rounded-full bg-lime-brand shrink-0" aria-hidden="true" />
                                    <span>Software &amp; AI Engineering · Dhaka</span>
                                </div>

                                <div className="max-w-sm lg:pt-2">
                                    <p className="text-sm sm:text-[15px] text-white/95 leading-relaxed font-normal">
                                        Codiora Tech helps businesses turn complex ideas into powerful software, intelligent AI solutions, and scalable digital experiences.
                                    </p>

                                    <div className="mt-5 flex flex-wrap items-center gap-3">
                                        <Link
                                            href="/contact"
                                            className="inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-[#CDE6B5] hover:bg-lime-brand text-forest text-xs sm:text-sm font-semibold transition-colors shadow-soft"
                                        >
                                            Start a Project
                                        </Link>
                                        <Link
                                            href="/portfolio"
                                            className="inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-forest/20 hover:bg-forest/35 text-white border border-white/35 backdrop-blur-sm text-xs sm:text-sm font-medium transition-colors"
                                        >
                                            Explore Our Work
                                        </Link>
                                    </div>
                                </div>
                            </div>

                            {/* Lower Row: Mobile scroll button right-aligned above H1; Desktop H1 left + scroll circle right */}
                            <div className="relative z-10 mt-10 sm:mt-16 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
                                {/* Mobile right-aligned scroll circle matching mobile Truvista layout */}
                                <div className="flex justify-end sm:hidden">
                                    <a
                                        href="#about-overview"
                                        aria-label="Scroll to About Codiora Tech"
                                        className="w-14 h-14 rounded-full border border-white/55 bg-forest/20 hover:bg-forest/35 backdrop-blur-sm flex items-center justify-center text-white transition-all duration-300"
                                    >
                                        <ArrowDown className="w-5 h-5 stroke-[1.5]" aria-hidden="true" />
                                    </a>
                                </div>

                                <div className="max-w-2xl">
                                    <h1 className="font-heading text-[2.15rem] sm:text-5xl lg:text-[3.75rem] font-medium tracking-[-0.03em] leading-[1.08] text-white">
                                        We build digital products
                                        <br className="hidden sm:inline" /> for a more intelligent
                                        <span className="mt-2 flex flex-wrap items-center gap-3 sm:gap-4">
                                            <ArrowRight
                                                className="w-7 h-7 sm:w-11 sm:h-11 text-white/95 stroke-[1.75]"
                                                aria-hidden="true"
                                            />
                                            <span>world.</span>
                                            <span className="inline-flex items-center -space-x-2 ml-0.5">
                                                {[Code2, Cpu, Workflow, Cloud].map((Icon, idx) => (
                                                    <span
                                                        key={idx}
                                                        className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center border-2 border-[#7C9376] ${
                                                            idx === 3
                                                                ? 'bg-forest text-lime-brand'
                                                                : 'bg-white/95 text-forest'
                                                        }`}
                                                        aria-hidden="true"
                                                    >
                                                        <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                                                    </span>
                                                ))}
                                            </span>
                                        </span>
                                    </h1>
                                </div>

                                <a
                                    href="#about-overview"
                                    aria-label="Scroll to About Codiora Tech"
                                    className="hidden sm:flex w-16 h-16 lg:w-20 lg:h-20 rounded-full border border-white/55 bg-forest/20 hover:bg-forest/35 backdrop-blur-sm items-center justify-center text-white transition-all duration-300 shrink-0 group"
                                >
                                    <ArrowDown
                                        className="w-5 h-5 lg:w-6 lg:h-6 stroke-[1.5] transition-transform duration-300 group-hover:translate-y-1"
                                        aria-hidden="true"
                                    />
                                </a>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ============================================================
                    2. CORE TECHNOLOGY STRIP (Clean Horizontal Bar)
                ============================================================ */}
                <section
                    aria-label="Core engineering technologies"
                    className="py-7 sm:py-10 px-5 sm:px-6 lg:px-8 border-b border-line bg-white"
                >
                    <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center sm:justify-between gap-x-6 sm:gap-x-8 gap-y-3">
                        {STACK_STRIP.map((tech) => (
                            <span
                                key={tech}
                                className="font-heading text-sm sm:text-lg lg:text-xl font-bold tracking-[-0.02em] text-forest/75 hover:text-forest transition-colors select-none"
                            >
                                {tech}
                            </span>
                        ))}
                    </div>
                </section>

                {/* ============================================================
                    3. ABOUT US — ASYMMETRIC SPLIT + 3 DISPLAY PILLARS
                ============================================================ */}
                <section id="about-overview" className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-white">
                    <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
                        {/* Left Copy */}
                        <div className="lg:col-span-6">
                            <h2 className="font-heading text-3xl sm:text-4xl lg:text-[2.85rem] font-medium tracking-[-0.025em] leading-[1.12] text-forest">
                                <span className="inline-block text-xs sm:text-sm font-normal text-ink-muted tracking-normal align-middle mr-4 sm:mr-7">
                                    About Us
                                </span>
                                Driven by Engineering. Built for Real Business.
                            </h2>

                            <p className="mt-5 text-sm sm:text-base text-ink-muted leading-relaxed max-w-lg">
                                Codiora Tech is a software development and AI engineering company based in Dhaka, Bangladesh. We help startups, product teams, and growing businesses turn complex requirements into dependable web platforms, grounded AI systems, and scalable cloud infrastructure.
                            </p>

                            <div className="mt-7">
                                <Link
                                    href="/about"
                                    className="inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-[#CDE6B5] hover:bg-lime-brand text-forest text-xs sm:text-sm font-semibold transition-colors"
                                >
                                    Learn More
                                </Link>
                            </div>
                        </div>

                        {/* Right Framed Founder & Capability Composition */}
                        <div className="lg:col-span-6">
                            <div className="relative rounded-[24px] sm:rounded-[26px] bg-[#DFECD6] border border-[#D1E2C5] p-5 sm:p-7 overflow-hidden grid grid-cols-1 sm:grid-cols-12 gap-5 items-end">
                                <div
                                    className="absolute -top-16 -right-12 w-72 h-72 rounded-full bg-white/45 blur-3xl pointer-events-none"
                                    aria-hidden="true"
                                />

                                {/* Prominent Framed Portrait (Top on mobile, Right on desktop) */}
                                <div className="relative z-10 order-1 sm:order-2 sm:col-span-7">
                                    <div className="relative aspect-[4/4.4] sm:aspect-[4/4.6] w-full rounded-[20px] sm:rounded-[22px] overflow-hidden bg-surface-muted border-2 border-white/85 shadow-card">
                                        <Image
                                            src={SITE_CONFIG.founder.photo}
                                            alt={`${SITE_CONFIG.founder.name}, ${SITE_CONFIG.founder.role} of ${SITE_CONFIG.name}`}
                                            fill
                                            priority
                                            sizes="(max-width: 640px) 92vw, (max-width: 1024px) 55vw, 340px"
                                            className="object-cover object-top"
                                        />
                                        <div className="absolute inset-x-3 bottom-3 rounded-xl bg-white/95 backdrop-blur-sm border border-line px-3.5 py-2.5 shadow-soft">
                                            <p className="font-heading text-xs sm:text-sm font-bold text-forest leading-tight">
                                                {SITE_CONFIG.founder.name}
                                            </p>
                                            <p className="text-[11px] text-ink-muted mt-0.5">
                                                {SITE_CONFIG.founder.role} · {SITE_CONFIG.name}
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                {/* Floating Engineering-Led Badges (Bottom on mobile, Left on desktop) */}
                                <div className="relative z-10 order-2 sm:order-1 sm:col-span-5 flex flex-col justify-between h-full gap-4 py-1">
                                    <div className="space-y-3">
                                        <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white text-forest text-xs font-medium shadow-soft border border-line">
                                            <ShieldCheck className="w-3.5 h-3.5 text-sage" aria-hidden="true" />
                                            Engineering-Led
                                        </span>

                                        <div className="bg-white/95 backdrop-blur-sm border border-line rounded-2xl p-4 shadow-soft">
                                            <div className="flex items-center -space-x-1.5 mb-2.5">
                                                {[Code2, Cpu, Workflow, Cloud].map((Icon, idx) => (
                                                    <span
                                                        key={idx}
                                                        className={`w-7 h-7 rounded-full flex items-center justify-center border-2 border-white ${
                                                            idx === 3
                                                                ? 'bg-forest text-lime-brand'
                                                                : 'bg-[#E3EEDB] text-forest'
                                                        }`}
                                                        aria-hidden="true"
                                                    >
                                                        <Icon className="w-3.5 h-3.5" />
                                                    </span>
                                                ))}
                                            </div>
                                            <p className="text-xs font-semibold text-forest">
                                                Direct Engineering Access
                                            </p>
                                            <p className="text-[11px] text-ink-muted mt-0.5 leading-snug">
                                                Work directly with the engineers designing and shipping your platform from Dhaka.
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex flex-wrap sm:flex-col items-start gap-2">
                                        {['Software Architecture', 'Applied AI & RAG', 'Cloud Infrastructure'].map(
                                            (pill, idx) => (
                                                <span
                                                    key={pill}
                                                    className={`px-3.5 py-1.5 rounded-full text-xs font-medium shadow-soft border ${
                                                        idx === 1
                                                            ? 'bg-forest text-white border-forest sm:translate-x-2'
                                                            : 'bg-white text-forest border-line'
                                                    }`}
                                                >
                                                    {pill}
                                                </span>
                                            )
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* 3-Column Display Pillars (Vertical divide-y on mobile, Horizontal divide-x on desktop) */}
                    <div className="max-w-7xl mx-auto mt-14 sm:mt-20 pt-10 sm:pt-14 border-t border-line">
                        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-line">
                            {HIGHLIGHTS.map((item, idx) => (
                                <div
                                    key={item.label}
                                    className={`py-5 md:py-2 ${
                                        idx === 0
                                            ? 'md:pr-10'
                                            : idx === 1
                                            ? 'md:px-10'
                                            : 'md:pl-10'
                                    }`}
                                >
                                    <div className="font-heading text-4xl sm:text-5xl lg:text-6xl font-medium tracking-[-0.03em] text-forest">
                                        {item.value}
                                    </div>
                                    <p className="mt-2 text-xs sm:text-sm text-ink-muted">{item.label}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ============================================================
                    4. SERVICES — SPLIT EDITORIAL HEADER + CLEAN CARDS
                ============================================================ */}
                <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-[#FAFBF8] border-y border-line">
                    <div className="max-w-7xl mx-auto">
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-12 items-end mb-11 sm:mb-14">
                            <div className="lg:col-span-7">
                                <h2 className="font-heading text-3xl sm:text-4xl lg:text-[2.85rem] font-medium tracking-[-0.025em] leading-[1.12] text-forest">
                                    <span className="inline-block text-xs sm:text-sm font-normal text-ink-muted tracking-normal align-middle mr-4 sm:mr-7">
                                        Services
                                    </span>
                                    Solutions Built to Accelerate Your Growth
                                </h2>
                            </div>
                            <div className="lg:col-span-5">
                                <p className="text-sm sm:text-[15px] text-ink-muted leading-relaxed">
                                    From custom SaaS architecture and grounded AI engineering to workflow automation and cloud operations, we build dependable systems tailored to your business goals.
                                </p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                            {coreServices.map((service, idx) => {
                                const Icon = SERVICE_ICONS[service.iconKey] || Code2;
                                const isHighlighted = activeServiceIdx === idx;

                                return (
                                    <Link
                                        key={service.slug}
                                        href={`/services/${service.slug}`}
                                        onMouseEnter={() => setActiveServiceIdx(idx)}
                                        className={`group rounded-[22px] p-6 sm:p-7 border transition-all duration-300 flex flex-col justify-between min-h-[250px] sm:min-h-[290px] ${
                                            isHighlighted
                                                ? 'bg-white border-forest/20 shadow-card'
                                                : 'bg-[#F3F5F0] border-line hover:bg-white hover:border-forest/20 hover:shadow-card'
                                        }`}
                                    >
                                        <div>
                                            <div className="w-11 h-11 rounded-full bg-[#879E7B] text-white flex items-center justify-center mb-7 transition-transform duration-300 group-hover:scale-105">
                                                <Icon className="w-5 h-5" aria-hidden="true" />
                                            </div>

                                            <h3 className="font-heading text-xl sm:text-[1.35rem] font-medium tracking-[-0.02em] leading-snug text-forest mb-2.5">
                                                {service.title}
                                            </h3>

                                            <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                                                {service.summary}
                                            </p>
                                        </div>

                                        <div className="mt-7 pt-2 inline-flex items-center gap-2.5 text-xs font-semibold text-forest">
                                            <span className="w-7 h-7 rounded-full bg-forest text-white inline-flex items-center justify-center transition-transform duration-200 group-hover:scale-105 group-hover:bg-sage">
                                                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                                            </span>
                                            <span>Read More</span>
                                        </div>
                                    </Link>
                                );
                            })}
                        </div>

                        <div className="mt-9 sm:mt-10">
                            <Link
                                href="/services"
                                className="inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-[#CDE6B5] hover:bg-lime-brand text-forest text-xs sm:text-sm font-semibold transition-colors"
                            >
                                View all
                            </Link>
                        </div>
                    </div>
                </section>

                {/* ============================================================
                    5. WHY CHOOSE US — VISUAL PANEL + HAIRLINE ACCORDION
                ============================================================ */}
                <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-white">
                    <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
                        {/* Left/Top Visual Panel + Soft Lime Button */}
                        <div className="lg:col-span-6">
                            <div className="rounded-[24px] overflow-hidden border border-line bg-forest text-white p-6 sm:p-9 relative shadow-card">
                                <div className="absolute inset-0 dark-grid-bg opacity-55 pointer-events-none" aria-hidden="true" />
                                <div className="relative z-10 space-y-5 sm:space-y-6">
                                    <div className="flex items-center justify-between text-xs">
                                        <span className="inline-flex items-center gap-2 text-lime-brand font-semibold uppercase tracking-[0.14em]">
                                            <span className="w-2 h-2 rounded-full bg-lime-brand" aria-hidden="true" />
                                            Engineering Lifecycle
                                        </span>
                                        <span className="text-white/60 font-mono">Codiora Tech</span>
                                    </div>

                                    <h3 className="font-heading text-xl sm:text-3xl font-medium text-white leading-snug">
                                        Clear architecture, direct communication, and reliable delivery.
                                    </h3>

                                    <div className="grid grid-cols-2 gap-3 pt-1">
                                        {[
                                            { step: '01', name: 'Discover & Plan', note: 'Clear scope & data models' },
                                            { step: '02', name: 'Design & Build', note: 'Modular web & API code' },
                                            { step: '03', name: 'AI & Automation', note: 'Grounded & guardrailed' },
                                            { step: '04', name: 'QA & Deploy', note: 'Tested & maintainable' },
                                        ].map((item) => (
                                            <div
                                                key={item.step}
                                                className="rounded-2xl bg-white/[0.07] border border-white/12 p-3.5 sm:p-4"
                                            >
                                                <span className="font-mono text-[11px] text-lime-brand">
                                                    {item.step}
                                                </span>
                                                <p className="font-heading text-xs sm:text-sm font-semibold text-white mt-1">
                                                    {item.name}
                                                </p>
                                                <p className="text-[11px] sm:text-xs text-white/65 mt-0.5">{item.note}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <div className="mt-5 sm:mt-6">
                                <Link
                                    href="/process"
                                    className="inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-[#CDE6B5] hover:bg-lime-brand text-forest text-xs sm:text-sm font-semibold transition-colors"
                                >
                                    Our Process
                                </Link>
                            </div>
                        </div>

                        {/* Right/Bottom Editorial Heading + Hairline Accordion */}
                        <div className="lg:col-span-6 lg:pt-2">
                            <h2 className="font-heading text-3xl sm:text-4xl lg:text-[2.75rem] font-medium tracking-[-0.025em] leading-[1.12] text-forest mb-8 sm:mb-10">
                                <span className="inline-block text-xs sm:text-sm font-normal text-ink-muted tracking-normal align-middle mr-4 sm:mr-7">
                                    Why Choose Us
                                </span>
                                Built on Trust, Driven by Engineering
                            </h2>

                            <div className="divide-y divide-line border-t border-b border-line">
                                {WHY_ITEMS.map((item, idx) => {
                                    const isOpen = openWhy === idx;
                                    return (
                                        <div key={item.title}>
                                            <button
                                                type="button"
                                                aria-expanded={isOpen}
                                                onClick={() => setOpenWhy(isOpen ? -1 : idx)}
                                                className="w-full py-4 sm:py-5 flex items-center justify-between gap-4 text-left group"
                                            >
                                                <span className="font-heading text-base sm:text-lg font-medium text-forest group-hover:text-sage transition-colors">
                                                    {item.title}
                                                </span>
                                                <ChevronDown
                                                    className={`w-4 h-4 text-forest shrink-0 transition-transform duration-200 ${
                                                        isOpen ? 'rotate-180' : ''
                                                    }`}
                                                    aria-hidden="true"
                                                />
                                            </button>

                                            <AnimatePresence initial={false}>
                                                {isOpen && (
                                                    <motion.div
                                                        initial={{ height: 0, opacity: 0 }}
                                                        animate={{ height: 'auto', opacity: 1 }}
                                                        exit={{ height: 0, opacity: 0 }}
                                                        transition={{ duration: 0.2 }}
                                                        className="overflow-hidden"
                                                    >
                                                        <p className="pb-5 text-sm text-ink-muted leading-relaxed pr-4 sm:pr-6">
                                                            {item.description}
                                                        </p>
                                                    </motion.div>
                                                )}
                                            </AnimatePresence>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                </section>

                {/* ============================================================
                    6. WORK SHOWCASE — CENTERED 3-COLUMN GRID
                ============================================================ */}
                <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-[#FAFBF8] border-y border-line">
                    <div className="max-w-7xl mx-auto">
                        <div className="text-center max-w-2xl mx-auto mb-11 sm:mb-14">
                            <h2 className="font-heading text-3xl sm:text-4xl lg:text-[2.85rem] font-medium tracking-[-0.025em] leading-[1.12] text-forest">
                                <span className="inline-block text-xs sm:text-sm font-normal text-ink-muted tracking-normal align-middle mr-3.5 sm:mr-4">
                                    Work Showcase
                                </span>
                                Case Studies &amp; Engineering Showcases
                            </h2>
                            <p className="mt-4 text-sm sm:text-[15px] text-ink-muted leading-relaxed">
                                Selected internal prototypes and software showcases illustrating how we build full-stack web apps, RAG assistants, and automation systems.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
                            {showcaseProjects.map((project, idx) => (
                                <Link
                                    key={project.slug}
                                    href={`/portfolio/${project.slug}`}
                                    className="group block"
                                >
                                    <div className="relative aspect-[16/11] w-full rounded-[20px] overflow-hidden bg-surface-muted border border-line shadow-soft mb-4">
                                        <Image
                                            src={project.image}
                                            alt={`${project.title} — ${project.category}`}
                                            fill
                                            priority={idx === 0}
                                            sizes="(max-width: 768px) 100vw, 33vw"
                                            className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                                        />
                                        <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-[10px] font-semibold bg-white/95 text-forest border border-line shadow-sm">
                                            {project.projectType}
                                        </span>
                                    </div>

                                    <p className="text-xs text-ink-muted mb-1">
                                        {project.category} · {SITE_CONFIG.name}
                                    </p>
                                    <h3 className="font-heading text-lg sm:text-xl font-medium text-forest group-hover:text-sage transition-colors">
                                        {project.title}
                                    </h3>
                                </Link>
                            ))}
                        </div>

                        <div className="mt-10 sm:mt-12 text-center">
                            <Link
                                href="/portfolio"
                                className="inline-flex items-center justify-center px-7 py-2.5 rounded-full bg-[#CDE6B5] hover:bg-lime-brand text-forest text-xs sm:text-sm font-semibold transition-colors"
                            >
                                View all
                            </Link>
                        </div>
                    </div>
                </section>

                {/* ============================================================
                    7. ENGINEERING STANDARDS CAROUSEL (Exact Truvista Row Rhythm)
                       Zero fabricated client reviews or star ratings — 100% honest
                       Codiora Tech engineering commitments with prev/next arrows.
                ============================================================ */}
                <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-white">
                    <div className="max-w-7xl mx-auto">
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-12 items-end mb-11 sm:mb-14">
                            <div className="lg:col-span-7">
                                <h2 className="font-heading text-3xl sm:text-4xl lg:text-[2.85rem] font-medium tracking-[-0.025em] leading-[1.12] text-forest">
                                    <span className="inline-block text-xs sm:text-sm font-normal text-ink-muted tracking-normal align-middle mr-4 sm:mr-7">
                                        Our Standards
                                    </span>
                                    Commitments That Speak Through Code
                                </h2>
                            </div>
                            <div className="lg:col-span-5">
                                <p className="text-sm sm:text-[15px] text-ink-muted leading-relaxed">
                                    How our engineering practices keep software delivery transparent, maintainable, and aligned with real business needs.
                                </p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                            {visibleStandards.map((card) => {
                                const Icon =
                                    card.iconKey === 'shield'
                                        ? ShieldCheck
                                        : SERVICE_ICONS[card.iconKey] || Code2;

                                return (
                                    <div
                                        key={card.step}
                                        className="rounded-[22px] bg-[#F4F5F2] border border-line p-6 sm:p-7 flex flex-col justify-between min-h-[250px] transition-colors hover:bg-white hover:border-forest/20 hover:shadow-soft"
                                    >
                                        <div>
                                            {/* Clean numbered indicator row */}
                                            <div className="flex items-center justify-between gap-2 mb-5">
                                                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-sage">
                                                    <span className="w-1.5 h-1.5 rounded-full bg-sage" aria-hidden="true" />
                                                    {card.tag}
                                                </span>
                                                <span className="font-mono text-[11px] text-ink-muted">
                                                    {card.step} / 04
                                                </span>
                                            </div>

                                            <p className="text-sm text-ink-secondary leading-relaxed">
                                                &ldquo;{card.statement}&rdquo;
                                            </p>
                                        </div>

                                        <div className="mt-7 pt-4 border-t border-line flex items-center gap-3">
                                            {card.useFounderPhoto ? (
                                                <div className="relative w-10 h-10 rounded-full overflow-hidden border border-line bg-white shrink-0">
                                                    <Image
                                                        src={SITE_CONFIG.founder.photo}
                                                        alt={SITE_CONFIG.founder.name}
                                                        fill
                                                        sizes="40px"
                                                        className="object-cover object-top"
                                                    />
                                                </div>
                                            ) : (
                                                <div className="w-10 h-10 rounded-full bg-[#E3EEDB] border border-[#CFE0C3] text-forest flex items-center justify-center shrink-0">
                                                    <Icon className="w-4 h-4" aria-hidden="true" />
                                                </div>
                                            )}

                                            <div className="min-w-0">
                                                <p className="font-heading text-xs sm:text-sm font-semibold text-forest truncate">
                                                    {card.owner}
                                                </p>
                                                <p className="text-[11px] text-ink-muted truncate">
                                                    {card.role}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        {/* Circular Prev / Next Carousel Arrows matching Truvista reference */}
                        <div className="mt-7 flex items-center justify-end gap-2.5">
                            <button
                                type="button"
                                onClick={handlePrevStandard}
                                aria-label="Show previous engineering standard"
                                className="w-10 h-10 rounded-full border border-line bg-white hover:bg-surface-muted text-forest flex items-center justify-center transition-colors"
                            >
                                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                            </button>
                            <button
                                type="button"
                                onClick={handleNextStandard}
                                aria-label="Show next engineering standard"
                                className="w-10 h-10 rounded-full bg-forest hover:bg-sage text-white flex items-center justify-center transition-colors shadow-soft"
                            >
                                <ArrowRight className="w-4 h-4" aria-hidden="true" />
                            </button>
                        </div>
                    </div>
                </section>

                {/* ============================================================
                    8. BLOG — INSIGHTS & UPDATES (Verified Articles from lib/insights.js)
                ============================================================ */}
                <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-[#FAFBF8] border-t border-line">
                    <div className="max-w-7xl mx-auto">
                        <div className="text-center max-w-2xl mx-auto mb-11 sm:mb-14">
                            <h2 className="font-heading text-3xl sm:text-4xl lg:text-[2.85rem] font-medium tracking-[-0.025em] leading-[1.12] text-forest">
                                <span className="inline-block text-xs sm:text-sm font-normal text-ink-muted tracking-normal align-middle mr-3.5 sm:mr-4">
                                    Blog
                                </span>
                                Insights &amp; Updates
                            </h2>
                            <p className="mt-4 text-sm sm:text-[15px] text-ink-muted leading-relaxed">
                                Explore engineering articles, architecture notes, and practical software guides written by the Codiora Tech team.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
                            {recentInsights.map((article, idx) => (
                                <Link
                                    key={article.slug}
                                    href={`/blog/${article.slug}`}
                                    className="group flex flex-col justify-between"
                                >
                                    <div className="mb-4">
                                        <div className="inline-flex items-center gap-1.5 text-xs text-ink-muted mb-2.5">
                                            <Calendar className="w-3.5 h-3.5 text-sage" aria-hidden="true" />
                                            <time dateTime={article.datePublished}>
                                                {article.dateLabel}
                                            </time>
                                        </div>

                                        <h3 className="font-heading text-lg sm:text-xl font-medium tracking-[-0.015em] leading-snug text-forest group-hover:text-sage transition-colors line-clamp-2 mb-2">
                                            {article.title}
                                        </h3>

                                        <p className="text-xs sm:text-sm text-ink-muted leading-relaxed line-clamp-2">
                                            {article.excerpt}
                                        </p>
                                    </div>

                                    <InsightEditorialThumb article={article} featured={idx === 0} />
                                </Link>
                            ))}
                        </div>

                        <div className="mt-10 sm:mt-12 text-center">
                            <Link
                                href="/blog"
                                className="inline-flex items-center justify-center px-7 py-2.5 rounded-full bg-[#CDE6B5] hover:bg-lime-brand text-forest text-xs sm:text-sm font-semibold transition-colors"
                            >
                                View all
                            </Link>
                        </div>
                    </div>
                </section>

                {/* ============================================================
                    9. FULL-WIDTH SOFT-SAGE ENGAGEMENT CTA (Flush Above Footer)
                ============================================================ */}
                <CtaSection
                    eyebrow="Start a Project"
                    title="Have an idea worth building?"
                    description="Let's turn your next big idea into a reliable digital product—engineered cleanly for software, AI, automation, and cloud scale."
                    primaryLabel="Get Free Consultation"
                    primaryHref="/contact"
                    secondaryLabel="Explore Our Work"
                    secondaryHref="/portfolio"
                />
            </div>
        </>
    );
}
