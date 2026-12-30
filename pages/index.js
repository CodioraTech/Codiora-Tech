import { useState, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';
import {
    ArrowDown,
    ArrowLeft,
    ArrowRight,
    Calendar,
    Check,
    CheckCircle2,
    ChevronDown,
    Cloud,
    Code2,
    Cpu,
    Plus,
    Rocket,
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

const HERO_AVATARS = [
    { src: '/images/avatars/avatar-1.webp', alt: 'Codiora Tech software engineer' },
    { src: '/images/avatars/avatar-2.webp', alt: 'Codiora Tech AI engineer' },
    { src: '/images/avatars/avatar-3.webp', alt: 'Codiora Tech cloud architect' },
];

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
        label: 'Core Engineering Practices',
    },
    {
        value: '08',
        label: 'Structured Delivery Stages',
    },
    {
        value: '100%',
        label: 'Client Source Code Ownership',
    },
];

const WHY_ITEMS = [
    {
        title: 'Tailored Solutions',
        description:
            'We do not believe in one-size-fits-all templates. Every software platform, API, and AI workflow is customized around your unique business goals, workflows, and technical challenges.',
    },
    {
        title: 'Scalable & Future-Ready',
        description:
            'Built on proven open-source foundations—React, Next.js, Node.js, Python, PostgreSQL, and Docker—so your digital systems evolve cleanly without vendor lock-in.',
    },
    {
        title: 'Client-Centric Approach',
        description:
            'Direct collaboration with the engineers architecting your software, backed by written technical specs, transparent milestones, and live staging walkthroughs.',
    },
    {
        title: 'Security & Compliance First',
        description:
            'Strict input validation, rate limiting, secret hygiene, responsive ergonomics, and WCAG-conscious accessibility are engineered in from day one.',
    },
];

const ENGINEERING_STANDARDS = [
    {
        step: '01',
        tag: 'Architecture & Maintainability',
        statement:
            'Every platform starts with clean data models, modular interfaces, and readable codebases—so your internal engineers can extend the system cleanly long after launch.',
        owner: 'Software Engineering Practice',
        role: 'Full-Stack & SaaS Systems',
        avatar: '/images/avatars/avatar-1.webp',
    },
    {
        step: '02',
        tag: 'Grounded AI & Automation',
        statement:
            'We apply LLMs, RAG retrieval pipelines, and intelligent agents where they create genuine operational leverage—paired with validation, fallbacks, and human oversight.',
        owner: 'Applied AI Practice',
        role: 'LLM & Workflow Engineering',
        avatar: '/images/avatars/avatar-2.webp',
    },
    {
        step: '03',
        tag: 'Direct Engineering Oversight',
        statement:
            'You collaborate directly with the technical leads making architectural decisions—backed by written engineering specs, staging links, and transparent sprint delivery.',
        owner: SITE_CONFIG.founder.name,
        role: `${SITE_CONFIG.founder.role} · ${SITE_CONFIG.name}`,
        avatar: SITE_CONFIG.founder.photo,
    },
    {
        step: '04',
        tag: 'Security & Full Code Ownership',
        statement:
            'Server-side validation, reproducible Docker deployments, security headers, and full repository ownership are built-in engineering defaults—never paid add-ons.',
        owner: 'Cloud & Delivery Practice',
        role: 'Infrastructure & Reliability',
        avatar: '/images/avatars/avatar-3.webp',
    },
];

const HOME_SERVICE_CARDS = {
    'software-development': {
        displayTitle: ['Software', 'Development'],
        shortSummary:
            'Custom web applications, SaaS platforms, and clean API backends engineered for reliability and long-term scale.',
    },
    'ai-engineering': {
        displayTitle: ['AI Engineering', 'Solutions'],
        shortSummary:
            'Transform complex data and workflows into grounded LLM applications, RAG pipelines, and intelligent product features.',
    },
    'ai-automation': {
        displayTitle: ['AI & Business', 'Automation'],
        shortSummary:
            'Intelligent agents, document processing, and connected API workflows that remove repetitive operational bottlenecks.',
    },
};

const INSIGHT_CARD_META = {
    'advanced-rag': {
        thumb: '/images/editorial/blog-rag-ai.jpg',
        shortTitle: 'Practical RAG Pipelines',
        shortSummary:
            'How hybrid retrieval, structured metadata, and clear guardrails make AI software dependable.',
    },
    'scaling-websockets': {
        thumb: '/images/editorial/blog-cloud-systems.jpg',
        shortTitle: 'Scaling Real-Time Cloud',
        shortSummary:
            'Key patterns for high-concurrency WebSockets, Redis pub/sub fan-out, and resilient connections.',
    },
    'redux-vs-zustand': {
        thumb: '/images/editorial/blog-modern-react.jpg',
        shortTitle: 'Choosing Modern React State',
        shortSummary:
            'Keep Next.js interfaces fast and maintainable by separating server state from lightweight stores.',
    },
};

function InsightMagneticPhoto({ src, alt, showRestingPill, onHoverChange }) {
    const containerRef = useRef(null);
    const prefersReducedMotion = useReducedMotion();
    const [hovered, setHovered] = useState(false);

    const rawX = useMotionValue(0);
    const rawY = useMotionValue(0);
    const smoothX = useSpring(rawX, { stiffness: 280, damping: 24, mass: 0.45 });
    const smoothY = useSpring(rawY, { stiffness: 280, damping: 24, mass: 0.45 });

    const updatePointer = (event) => {
        const el = containerRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const padX = 64;
        const padY = 30;
        const clampedX = Math.max(padX, Math.min(rect.width - padX, event.clientX - rect.left));
        const clampedY = Math.max(padY, Math.min(rect.height - padY, event.clientY - rect.top));
        rawX.set(clampedX);
        rawY.set(clampedY);
    };

    const handleMouseEnter = (event) => {
        const el = containerRef.current;
        if (el) {
            const rect = el.getBoundingClientRect();
            const clampedX = Math.max(64, Math.min(rect.width - 64, event.clientX - rect.left));
            const clampedY = Math.max(30, Math.min(rect.height - 30, event.clientY - rect.top));
            rawX.jump(clampedX);
            rawY.jump(clampedY);
        }
        setHovered(true);
        if (onHoverChange) onHoverChange(true);
    };

    const handleMouseMove = (event) => {
        if (prefersReducedMotion) return;
        updatePointer(event);
    };

    const handleMouseLeave = () => {
        setHovered(false);
        if (onHoverChange) onHoverChange(false);
    };

    return (
        <div
            ref={containerRef}
            onMouseEnter={handleMouseEnter}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="relative aspect-[16/10] w-full rounded-[20px] overflow-hidden border border-line bg-surface-muted shadow-soft"
        >
            <Image
                src={src}
                alt={alt}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-forest/15 group-hover:bg-forest/30 transition-colors duration-300" />

            {/* Desktop cursor-following Read More pill */}
            {!prefersReducedMotion && (
                <motion.span
                    aria-hidden="true"
                    style={{
                        x: smoothX,
                        y: smoothY,
                        translateX: '-50%',
                        translateY: '-50%',
                    }}
                    initial={false}
                    animate={{
                        opacity: hovered ? 1 : 0,
                        scale: hovered ? 1 : 0.82,
                    }}
                    transition={{ duration: 0.18, ease: 'easeOut' }}
                    className="hidden sm:inline-flex pointer-events-none absolute left-0 top-0 z-20 items-center justify-center px-5 py-2 rounded-full bg-white text-forest text-xs font-semibold shadow-elevated whitespace-nowrap"
                >
                    Read More
                </motion.span>
            )}

            {/* Static fallback for touch devices, reduced-motion, or resting featured card */}
            <div
                className={`absolute inset-0 z-10 flex items-center justify-center pointer-events-none transition-opacity duration-200 ${
                    hovered && !prefersReducedMotion
                        ? 'sm:opacity-0'
                        : showRestingPill
                        ? 'opacity-100'
                        : 'opacity-100 sm:opacity-0'
                }`}
            >
                <span className="inline-flex items-center justify-center px-5 py-2 rounded-full bg-white/95 text-forest text-xs font-semibold shadow-card">
                    Read More
                </span>
            </div>
        </div>
    );
}

export default function Home() {
    const featuredServices = getCoreServices().slice(0, 3);
    const showcaseProjects = portfolioProjects.slice(0, 3);
    const recentInsights = insightsList.slice(0, 3);

    const [openWhy, setOpenWhy] = useState(0);
    const [activeServiceIdx, setActiveServiceIdx] = useState(1);
    const [standardsOffset, setStandardsOffset] = useState(0);
    const [hoveredBlogSlug, setHoveredBlogSlug] = useState(null);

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
                description="From custom software to intelligent AI systems, Codiora Tech delivers scalable software development, AI engineering, business automation, and cloud infrastructure."
                canonicalPath="/"
            />

            <div className="bg-white text-forest">
                {/* ============================================================
                    1. FRAMED SOFT-SAGE EDITORIAL HERO (Exact Reference Match)
                ============================================================ */}
                <section className="bg-white sm:pt-3 sm:px-4 lg:px-6 pb-3">
                    <div className="max-w-[1380px] mx-auto">
                        <div className="relative overflow-hidden rounded-b-[28px] sm:rounded-[32px] min-h-[590px] sm:min-h-[650px] lg:min-h-[710px] flex flex-col justify-between pt-24 sm:pt-28 pb-9 sm:pb-12 lg:pb-16 px-5 sm:px-10 lg:px-14 text-white bg-gradient-to-br from-[#61735F] via-[#7E9279] to-[#C6DAC0] shadow-card">
                            {/* Soft sunlit atmospheric diffusion matching reference */}
                            <div
                                className="absolute -bottom-24 -right-20 w-[480px] h-[480px] rounded-full bg-[#E3F2D6]/55 blur-3xl pointer-events-none"
                                aria-hidden="true"
                            />
                            <div
                                className="absolute -top-28 -left-24 w-[420px] h-[420px] rounded-full bg-[#3C4E3C]/50 blur-3xl pointer-events-none"
                                aria-hidden="true"
                            />

                            {/* Upper Row: Clean airy left space + Right-aligned pitch & twin pills */}
                            <div className="relative z-10 flex justify-start lg:justify-end pt-4 sm:pt-8 lg:pr-10">
                                <div className="max-w-[360px]">
                                    <p className="text-sm sm:text-[15px] text-white/95 leading-[1.6] font-normal">
                                        From custom software to intelligent AI integration, our engineering team delivers reliable digital solutions that evolve with your business needs.
                                    </p>

                                    <div className="mt-6 flex flex-wrap items-center gap-3">
                                        <Link
                                            href="/contact"
                                            className="inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-[#D5E8C7] hover:bg-lime-brand text-forest text-xs sm:text-sm font-semibold transition-colors shadow-soft"
                                        >
                                            Get Started
                                        </Link>
                                        <Link
                                            href="/services"
                                            className="inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-forest/15 hover:bg-forest/30 text-white border border-white/60 backdrop-blur-sm text-xs sm:text-sm font-medium transition-colors"
                                        >
                                            Learn More
                                        </Link>
                                    </div>
                                </div>
                            </div>

                            {/* Lower Row: Monumental Headline + Inline Arrow + Portrait Avatars + Scroll Circle */}
                            <div className="relative z-10 mt-10 sm:mt-16 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
                                {/* Mobile right-aligned scroll circle */}
                                <div className="flex justify-end sm:hidden">
                                    <a
                                        href="#about-overview"
                                        aria-label="Scroll to About Codiora Tech"
                                        className="w-14 h-14 rounded-full border-2 border-white/80 bg-white/15 hover:bg-white/25 backdrop-blur-sm flex items-center justify-center text-white transition-all duration-300"
                                    >
                                        <ArrowDown className="w-5 h-5 stroke-[1.75]" aria-hidden="true" />
                                    </a>
                                </div>

                                <div className="max-w-3xl">
                                    <h1 className="font-heading text-[2.3rem] sm:text-[3.35rem] lg:text-[4.35rem] font-medium tracking-[-0.03em] leading-[1.06] text-white">
                                        Drive Growth with
                                        <br />
                                        Scalable, Smart AI
                                        <span className="mt-2 sm:mt-3 flex flex-wrap items-center gap-3 sm:gap-4">
                                            <ArrowRight
                                                className="w-8 h-8 sm:w-11 sm:h-11 lg:w-14 lg:h-14 text-white stroke-[1.75] shrink-0"
                                                aria-hidden="true"
                                            />
                                            <span>Solutions</span>
                                            {/* Real circular team avatars + black "+" circle matching Image 1 */}
                                            <span className="inline-flex items-center -space-x-2.5 ml-1">
                                                {HERO_AVATARS.map((avatar) => (
                                                    <span
                                                        key={avatar.src}
                                                        className="relative w-9 h-9 sm:w-11 sm:h-11 lg:w-12 lg:h-12 rounded-full overflow-hidden border-2 border-white bg-surface-muted shadow-soft shrink-0"
                                                    >
                                                        <Image
                                                            src={avatar.src}
                                                            alt={avatar.alt}
                                                            fill
                                                            priority
                                                            sizes="48px"
                                                            className="object-cover object-top"
                                                        />
                                                    </span>
                                                ))}
                                                <Link
                                                    href="/contact"
                                                    aria-label="Start a project with Codiora Tech"
                                                    className="relative w-9 h-9 sm:w-11 sm:h-11 lg:w-12 lg:h-12 rounded-full bg-[#0E1410] hover:bg-forest-muted text-white border-2 border-white flex items-center justify-center shadow-soft transition-transform hover:scale-105 shrink-0"
                                                >
                                                    <Plus className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2]" aria-hidden="true" />
                                                </Link>
                                            </span>
                                        </span>
                                    </h1>
                                </div>

                                <a
                                    href="#about-overview"
                                    aria-label="Scroll to About Codiora Tech"
                                    className="hidden sm:flex sm:w-20 sm:h-20 lg:w-24 lg:h-24 rounded-full border-2 border-white/80 bg-white/15 hover:bg-white/25 backdrop-blur-sm items-center justify-center text-white transition-all duration-300 shrink-0 group lg:mr-6"
                                >
                                    <ArrowDown
                                        className="w-6 h-6 lg:w-7 lg:h-7 stroke-[1.75] transition-transform duration-300 group-hover:translate-y-1"
                                        aria-hidden="true"
                                    />
                                </a>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ============================================================
                    2. CORE TECHNOLOGY STRIP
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
                    3. ABOUT US — EXACT LAYERED PORTRAIT UI + MONUMENTAL NUMBERS
                ============================================================ */}
                <section id="about-overview" className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-white">
                    <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-center">
                        {/* Left Editorial Copy matching Image 2 */}
                        <div className="lg:col-span-6">
                            <h2 className="font-heading text-[2.15rem] sm:text-[2.95rem] lg:text-[3.35rem] font-medium tracking-[-0.03em] leading-[1.12] text-[#0D1410]">
                                <span className="inline-block text-xs sm:text-[15px] font-normal text-ink-muted tracking-normal align-middle mr-6 sm:mr-14">
                                    About Us
                                </span>
                                Driven by Innovation. Powered by People.
                            </h2>

                            <p className="mt-6 text-sm sm:text-[15px] text-ink-muted leading-[1.7] max-w-lg">
                                Combining hands-on expertise in custom software, applied AI, and scalable cloud architecture, we empower ambitious businesses to adapt to changing technologies, automate operations, and build resilient digital products.
                            </p>

                            <div className="mt-8">
                                <Link
                                    href="/about"
                                    className="inline-flex items-center justify-center px-7 py-3 rounded-full bg-[#D5E8C7] hover:bg-lime-brand text-forest text-xs sm:text-sm font-semibold transition-colors"
                                >
                                    Learn More
                                </Link>
                            </div>
                        </div>

                        {/* Right Portrait Card with Exact Layered Floating UI (Image 2 Match) */}
                        <div className="lg:col-span-6">
                            <div className="relative max-w-[500px] mx-auto lg:ml-auto lg:mr-0 sm:pl-16 pt-2">
                                {/* Main Seamless Sage-Backdrop Studio Portrait Card */}
                                <div className="relative aspect-[1/1.02] w-full rounded-[28px] overflow-hidden bg-[#CFE5C0] shadow-soft">
                                    <Image
                                        src="/images/editorial/about-portrait.jpg"
                                        alt="Software architecture specialist representing Codiora Tech's engineering team"
                                        fill
                                        priority
                                        sizes="(max-width: 640px) 92vw, (max-width: 1024px) 55vw, 440px"
                                        className="object-cover object-top"
                                    />

                                    {/* 3 Overlapping Angled White Capability Pills over Lower Chest (Exact Image 2 Detail) */}
                                    <div
                                        className="absolute inset-x-3 bottom-5 sm:bottom-7 z-20 flex flex-col items-center pointer-events-none select-none"
                                        aria-hidden="true"
                                    >
                                        <span className="px-4 sm:px-5 py-1.5 sm:py-2 rounded-full bg-white text-[#17221B] text-[11px] sm:text-xs font-medium shadow-card border border-line/70 -rotate-1 z-30">
                                            AI Engineering
                                        </span>
                                        <span className="mt-0.5 px-4 sm:px-5 py-1.5 sm:py-2 rounded-full bg-white text-[#17221B] text-[11px] sm:text-xs font-medium shadow-card border border-line/70 -rotate-3 z-20">
                                            Software Architecture
                                        </span>
                                        <span className="mt-0.5 px-4 sm:px-5 py-1.5 sm:py-2 rounded-full bg-white text-[#17221B] text-[11px] sm:text-xs font-medium shadow-card border border-line/70 rotate-3 z-10">
                                            Cloud &amp; Automation
                                        </span>
                                    </div>
                                </div>

                                {/* Top-Left Floating "Growth" Pill Overlapping Card Border */}
                                <div className="absolute top-6 left-3 sm:left-8 z-30 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-forest text-xs font-medium shadow-elevated border border-line/80">
                                    <Rocket className="w-3.5 h-3.5 text-forest" aria-hidden="true" />
                                    <span>Growth</span>
                                </div>

                                {/* Tilted Floating Card Overlapping Left Edge of Portrait (Desktop & Tablet) */}
                                <div className="hidden sm:block absolute top-[26%] left-0 z-30 w-[196px] -rotate-2 rounded-[20px] bg-white/95 backdrop-blur-md border border-line p-4 shadow-elevated">
                                    {/* 5 Crisp Emerald Capability Check Tiles matching Image 2's Top Bar */}
                                    <div className="grid grid-cols-5 gap-1 mb-3.5" aria-hidden="true">
                                        {[0, 1, 2, 3, 4].map((tile) => (
                                            <span
                                                key={tile}
                                                className="h-6 rounded-[4px] bg-[#00B67A] text-white flex items-center justify-center"
                                            >
                                                <Check className="w-3.5 h-3.5 stroke-[3]" />
                                            </span>
                                        ))}
                                    </div>

                                    {/* Overlapping Team Avatars + Black "+" Circle */}
                                    <div className="flex items-center -space-x-2 mb-3.5">
                                        {HERO_AVATARS.map((avatar) => (
                                            <span
                                                key={`card-${avatar.src}`}
                                                className="relative w-8 h-8 rounded-full overflow-hidden border-2 border-white bg-surface-muted shrink-0"
                                            >
                                                <Image
                                                    src={avatar.src}
                                                    alt=""
                                                    fill
                                                    sizes="32px"
                                                    className="object-cover object-top"
                                                />
                                            </span>
                                        ))}
                                        <span
                                            className="relative w-8 h-8 rounded-full bg-[#0E1410] text-white border-2 border-white flex items-center justify-center shrink-0"
                                            aria-hidden="true"
                                        >
                                            <Plus className="w-3.5 h-3.5" />
                                        </span>
                                    </div>

                                    {/* Clean Verified Engineering Footer */}
                                    <div className="pt-2.5 border-t border-line flex items-center justify-between gap-2 text-[11px]">
                                        <div className="flex items-center gap-1.5 min-w-0">
                                            <ShieldCheck className="w-3.5 h-3.5 text-sage shrink-0" aria-hidden="true" />
                                            <span className="font-bold text-forest">100%</span>
                                            <span className="text-ink-muted truncate">Code Owned</span>
                                        </div>
                                        <CheckCircle2 className="w-3.5 h-3.5 text-[#00B67A] shrink-0" aria-hidden="true" />
                                    </div>
                                </div>

                                {/* Compact Mobile Floating Card (Zero overflow on 320px–639px) */}
                                <div className="sm:hidden absolute top-16 left-3 z-30 rounded-2xl bg-white/95 backdrop-blur-md border border-line px-3 py-2.5 shadow-elevated max-w-[152px]">
                                    <div className="grid grid-cols-5 gap-1 mb-2" aria-hidden="true">
                                        {[0, 1, 2, 3, 4].map((tile) => (
                                            <span
                                                key={`mob-${tile}`}
                                                className="h-4 rounded-[3px] bg-[#00B67A] text-white flex items-center justify-center"
                                            >
                                                <Check className="w-2.5 h-2.5 stroke-[3]" />
                                            </span>
                                        ))}
                                    </div>
                                    <div className="flex items-center -space-x-1.5 mb-2">
                                        {HERO_AVATARS.map((avatar) => (
                                            <span
                                                key={`mob-av-${avatar.src}`}
                                                className="relative w-6 h-6 rounded-full overflow-hidden border border-white bg-surface-muted shrink-0"
                                            >
                                                <Image
                                                    src={avatar.src}
                                                    alt=""
                                                    fill
                                                    sizes="24px"
                                                    className="object-cover object-top"
                                                />
                                            </span>
                                        ))}
                                        <span
                                            className="relative w-6 h-6 rounded-full bg-[#0E1410] text-white border border-white flex items-center justify-center shrink-0"
                                            aria-hidden="true"
                                        >
                                            <Plus className="w-3 h-3" />
                                        </span>
                                    </div>
                                    <p className="text-[10px] font-semibold text-forest flex items-center gap-1">
                                        <CheckCircle2 className="w-3 h-3 text-[#00B67A] shrink-0" aria-hidden="true" />
                                        <span>100% Code Owned</span>
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Monumental 3-Column Display Numbers (Matching Image 2's Bold Scale!) */}
                    <div className="max-w-7xl mx-auto mt-16 sm:mt-24 pt-12 sm:pt-16 border-t border-line">
                        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-line">
                            {HIGHLIGHTS.map((item, idx) => (
                                <div
                                    key={item.label}
                                    className={`py-7 md:py-4 ${
                                        idx === 0
                                            ? 'md:pr-12'
                                            : idx === 1
                                            ? 'md:px-12'
                                            : 'md:pl-12'
                                    }`}
                                >
                                    <div className="font-heading text-[4rem] sm:text-[5rem] lg:text-[5.75rem] xl:text-[6.5rem] font-medium tracking-[-0.04em] leading-[0.95] text-[#0B120E]">
                                        {item.value}
                                    </div>
                                    <p className="mt-4 text-sm sm:text-base text-ink-muted font-normal">
                                        {item.label}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ============================================================
                    4. SERVICES — EXACT 3-CARD FORMAT (View all -> All Services)
                ============================================================ */}
                <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-white border-t border-line/70">
                    <div className="max-w-7xl mx-auto">
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center mb-12 sm:mb-16">
                            <div className="lg:col-span-6">
                                <h2 className="font-heading text-[2.2rem] sm:text-[3rem] lg:text-[3.35rem] font-medium tracking-[-0.03em] leading-[1.12] text-[#0D1410]">
                                    <span className="inline-block text-xs sm:text-[15px] font-normal text-ink-muted tracking-normal align-middle mr-6 sm:mr-12">
                                        Service
                                    </span>
                                    Solutions Built
                                    <br />
                                    to Accelerate Your
                                    <br />
                                    Growth
                                </h2>
                            </div>
                            <div className="lg:col-span-6 lg:flex lg:justify-end">
                                <p className="text-sm sm:text-[15px] text-ink-muted leading-[1.68] max-w-md">
                                    Combining deep expertise in custom software, applied AI engineering, and scalable cloud systems, we empower businesses to adapt faster, automate operations, and grow cleanly.
                                </p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {featuredServices.map((service, idx) => {
                                const Icon = SERVICE_ICONS[service.iconKey] || Code2;
                                const isHighlighted = activeServiceIdx === idx;
                                const cardCopy = HOME_SERVICE_CARDS[service.slug];

                                return (
                                    <Link
                                        key={service.slug}
                                        href={`/services/${service.slug}`}
                                        onMouseEnter={() => setActiveServiceIdx(idx)}
                                        className={`group rounded-[24px] p-7 sm:p-9 lg:p-10 transition-all duration-300 flex flex-col justify-between min-h-[340px] sm:min-h-[410px] ${
                                            isHighlighted
                                                ? 'bg-[#F7FAF4] border-2 border-[#CED8CB] shadow-[0_18px_40px_-20px_rgba(23,34,27,0.14)]'
                                                : 'bg-[#FAFAFA] border border-[#EFF1EE] hover:bg-[#F7FAF4] hover:border-[#CED8CB] hover:shadow-[0_18px_40px_-20px_rgba(23,34,27,0.12)]'
                                        }`}
                                    >
                                        <div>
                                            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#9BB08E] text-white flex items-center justify-center mb-14 sm:mb-20 transition-transform duration-300 group-hover:scale-105">
                                                <Icon className="w-6 h-6" aria-hidden="true" />
                                            </div>

                                            <h3 className="font-heading text-2xl sm:text-[1.85rem] font-medium tracking-[-0.025em] leading-[1.18] text-[#0D1410] mb-4">
                                                {cardCopy ? (
                                                    <>
                                                        {cardCopy.displayTitle[0]}
                                                        <br />
                                                        {cardCopy.displayTitle[1]}
                                                    </>
                                                ) : (
                                                    service.title
                                                )}
                                            </h3>

                                            <p className="text-sm text-ink-muted leading-[1.62] max-w-[320px]">
                                                {cardCopy ? cardCopy.shortSummary : service.summary}
                                            </p>
                                        </div>

                                        <div className="mt-8 pt-2 inline-flex items-center gap-3.5 text-sm font-medium text-[#0D1410]">
                                            <span className="w-10 h-10 rounded-full bg-[#0A0F0C] text-white inline-flex items-center justify-center transition-transform duration-200 group-hover:scale-105 group-hover:bg-sage">
                                                <Plus className="w-4 h-4 stroke-[2]" aria-hidden="true" />
                                            </span>
                                            <span>Read More</span>
                                        </div>
                                    </Link>
                                );
                            })}
                        </div>

                        <div className="mt-9 sm:mt-11">
                            <Link
                                href="/services"
                                className="inline-flex items-center justify-center px-8 py-3 rounded-full bg-[#D5E8C7] hover:bg-lime-brand text-forest text-sm font-medium transition-colors"
                            >
                                View all
                            </Link>
                        </div>
                    </div>
                </section>

                {/* ============================================================
                    5. WHY CHOOSE US — EDITORIAL TEAM PHOTO + HAIRLINE ACCORDION
                ============================================================ */}
                <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-white">
                    <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
                        {/* Left/Top Real Team Collaboration Photo + Soft-Sage Button */}
                        <div className="lg:col-span-6">
                            <div className="relative aspect-[4/3.1] w-full rounded-[24px] overflow-hidden border border-line bg-surface-muted shadow-soft">
                                <Image
                                    src="/images/editorial/why-team.jpg"
                                    alt="Codiora Tech engineers collaborating on software architecture and AI systems"
                                    fill
                                    sizes="(max-width: 1024px) 100vw, 50vw"
                                    className="object-cover"
                                />
                            </div>

                            <div className="mt-6">
                                <Link
                                    href="/process"
                                    className="inline-flex items-center justify-center px-7 py-2.5 rounded-full bg-[#D5E8C7] hover:bg-lime-brand text-forest text-xs sm:text-sm font-semibold transition-colors"
                                >
                                    Our Process
                                </Link>
                            </div>
                        </div>

                        {/* Right/Bottom Editorial Heading + Hairline Accordion */}
                        <div className="lg:col-span-6 lg:pt-2">
                            <h2 className="font-heading text-3xl sm:text-4xl lg:text-[2.85rem] font-medium tracking-[-0.025em] leading-[1.12] text-[#0D1410] mb-8 sm:mb-10">
                                <span className="inline-block text-xs sm:text-sm font-normal text-ink-muted tracking-normal align-middle mr-4 sm:mr-7">
                                    Why Choose Us
                                </span>
                                Built on Trust, Driven by Results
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
                            <h2 className="font-heading text-3xl sm:text-4xl lg:text-[2.85rem] font-medium tracking-[-0.025em] leading-[1.12] text-[#0D1410]">
                                <span className="inline-block text-xs sm:text-sm font-normal text-ink-muted tracking-normal align-middle mr-3.5 sm:mr-4">
                                    Work Showcase
                                </span>
                                Case Studies &amp; Engineering Showcases
                            </h2>
                            <p className="mt-4 text-sm sm:text-[15px] text-ink-muted leading-relaxed">
                                We build digital products designed for clarity and reliability. Explore selected internal prototypes and software showcases.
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
                                className="inline-flex items-center justify-center px-7 py-2.5 rounded-full bg-[#D5E8C7] hover:bg-lime-brand text-forest text-xs sm:text-sm font-semibold transition-colors"
                            >
                                View all
                            </Link>
                        </div>
                    </div>
                </section>

                {/* ============================================================
                    7. OUR STANDARDS CAROUSEL (Honest Practice Commitments)
                ============================================================ */}
                <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-white">
                    <div className="max-w-7xl mx-auto">
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-12 items-end mb-11 sm:mb-14">
                            <div className="lg:col-span-7">
                                <h2 className="font-heading text-3xl sm:text-4xl lg:text-[2.85rem] font-medium tracking-[-0.025em] leading-[1.12] text-[#0D1410]">
                                    <span className="inline-block text-xs sm:text-sm font-normal text-ink-muted tracking-normal align-middle mr-4 sm:mr-7">
                                        Our Standards
                                    </span>
                                    Standards That Speak Through Code
                                </h2>
                            </div>
                            <div className="lg:col-span-5">
                                <p className="text-sm sm:text-[15px] text-ink-muted leading-relaxed">
                                    How our engineering practices keep modern software delivery transparent, scalable, and aligned with business outcomes.
                                </p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                            {visibleStandards.map((card) => (
                                <div
                                    key={card.step}
                                    className="rounded-[22px] bg-[#F4F5F2] border border-line p-6 sm:p-7 flex flex-col justify-between min-h-[250px] transition-colors hover:bg-white hover:border-forest/20 hover:shadow-soft"
                                >
                                    <div>
                                        <div className="flex items-center justify-between gap-2 mb-5">
                                            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-sage">
                                                <span className="w-1.5 h-1.5 rounded-full bg-[#00B67A]" aria-hidden="true" />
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
                                        <div className="relative w-10 h-10 rounded-full overflow-hidden border border-line bg-white shrink-0">
                                            <Image
                                                src={card.avatar}
                                                alt={card.owner}
                                                fill
                                                sizes="40px"
                                                className="object-cover object-top"
                                            />
                                        </div>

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
                            ))}
                        </div>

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
                    8. BLOG — INSIGHTS & UPDATES (Clean Copy + Cursor-Following Pill)
                ============================================================ */}
                <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-[#FAFBF8] border-t border-line">
                    <div className="max-w-7xl mx-auto">
                        <div className="text-center max-w-xl mx-auto mb-12 sm:mb-16">
                            <h2 className="font-heading text-3xl sm:text-4xl lg:text-[3rem] font-medium tracking-[-0.025em] leading-[1.12] text-[#0D1410]">
                                <span className="inline-block text-xs sm:text-sm font-normal text-ink-muted tracking-normal align-middle mr-3.5 sm:mr-4">
                                    Blog
                                </span>
                                Insights &amp; Updates
                            </h2>
                            <p className="mt-4 text-sm sm:text-[15px] text-ink-muted leading-relaxed">
                                Explore engineering articles, architecture notes, and practical insights to help your digital products scale.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {recentInsights.map((article, idx) => {
                                const meta = INSIGHT_CARD_META[article.slug] || {
                                    thumb: '/images/editorial/blog-rag-ai.jpg',
                                    shortTitle: article.title,
                                    shortSummary: article.excerpt,
                                };

                                return (
                                    <Link
                                        key={article.slug}
                                        href={`/blog/${article.slug}`}
                                        className="group flex flex-col justify-between"
                                    >
                                        <div className="mb-5 space-y-2.5">
                                            <div className="inline-flex items-center gap-1.5 text-xs text-ink-muted">
                                                <Calendar className="w-3.5 h-3.5 text-sage" aria-hidden="true" />
                                                <time dateTime={article.datePublished}>
                                                    {article.dateLabel}
                                                </time>
                                            </div>

                                            <h3 className="font-heading text-lg sm:text-[1.25rem] font-medium tracking-[-0.02em] leading-snug text-[#0D1410] group-hover:text-sage transition-colors">
                                                {meta.shortTitle}
                                            </h3>

                                            <p className="text-xs sm:text-[13.5px] text-ink-muted leading-[1.6]">
                                                {meta.shortSummary}
                                            </p>
                                        </div>

                                        <InsightMagneticPhoto
                                            src={meta.thumb}
                                            alt={article.title}
                                            showRestingPill={hoveredBlogSlug === null && idx === 0}
                                            onHoverChange={(isOver) =>
                                                setHoveredBlogSlug((prev) =>
                                                    isOver
                                                        ? article.slug
                                                        : prev === article.slug
                                                        ? null
                                                        : prev
                                                )
                                            }
                                        />
                                    </Link>
                                );
                            })}
                        </div>

                        <div className="mt-11 sm:mt-14 text-center">
                            <Link
                                href="/blog"
                                className="inline-flex items-center justify-center px-8 py-3 rounded-full bg-[#D5E8C7] hover:bg-lime-brand text-forest text-sm font-medium transition-colors"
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
                    title="Ready to Take Your Business to the Next Level with Smart AI?"
                    description="Let's turn your next big idea into a reliable digital product—engineered cleanly across custom software, AI, automation, and cloud scale."
                    primaryLabel="Get Free Consultation"
                    primaryHref="/contact"
                    secondaryLabel="Explore Our Work"
                    secondaryHref="/portfolio"
                />
            </div>
        </>
    );
}
