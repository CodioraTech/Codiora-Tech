import { useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
    ArrowDown,
    ArrowRight,
    Calendar,
    Check,
    CheckCircle2,
    ChevronDown,
    ChevronLeft,
    ChevronRight,
    Cloud,
    Code2,
    Cpu,
    Layers,
    Plus,
    Rocket,
    ShieldCheck,
    Workflow,
} from 'lucide-react';
import SEO from '@/components/SEO';
import CtaSection from '@/components/ui/CtaSection';
import {
    AnimatedCounter,
    EDITORIAL_EASE,
    ParallaxLayer,
    ScrollReveal,
    StaggerContainer,
    StaggerItem,
} from '@/components/ui/MotionPrimitives';
import { getCoreServices } from '@/lib/services';
import { portfolioBySlug } from '@/lib/portfolio';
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
        target: 4,
        padZero: true,
        suffix: '',
        label: 'Core Engineering Practices',
    },
    {
        target: 8,
        padZero: true,
        suffix: '',
        label: 'Structured Delivery Stages',
    },
    {
        target: 100,
        padZero: false,
        suffix: '%',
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
            'Built on proven open-source foundations including React, Next.js, Node.js, Python, PostgreSQL, and Docker so your digital systems evolve cleanly without vendor lock-in.',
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
        statement:
            'Every platform starts with clean data models, modular architecture, and readable TypeScript or JavaScript, so your systems remain fast, maintainable, and ready to scale long after launch.',
        owner: 'Software Engineering',
        role: 'Full-Stack & SaaS Architecture',
        iconKey: 'code',
    },
    {
        step: '02',
        statement:
            'We integrate LLMs, RAG retrieval pipelines, and workflow agents where they genuinely remove bottlenecks, backed by strict schema validation, clear fallbacks, and transparent human oversight.',
        owner: 'Applied AI & Automation',
        role: 'Intelligent Systems & Workflows',
        iconKey: 'cpu',
    },
    {
        step: '03',
        statement:
            'Server-side input validation, rate limiting, reproducible Docker builds, security headers, and full source-code ownership are engineered as standard defaults across every production release.',
        owner: 'Cloud & DevOps',
        role: 'Infrastructure & Security Engineering',
        iconKey: 'cloud',
    },
    {
        step: '04',
        statement:
            'We pair thoughtful UI architecture with WCAG-conscious accessibility, zero-overflow mobile layouts, and automated smoke checks so every release feels crisp across every screen size.',
        owner: 'Product Design & QA',
        role: 'Interface Systems & Verification',
        iconKey: 'design',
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

/**
 * Shared animated metallic-sage rim highlight matching the glossy framed
 * middle-card hover effect from the Truvista Services & Standards references.
 */
function AnimatedRimOverlay({ layoutId, active, reducedMotion }) {
    if (!active) return null;

    return (
        <motion.div
            layoutId={reducedMotion ? undefined : layoutId}
            aria-hidden="true"
            transition={
                reducedMotion
                    ? { duration: 0.15 }
                    : { type: 'spring', stiffness: 310, damping: 28 }
            }
            className="pointer-events-none absolute -inset-[2px] rounded-[25px] p-[2px] bg-[linear-gradient(135deg,rgba(255,255,255,0.65)_0%,#C7D3C4_22%,#8F9F8B_50%,#EFF3EE_78%,#B7C4B4_100%)] shadow-[0_24px_46px_-24px_rgba(92,118,88,0.34)] z-0"
        >
            <div className="w-full h-full rounded-[23px] bg-gradient-to-b from-[#F5F9F2] via-[#F9FBF7] to-[#F4F8F1]" />
        </motion.div>
    );
}

export default function Home() {
    const prefersReducedMotion = useReducedMotion();
    const heroRef = useRef(null);
    const aboutRef = useRef(null);
    const featuredServices = getCoreServices().slice(0, 3);
    const showcaseProjects = ['naturae-skincare', 'freud-ai-wellness', 'caremade-telehealth']
        .map((slug) => portfolioBySlug[slug])
        .filter(Boolean);
    const recentInsights = insightsList.slice(0, 3);

    const [openWhy, setOpenWhy] = useState(0);
    const [activeServiceIdx, setActiveServiceIdx] = useState(1);
    const [activeWorkIdx, setActiveWorkIdx] = useState(null);
    const [activeStandardIdx, setActiveStandardIdx] = useState(1);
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
                description="From custom software to intelligent AI systems, Codiora Tech delivers scalable software development, AI engineering, business automation, and cloud infrastructure."
                canonicalPath="/"
            />

            <div className="bg-white text-forest">
                {/* ============================================================
                    1. FRAMED SOFT-SAGE EDITORIAL HERO (Subtle Parallax + Crisp Entrance)
                ============================================================ */}
                <section ref={heroRef} className="relative bg-white sm:pt-3 sm:px-4 lg:px-6 pb-3">
                    <div className="max-w-[1380px] mx-auto">
                        <div className="relative overflow-hidden rounded-b-[28px] sm:rounded-[32px] min-h-[590px] sm:min-h-[650px] lg:min-h-[710px] flex flex-col justify-between pt-24 sm:pt-28 pb-9 sm:pb-12 lg:pb-16 px-5 sm:px-10 lg:px-14 text-white bg-gradient-to-br from-[#61735F] via-[#7E9279] to-[#C6DAC0] shadow-card">
                            {/* Soft sunlit atmospheric diffusion with scroll-linked drift */}
                            <ParallaxLayer
                                targetRef={heroRef}
                                from={-20}
                                to={40}
                                className="absolute -bottom-24 -right-20 w-[480px] h-[480px] rounded-full bg-[#E3F2D6]/55 blur-3xl pointer-events-none"
                            />
                            <ParallaxLayer
                                targetRef={heroRef}
                                from={18}
                                to={-30}
                                className="absolute -top-28 -left-24 w-[420px] h-[420px] rounded-full bg-[#3C4E3C]/50 blur-3xl pointer-events-none"
                            />

                            {/* Upper Row: Clean airy left space + Right-aligned pitch & twin pills */}
                            <div className="relative z-10 flex justify-start lg:justify-end pt-4 sm:pt-8 lg:pr-10">
                                <motion.div
                                    initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.65, delay: 0.1, ease: EDITORIAL_EASE }}
                                    className="max-w-[360px]"
                                >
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
                                </motion.div>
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

                                <motion.div
                                    initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.7, ease: EDITORIAL_EASE }}
                                    className="max-w-3xl"
                                >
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
                                </motion.div>

                                <motion.a
                                    href="#about-overview"
                                    aria-label="Scroll to About Codiora Tech"
                                    initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ duration: 0.6, delay: 0.22, ease: EDITORIAL_EASE }}
                                    className="hidden sm:flex sm:w-20 sm:h-20 lg:w-24 lg:h-24 rounded-full border-2 border-white/80 bg-white/15 hover:bg-white/25 backdrop-blur-sm items-center justify-center text-white transition-all duration-300 shrink-0 group lg:mr-6"
                                >
                                    <ArrowDown
                                        className="w-6 h-6 lg:w-7 lg:h-7 stroke-[1.75] transition-transform duration-300 group-hover:translate-y-1"
                                        aria-hidden="true"
                                    />
                                </motion.a>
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
                    <StaggerContainer
                        stagger={0.05}
                        className="max-w-7xl mx-auto flex flex-wrap items-center justify-center sm:justify-between gap-x-6 sm:gap-x-8 gap-y-3"
                    >
                        {STACK_STRIP.map((tech) => (
                            <StaggerItem key={tech} y={12}>
                                <span className="font-heading text-sm sm:text-lg lg:text-xl font-bold tracking-[-0.02em] text-forest/75 hover:text-forest transition-colors select-none">
                                    {tech}
                                </span>
                            </StaggerItem>
                        ))}
                    </StaggerContainer>
                </section>

                {/* ============================================================
                    3. ABOUT US — LAYERED PORTRAIT PARALLAX + ANIMATED COUNTERS
                ============================================================ */}
                <section
                    ref={aboutRef}
                    id="about-overview"
                    className="relative py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-white"
                >
                    <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-center">
                        {/* Left Editorial Copy */}
                        <ScrollReveal y={26} className="lg:col-span-6">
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
                        </ScrollReveal>

                        {/* Right Portrait Card with Scroll-Linked Floating UI Parallax */}
                        <ScrollReveal y={24} scale={0.98} delay={0.08} className="lg:col-span-6">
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

                                    {/* 3 Overlapping Angled White Capability Pills with Staggered Scroll Entrance */}
                                    <StaggerContainer
                                        stagger={0.08}
                                        delayChildren={0.14}
                                        className="absolute inset-x-3 bottom-5 sm:bottom-7 z-20 flex flex-col items-center pointer-events-none select-none"
                                        aria-hidden="true"
                                    >
                                        <StaggerItem y={14} className="z-30">
                                            <span className="inline-block px-4 sm:px-5 py-1.5 sm:py-2 rounded-full bg-white text-[#17221B] text-[11px] sm:text-xs font-medium shadow-card border border-line/70 -rotate-1">
                                                AI Engineering
                                            </span>
                                        </StaggerItem>
                                        <StaggerItem y={14} className="mt-0.5 z-20">
                                            <span className="inline-block px-4 sm:px-5 py-1.5 sm:py-2 rounded-full bg-white text-[#17221B] text-[11px] sm:text-xs font-medium shadow-card border border-line/70 -rotate-3">
                                                Software Architecture
                                            </span>
                                        </StaggerItem>
                                        <StaggerItem y={14} className="mt-0.5 z-10">
                                            <span className="inline-block px-4 sm:px-5 py-1.5 sm:py-2 rounded-full bg-white text-[#17221B] text-[11px] sm:text-xs font-medium shadow-card border border-line/70 rotate-3">
                                                Cloud &amp; Automation
                                            </span>
                                        </StaggerItem>
                                    </StaggerContainer>
                                </div>

                                {/* Top-Left Floating "Growth" Pill with Gentle Scroll Parallax */}
                                <ParallaxLayer
                                    targetRef={aboutRef}
                                    from={16}
                                    to={-16}
                                    className="absolute top-6 left-3 sm:left-8 z-30"
                                >
                                    <div className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-forest text-xs font-medium shadow-elevated border border-line/80">
                                        <Rocket className="w-3.5 h-3.5 text-forest" aria-hidden="true" />
                                        <span>Growth</span>
                                    </div>
                                </ParallaxLayer>

                                {/* Tilted Floating Card Overlapping Left Edge with Subtle Scroll Parallax */}
                                <ParallaxLayer
                                    targetRef={aboutRef}
                                    from={24}
                                    to={-20}
                                    className="hidden sm:block absolute top-[26%] left-0 z-30"
                                >
                                    <div className="w-[196px] -rotate-2 rounded-[20px] bg-white/95 backdrop-blur-md border border-line p-4 shadow-elevated">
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

                                        <div className="pt-2.5 border-t border-line flex items-center justify-between gap-2 text-[11px]">
                                            <div className="flex items-center gap-1.5 min-w-0">
                                                <ShieldCheck className="w-3.5 h-3.5 text-sage shrink-0" aria-hidden="true" />
                                                <span className="font-bold text-forest">100%</span>
                                                <span className="text-ink-muted truncate">Code Owned</span>
                                            </div>
                                            <CheckCircle2 className="w-3.5 h-3.5 text-[#00B67A] shrink-0" aria-hidden="true" />
                                        </div>
                                    </div>
                                </ParallaxLayer>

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
                        </ScrollReveal>
                    </div>

                    {/* Monumental 3-Column Animated Display Counters */}
                    <div className="max-w-7xl mx-auto mt-16 sm:mt-24 pt-12 sm:pt-16 border-t border-line">
                        <StaggerContainer
                            stagger={0.12}
                            className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-line"
                        >
                            {HIGHLIGHTS.map((item, idx) => (
                                <StaggerItem
                                    key={item.label}
                                    y={20}
                                    className={`py-7 md:py-4 ${
                                        idx === 0
                                            ? 'md:pr-12'
                                            : idx === 1
                                            ? 'md:px-12'
                                            : 'md:pl-12'
                                    }`}
                                >
                                    <div className="font-heading text-[4rem] sm:text-[5rem] lg:text-[5.75rem] xl:text-[6.5rem] font-medium tracking-[-0.04em] leading-[0.95] text-[#0B120E]">
                                        <AnimatedCounter
                                            target={item.target}
                                            padZero={item.padZero}
                                            suffix={item.suffix}
                                        />
                                    </div>
                                    <p className="mt-4 text-sm sm:text-base text-ink-muted font-normal">
                                        {item.label}
                                    </p>
                                </StaggerItem>
                            ))}
                        </StaggerContainer>
                    </div>
                </section>

                {/* ============================================================
                    4. SERVICES — EXACT 3-CARD FORMAT + STAGGERED SCROLL REVEAL
                ============================================================ */}
                <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-white border-t border-line/70">
                    <div className="max-w-7xl mx-auto">
                        <ScrollReveal
                            y={24}
                            className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center mb-12 sm:mb-16"
                        >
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
                        </ScrollReveal>

                        <StaggerContainer
                            stagger={0.1}
                            className="grid grid-cols-1 md:grid-cols-3 gap-6"
                            onMouseLeave={() => setActiveServiceIdx(1)}
                        >
                            {featuredServices.map((service, idx) => {
                                const Icon = SERVICE_ICONS[service.iconKey] || Code2;
                                const isHighlighted = activeServiceIdx === idx;
                                const cardCopy = HOME_SERVICE_CARDS[service.slug];

                                return (
                                    <StaggerItem key={service.slug} y={24}>
                                        <Link
                                            href={`/services/${service.slug}`}
                                            onMouseEnter={() => setActiveServiceIdx(idx)}
                                            onFocus={() => setActiveServiceIdx(idx)}
                                            className={`group relative rounded-[24px] p-7 sm:p-9 lg:p-10 transition-transform duration-300 flex flex-col justify-between min-h-[340px] sm:min-h-[410px] h-full ${
                                                isHighlighted
                                                    ? '-translate-y-1'
                                                    : 'bg-[#F9FAF8] border border-[#F0F2EF]'
                                            }`}
                                        >
                                            <AnimatedRimOverlay
                                                layoutId="service-card-rim"
                                                active={isHighlighted}
                                                reducedMotion={prefersReducedMotion}
                                            />

                                            <div className="relative z-10">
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

                                            <div className="relative z-10 mt-8 pt-2 inline-flex items-center gap-3.5 text-sm font-medium text-[#0D1410]">
                                                <span className="w-10 h-10 rounded-full bg-[#0A0F0C] text-white inline-flex items-center justify-center transition-transform duration-200 group-hover:scale-105 group-hover:bg-sage">
                                                    <Plus className="w-4 h-4 stroke-[2]" aria-hidden="true" />
                                                </span>
                                                <span>Read More</span>
                                            </div>
                                        </Link>
                                    </StaggerItem>
                                );
                            })}
                        </StaggerContainer>

                        <ScrollReveal y={16} delay={0.15} className="mt-9 sm:mt-11">
                            <Link
                                href="/services"
                                className="inline-flex items-center justify-center px-8 py-3 rounded-full bg-[#D5E8C7] hover:bg-lime-brand text-forest text-sm font-medium transition-colors"
                            >
                                View all
                            </Link>
                        </ScrollReveal>
                    </div>
                </section>

                {/* ============================================================
                    5. WHY CHOOSE US — EDITORIAL TEAM PHOTO + HAIRLINE ACCORDION
                ============================================================ */}
                <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-white">
                    <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
                        {/* Left/Top Real Team Collaboration Photo + Soft-Sage Button */}
                        <ScrollReveal y={26} scale={0.98} className="lg:col-span-6">
                            <div className="relative aspect-[4/3.1] w-full rounded-[24px] overflow-hidden border border-line bg-surface-muted shadow-soft">
                                <Image
                                    src="/images/why/why.webp"
                                    alt="Codiora Tech client partnership and collaborative engineering consultation"
                                    fill
                                    sizes="(max-width: 1024px) 100vw, 50vw"
                                    className="object-cover object-top"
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
                        </ScrollReveal>

                        {/* Right/Bottom Editorial Heading + Hairline Accordion */}
                        <ScrollReveal y={26} delay={0.1} className="lg:col-span-6 lg:pt-2">
                            <h2 className="font-heading text-[2.2rem] sm:text-[3rem] lg:text-[3.35rem] font-medium tracking-[-0.03em] leading-[1.12] text-[#0D1410] mb-8 sm:mb-10">
                                <span className="inline-block text-xs sm:text-[15px] font-normal text-ink-muted tracking-normal align-middle mr-6 sm:mr-10">
                                    Why Choose Us
                                </span>
                                Built on Trust,
                                <br />
                                Driven by Results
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
                                                className="w-full py-5 flex items-center justify-between gap-4 text-left group"
                                            >
                                                <span className="font-heading text-base sm:text-[1.125rem] font-medium text-[#0D1410] group-hover:text-sage transition-colors">
                                                    {item.title}
                                                </span>
                                                <ChevronDown
                                                    className={`w-4 h-4 text-[#0D1410] shrink-0 transition-transform duration-200 ${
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
                                                        <p className="pb-5 text-sm text-ink-muted leading-[1.65] pr-4 sm:pr-6">
                                                            {item.description}
                                                        </p>
                                                    </motion.div>
                                                )}
                                            </AnimatePresence>
                                        </div>
                                    );
                                })}
                            </div>
                        </ScrollReveal>
                    </div>
                </section>

                {/* ============================================================
                    6. WORK SHOWCASE — EXACT IMAGE 2 FORMAT + STAGGERED REVEAL
                ============================================================ */}
                <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-white">
                    <div className="max-w-7xl mx-auto">
                        <ScrollReveal y={24} className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
                            <h2 className="font-heading text-[2.2rem] sm:text-[3rem] lg:text-[3.4rem] font-medium tracking-[-0.03em] leading-[1.12] text-[#0D1410]">
                                <span className="inline-block text-xs sm:text-[15px] font-normal text-ink-muted tracking-normal align-middle mr-4 sm:mr-6">
                                    Work Showcase
                                </span>
                                Case Studies
                                <br />
                                &amp; Engineering Stories
                            </h2>
                            <p className="mt-4 text-sm sm:text-[15px] text-ink-muted leading-relaxed max-w-md mx-auto">
                                We build solutions that deliver real value. Here&apos;s a selection of our software and AI engineering showcases.
                            </p>
                        </ScrollReveal>

                        <StaggerContainer
                            stagger={0.1}
                            className="grid grid-cols-1 md:grid-cols-3 gap-6"
                            onMouseLeave={() => setActiveWorkIdx(null)}
                        >
                            {showcaseProjects.map((project, idx) => {
                                const isHovered = activeWorkIdx === idx;
                                return (
                                    <StaggerItem key={project.slug} y={24}>
                                        <Link
                                            href={`/portfolio/${project.slug}`}
                                            onMouseEnter={() => setActiveWorkIdx(idx)}
                                            onFocus={() => setActiveWorkIdx(idx)}
                                            className={`group relative rounded-[24px] transition-transform duration-300 block ${
                                                isHovered ? '-translate-y-1' : ''
                                            }`}
                                        >
                                            <AnimatedRimOverlay
                                                layoutId="work-card-rim"
                                                active={isHovered}
                                                reducedMotion={prefersReducedMotion}
                                            />

                                            <div className="relative z-10 rounded-[22px] overflow-hidden bg-[#F9FAF8] border border-[#EFF1EE]">
                                                <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface-muted">
                                                    <Image
                                                        src={project.image}
                                                        alt={`${project.title}: ${project.category}`}
                                                        fill
                                                        priority={idx === 0}
                                                        sizes="(max-width: 768px) 100vw, 33vw"
                                                        className={`object-cover ${
                                                            project.imagePosition === 'center'
                                                                ? 'object-center'
                                                                : 'object-top'
                                                        } transition-transform duration-500 ease-out group-hover:scale-[1.04]`}
                                                    />
                                                </div>

                                                <div className="px-5 sm:px-6 py-4 sm:py-5">
                                                    <p className="text-xs text-ink-muted mb-1">
                                                        {SITE_CONFIG.name} · {project.projectType}
                                                    </p>
                                                    <h3 className="font-heading text-lg sm:text-[1.3rem] font-medium tracking-[-0.02em] text-[#0D1410] group-hover:text-sage transition-colors">
                                                        {project.title}
                                                    </h3>
                                                </div>
                                            </div>
                                        </Link>
                                    </StaggerItem>
                                );
                            })}
                        </StaggerContainer>

                        <ScrollReveal y={16} delay={0.12} className="mt-10 sm:mt-12 text-center">
                            <Link
                                href="/portfolio"
                                className="inline-flex items-center justify-center px-8 py-3 rounded-full bg-[#D5E8C7] hover:bg-lime-brand text-forest text-sm font-medium transition-colors"
                            >
                                View all
                            </Link>
                        </ScrollReveal>
                    </div>
                </section>

                {/* ============================================================
                    7. OUR STANDARDS — STAGGERED SCROLL REVEAL + ANIMATED RIM
                ============================================================ */}
                <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-white">
                    <div className="max-w-7xl mx-auto">
                        <ScrollReveal
                            y={24}
                            className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center mb-12 sm:mb-16"
                        >
                            <div className="lg:col-span-6">
                                <h2 className="font-heading text-[2.2rem] sm:text-[3rem] lg:text-[3.35rem] font-medium tracking-[-0.03em] leading-[1.12] text-[#0D1410]">
                                    <span className="inline-block text-xs sm:text-[15px] font-normal text-ink-muted tracking-normal align-middle mr-6 sm:mr-10">
                                        Our Standards
                                    </span>
                                    Standards That
                                    <br />
                                    Speak Volumes
                                </h2>
                            </div>
                            <div className="lg:col-span-6 lg:flex lg:justify-end">
                                <p className="text-sm sm:text-[15px] text-ink-muted leading-[1.65] max-w-md">
                                    See how our engineering discipline keeps custom software, AI systems, and cloud infrastructure reliable from day one.
                                </p>
                            </div>
                        </ScrollReveal>

                        <StaggerContainer
                            stagger={0.1}
                            className="grid grid-cols-1 md:grid-cols-3 gap-6"
                            onMouseLeave={() => setActiveStandardIdx(1)}
                        >
                            {visibleStandards.map((card, idx) => {
                                const isHighlighted = activeStandardIdx === idx;
                                const PracticeIcon =
                                    card.iconKey === 'design'
                                        ? Layers
                                        : SERVICE_ICONS[card.iconKey] || Code2;

                                return (
                                    <StaggerItem key={card.step} y={24}>
                                        <div
                                            onMouseEnter={() => setActiveStandardIdx(idx)}
                                            className={`relative rounded-[24px] p-7 sm:p-8 flex flex-col justify-between min-h-[290px] h-full transition-transform duration-300 ${
                                                isHighlighted
                                                    ? '-translate-y-1'
                                                    : 'bg-[#F9FAF8] border border-[#F0F2EF]'
                                            }`}
                                        >
                                            <AnimatedRimOverlay
                                                layoutId="standards-card-rim"
                                                active={isHighlighted}
                                                reducedMotion={prefersReducedMotion}
                                            />

                                            <div className="relative z-10">
                                                <div className="flex items-center gap-1.5 mb-6" aria-hidden="true">
                                                    {[0, 1, 2, 3, 4].map((dot) => (
                                                        <span
                                                            key={dot}
                                                            className={`w-4 h-4 rounded-[4px] flex items-center justify-center ${
                                                                dot < 4
                                                                    ? 'bg-[#9BB08E] text-white'
                                                                    : 'border border-[#9BB08E] text-[#9BB08E]'
                                                            }`}
                                                        >
                                                            <Check className="w-2.5 h-2.5 stroke-[3]" />
                                                        </span>
                                                    ))}
                                                </div>

                                                <p className="text-sm sm:text-[14.5px] text-[#455048] leading-[1.68]">
                                                    &ldquo;{card.statement}&rdquo;
                                                </p>
                                            </div>

                                            <div className="relative z-10 mt-8 flex items-center gap-3.5">
                                                <div className="w-11 h-11 rounded-full bg-[#E5EFE0] border border-[#D4E3CC] text-forest flex items-center justify-center shrink-0">
                                                    <PracticeIcon className="w-5 h-5" aria-hidden="true" />
                                                </div>

                                                <div className="min-w-0">
                                                    <p className="font-heading text-sm font-semibold text-[#0D1410] truncate">
                                                        {card.owner}
                                                    </p>
                                                    <p className="text-xs text-ink-muted truncate mt-0.5">
                                                        {card.role}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </StaggerItem>
                                );
                            })}
                        </StaggerContainer>

                        {/* Carousel Controls Matching Image 1 */}
                        <div className="mt-8 flex items-center justify-end gap-3">
                            <button
                                type="button"
                                onClick={handlePrevStandard}
                                aria-label="Show previous engineering standard"
                                className="w-10 h-10 rounded-full bg-[#F4F5F3] hover:bg-[#E7ECE5] text-ink-muted hover:text-forest flex items-center justify-center transition-colors"
                            >
                                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                            </button>
                            <button
                                type="button"
                                onClick={handleNextStandard}
                                aria-label="Show next engineering standard"
                                className="w-10 h-10 rounded-full bg-[#0A0F0C] hover:bg-sage text-white flex items-center justify-center transition-colors shadow-soft"
                            >
                                <ChevronRight className="w-4 h-4" aria-hidden="true" />
                            </button>
                        </div>
                    </div>
                </section>

                {/* ============================================================
                    8. BLOG — INSIGHTS & UPDATES (Staggered Scroll Reveal)
                ============================================================ */}
                <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-[#FAFBF8] border-t border-line">
                    <div className="max-w-7xl mx-auto">
                        <ScrollReveal y={24} className="text-center max-w-xl mx-auto mb-12 sm:mb-16">
                            <h2 className="font-heading text-[2.2rem] sm:text-[3rem] lg:text-[3.35rem] font-medium tracking-[-0.03em] leading-[1.12] text-[#0D1410]">
                                <span className="inline-block text-xs sm:text-[15px] font-normal text-ink-muted tracking-normal align-middle mr-3.5 sm:mr-5">
                                    Blog
                                </span>
                                Insights &amp; Updates
                            </h2>
                            <p className="mt-4 text-sm sm:text-[15px] text-ink-muted leading-relaxed">
                                Explore engineering articles, architecture notes, and practical insights to help your digital products scale.
                            </p>
                        </ScrollReveal>

                        <StaggerContainer stagger={0.1} className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {recentInsights.map((article) => {
                                const meta = INSIGHT_CARD_META[article.slug] || {
                                    thumb: '/images/editorial/blog-rag-ai.jpg',
                                    shortTitle: article.title,
                                    shortSummary: article.excerpt,
                                };

                                return (
                                    <StaggerItem key={article.slug} y={24}>
                                        <Link
                                            href={`/blog/${article.slug}`}
                                            className="group flex flex-col justify-between h-full"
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

                                            <div className="relative aspect-[16/10] w-full rounded-[20px] overflow-hidden border border-line bg-surface-muted shadow-soft">
                                                <Image
                                                    src={meta.thumb}
                                                    alt={article.title}
                                                    fill
                                                    sizes="(max-width: 768px) 100vw, 33vw"
                                                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                                                />
                                            </div>
                                        </Link>
                                    </StaggerItem>
                                );
                            })}
                        </StaggerContainer>

                        <ScrollReveal y={16} delay={0.12} className="mt-11 sm:mt-14 text-center">
                            <Link
                                href="/blog"
                                className="inline-flex items-center justify-center px-8 py-3 rounded-full bg-[#D5E8C7] hover:bg-lime-brand text-forest text-sm font-medium transition-colors"
                            >
                                View all
                            </Link>
                        </ScrollReveal>
                    </div>
                </section>

                {/* ============================================================
                    9. FULL-WIDTH SOFT-SAGE ENGAGEMENT CTA (Matching Reference)
                ============================================================ */}
                <CtaSection
                    eyebrow="Work Showcase"
                    title="Ready to Take Your Business to the Next Level with Powerful IT Solutions?"
                    description="With years of hands-on experience in SaaS development, cloud architecture, and enterprise IT services, we empower businesses to adapt to changing technologies, scale operations seamlessly, and thrive in an increasingly competitive digital world."
                    primaryLabel="Get a Free Consultation"
                    primaryHref="/contact"
                />
            </div>
        </>
    );
}
