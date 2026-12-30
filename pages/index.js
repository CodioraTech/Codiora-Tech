import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import {
    ArrowDown,
    ArrowRight,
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

export default function Home() {
    const coreServices = getCoreServices();
    const showcaseProjects = portfolioProjects.slice(0, 3);
    const [openWhy, setOpenWhy] = useState(0);
    const [activeServiceIdx, setActiveServiceIdx] = useState(1);

    return (
        <>
            <SEO
                title="Codiora Tech | Software Development & AI Engineering"
                description="Codiora Tech helps businesses turn complex ideas into custom software platforms, intelligent AI solutions, business automation, and scalable cloud systems."
                canonicalPath="/"
            />

            <div className="bg-white text-forest">
                {/* ============================================================
                    1. FRAMED SAGE-GREEN EDITORIAL HERO (Truvista Composition)
                ============================================================ */}
                <section className="pt-24 sm:pt-28 pb-4 px-4 sm:px-6 lg:px-8 bg-white">
                    <div className="max-w-7xl mx-auto">
                        <div className="relative overflow-hidden rounded-[28px] sm:rounded-[34px] min-h-[540px] sm:min-h-[600px] lg:min-h-[640px] flex flex-col justify-between p-7 sm:p-11 lg:p-14 text-white bg-gradient-to-br from-[#536854] via-[#748B6E] to-[#BBD2AC] shadow-card">
                            {/* Subtle organic light diffusion matching reference */}
                            <div
                                className="absolute -bottom-24 -right-24 w-[420px] h-[420px] rounded-full bg-[#DCF0C8]/45 blur-3xl pointer-events-none"
                                aria-hidden="true"
                            />
                            <div
                                className="absolute -top-24 -left-24 w-[380px] h-[380px] rounded-full bg-[#243628]/45 blur-3xl pointer-events-none"
                                aria-hidden="true"
                            />

                            {/* Top Row: Right-aligned editorial intro + twin pill CTAs */}
                            <div className="relative z-10 flex flex-col lg:flex-row lg:items-start lg:justify-between gap-8 pt-2">
                                <div className="inline-flex items-center gap-2 self-start px-3.5 py-1.5 rounded-full bg-forest/25 border border-white/20 backdrop-blur-sm text-xs font-medium text-white/95 whitespace-nowrap">
                                    <span className="w-1.5 h-1.5 rounded-full bg-lime-brand shrink-0" aria-hidden="true" />
                                    <span>Software &amp; AI Engineering · Dhaka</span>
                                </div>

                                <div className="max-w-sm lg:pt-4">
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
                                            className="inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-white/15 hover:bg-white/25 text-white border border-white/30 backdrop-blur-sm text-xs sm:text-sm font-medium transition-colors"
                                        >
                                            Explore Our Work
                                        </Link>
                                    </div>
                                </div>
                            </div>

                            {/* Bottom Row: Left display H1 with inline arrow + Right circular scroll button */}
                            <div className="relative z-10 mt-16 sm:mt-20 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-8">
                                <div className="max-w-2xl">
                                    <h1 className="font-heading text-4xl sm:text-5xl lg:text-[3.75rem] font-medium tracking-[-0.03em] leading-[1.08] text-white">
                                        We build digital products
                                        <br className="hidden sm:inline" /> for a more intelligent
                                        <span className="mt-2 flex flex-wrap items-center gap-3 sm:gap-4">
                                            <ArrowRight
                                                className="w-8 h-8 sm:w-11 sm:h-11 text-white/90 stroke-[1.75]"
                                                aria-hidden="true"
                                            />
                                            <span>world.</span>
                                            {/* Clean discipline icon pills echoing reference badge cluster */}
                                            <span className="inline-flex items-center -space-x-2 ml-1">
                                                {[Code2, Cpu, Workflow, Cloud].map((Icon, idx) => (
                                                    <span
                                                        key={idx}
                                                        className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center border-2 border-[#7C9376] ${
                                                            idx === 3
                                                                ? 'bg-forest text-lime-brand'
                                                                : 'bg-white/90 text-forest'
                                                        }`}
                                                        aria-hidden="true"
                                                    >
                                                        <Icon className="w-4 h-4" />
                                                    </span>
                                                ))}
                                            </span>
                                        </span>
                                    </h1>
                                </div>

                                <a
                                    href="#about-overview"
                                    aria-label="Scroll to About Codiora Tech"
                                    className="self-start sm:self-end w-16 h-16 sm:w-20 sm:h-20 rounded-full border border-white/55 bg-forest/20 hover:bg-forest/35 backdrop-blur-sm flex items-center justify-center text-white transition-all duration-300 shrink-0 group"
                                >
                                    <ArrowDown
                                        className="w-5 h-5 sm:w-6 sm:h-6 stroke-[1.5] transition-transform duration-300 group-hover:translate-y-1"
                                        aria-hidden="true"
                                    />
                                </a>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ============================================================
                    2. CORE TECHNOLOGY BAR (Honest clean strip below hero)
                ============================================================ */}
                <section
                    aria-label="Core engineering technologies"
                    className="py-9 sm:py-11 px-5 sm:px-6 lg:px-8 border-b border-line bg-white"
                >
                    <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
                        {STACK_STRIP.map((tech) => (
                            <span
                                key={tech}
                                className="font-heading text-base sm:text-lg lg:text-xl font-bold tracking-[-0.02em] text-forest/75 hover:text-forest transition-colors select-none"
                            >
                                {tech}
                            </span>
                        ))}
                    </div>
                </section>

                {/* ============================================================
                    3. ABOUT US — ASYMMETRIC EDITORIAL SPLIT (Truvista Match)
                ============================================================ */}
                <section id="about-overview" className="py-20 sm:py-28 px-5 sm:px-6 lg:px-8 bg-white">
                    <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
                        {/* Left Copy with inline editorial lead-in label */}
                        <div className="lg:col-span-6">
                            <h2 className="font-heading text-3xl sm:text-4xl lg:text-[2.85rem] font-medium tracking-[-0.025em] leading-[1.12] text-forest">
                                <span className="inline-block text-xs sm:text-sm font-normal text-ink-muted tracking-normal align-middle mr-5 sm:mr-7">
                                    About Us
                                </span>
                                Driven by Engineering. Built for Real Business.
                            </h2>

                            <p className="mt-6 text-sm sm:text-base text-ink-muted leading-relaxed max-w-lg">
                                Codiora Tech is a software development and AI engineering company based in Dhaka, Bangladesh. We help startups, product teams, and growing businesses turn complex requirements into dependable web platforms, grounded AI systems, and scalable cloud infrastructure.
                            </p>

                            <div className="mt-8">
                                <Link
                                    href="/about"
                                    className="inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-[#CDE6B5] hover:bg-lime-brand text-forest text-xs sm:text-sm font-semibold transition-colors"
                                >
                                    Learn More
                                </Link>
                            </div>
                        </div>

                        {/* Right Framed Founder & Capability Composition (Truvista Match) */}
                        <div className="lg:col-span-6">
                            <div className="relative rounded-[26px] bg-[#DFECD6] border border-[#D1E2C5] p-5 sm:p-7 overflow-hidden min-h-[380px] sm:min-h-[430px] grid grid-cols-1 sm:grid-cols-12 gap-5 items-end">
                                {/* Subtle radial light behind portrait */}
                                <div
                                    className="absolute -top-16 -right-12 w-72 h-72 rounded-full bg-white/45 blur-3xl pointer-events-none"
                                    aria-hidden="true"
                                />

                                {/* Left Column: Floating Engineering-Led Tag + Discipline Card */}
                                <div className="relative z-10 sm:col-span-5 flex flex-col justify-between h-full gap-5 py-1">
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

                                    {/* Stacked Capability Pills echoing Truvista ribbons */}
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

                                {/* Right Column: Prominent Framed Portrait of Founder */}
                                <div className="relative z-10 sm:col-span-7">
                                    <div className="relative aspect-[4/4.6] w-full rounded-[22px] overflow-hidden bg-surface-muted border-2 border-white/80 shadow-card">
                                        <Image
                                            src={SITE_CONFIG.founder.photo}
                                            alt={`${SITE_CONFIG.founder.name}, ${SITE_CONFIG.founder.role} of ${SITE_CONFIG.name}`}
                                            fill
                                            priority
                                            sizes="(max-width: 1024px) 100vw, 340px"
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
                            </div>
                        </div>
                    </div>

                    {/* 3-Column Clean Display Pillars with Vertical Hairlines (Truvista Match) */}
                    <div className="max-w-7xl mx-auto mt-16 sm:mt-20 pt-12 sm:pt-14 border-t border-line">
                        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-line">
                            {HIGHLIGHTS.map((item, idx) => (
                                <div
                                    key={item.label}
                                    className={`py-6 md:py-2 ${
                                        idx === 0
                                            ? 'md:pr-10'
                                            : idx === 1
                                            ? 'md:px-10'
                                            : 'md:pl-10'
                                    }`}
                                >
                                    <div className="font-heading text-5xl sm:text-6xl font-medium tracking-[-0.03em] text-forest">
                                        {item.value}
                                    </div>
                                    <p className="mt-2.5 text-sm text-ink-muted">{item.label}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ============================================================
                    4. SERVICES — TRUVISTA EDITORIAL HEADER + CLEAN CARDS
                ============================================================ */}
                <section className="py-20 sm:py-28 px-5 sm:px-6 lg:px-8 bg-[#FAFBF8] border-y border-line">
                    <div className="max-w-7xl mx-auto">
                        {/* Split Editorial Header */}
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-14">
                            <div className="lg:col-span-7">
                                <h2 className="font-heading text-3xl sm:text-4xl lg:text-[2.85rem] font-medium tracking-[-0.025em] leading-[1.12] text-forest">
                                    <span className="inline-block text-xs sm:text-sm font-normal text-ink-muted tracking-normal align-middle mr-5 sm:mr-7">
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

                        {/* Clean Minimal Service Cards (Exact Truvista Card Anatomy) */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                            {coreServices.map((service, idx) => {
                                const Icon = SERVICE_ICONS[service.iconKey] || Code2;
                                const isHighlighted = activeServiceIdx === idx;

                                return (
                                    <Link
                                        key={service.slug}
                                        href={`/services/${service.slug}`}
                                        onMouseEnter={() => setActiveServiceIdx(idx)}
                                        className={`group rounded-[22px] p-7 border transition-all duration-300 flex flex-col justify-between min-h-[290px] ${
                                            isHighlighted
                                                ? 'bg-white border-forest/20 shadow-card'
                                                : 'bg-[#F3F5F0] border-line hover:bg-white hover:border-forest/20 hover:shadow-card'
                                        }`}
                                    >
                                        <div>
                                            <div className="w-11 h-11 rounded-full bg-[#879E7B] text-white flex items-center justify-center mb-8 transition-transform duration-300 group-hover:scale-105">
                                                <Icon className="w-5 h-5" aria-hidden="true" />
                                            </div>

                                            <h3 className="font-heading text-xl sm:text-[1.35rem] font-medium tracking-[-0.02em] leading-snug text-forest mb-3">
                                                {service.title}
                                            </h3>

                                            <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                                                {service.summary}
                                            </p>
                                        </div>

                                        <div className="mt-8 pt-2 inline-flex items-center gap-2.5 text-xs font-semibold text-forest">
                                            <span className="w-7 h-7 rounded-full bg-forest text-white inline-flex items-center justify-center transition-transform duration-200 group-hover:scale-105 group-hover:bg-sage">
                                                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                                            </span>
                                            <span>Read More</span>
                                        </div>
                                    </Link>
                                );
                            })}
                        </div>

                        <div className="mt-10">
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
                    5. WHY CHOOSE US — TRUVISTA SPLIT (Visual Left + Accordion Right)
                ============================================================ */}
                <section className="py-20 sm:py-28 px-5 sm:px-6 lg:px-8 bg-white">
                    <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
                        {/* Left Visual Panel + Soft Lime Button Below */}
                        <div className="lg:col-span-6">
                            <div className="rounded-[24px] overflow-hidden border border-line bg-forest text-white p-7 sm:p-9 relative shadow-card">
                                <div className="absolute inset-0 dark-grid-bg opacity-55 pointer-events-none" aria-hidden="true" />
                                <div className="relative z-10 space-y-6">
                                    <div className="flex items-center justify-between text-xs">
                                        <span className="inline-flex items-center gap-2 text-lime-brand font-semibold uppercase tracking-[0.14em]">
                                            <span className="w-2 h-2 rounded-full bg-lime-brand" aria-hidden="true" />
                                            Engineering Lifecycle
                                        </span>
                                        <span className="text-white/60 font-mono">Codiora Tech</span>
                                    </div>

                                    <h3 className="font-heading text-2xl sm:text-3xl font-medium text-white leading-snug">
                                        Clear architecture, direct communication, and reliable delivery.
                                    </h3>

                                    <div className="grid grid-cols-2 gap-3 pt-2">
                                        {[
                                            { step: '01', name: 'Discover & Plan', note: 'Clear scope & data models' },
                                            { step: '02', name: 'Design & Build', note: 'Modular web & API code' },
                                            { step: '03', name: 'AI & Automation', note: 'Grounded & guardrailed' },
                                            { step: '04', name: 'QA & Deploy', note: 'Tested & maintainable' },
                                        ].map((item) => (
                                            <div
                                                key={item.step}
                                                className="rounded-2xl bg-white/[0.07] border border-white/12 p-4"
                                            >
                                                <span className="font-mono text-[11px] text-lime-brand">
                                                    {item.step}
                                                </span>
                                                <p className="font-heading text-sm font-semibold text-white mt-1">
                                                    {item.name}
                                                </p>
                                                <p className="text-xs text-white/65 mt-0.5">{item.note}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <div className="mt-6">
                                <Link
                                    href="/process"
                                    className="inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-[#CDE6B5] hover:bg-lime-brand text-forest text-xs sm:text-sm font-semibold transition-colors"
                                >
                                    Our Process
                                </Link>
                            </div>
                        </div>

                        {/* Right Editorial Heading + Clean Hairline Accordion */}
                        <div className="lg:col-span-6 lg:pt-2">
                            <h2 className="font-heading text-3xl sm:text-4xl lg:text-[2.75rem] font-medium tracking-[-0.025em] leading-[1.12] text-forest mb-10">
                                <span className="inline-block text-xs sm:text-sm font-normal text-ink-muted tracking-normal align-middle mr-5 sm:mr-7">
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
                                                className="w-full py-5 flex items-center justify-between gap-4 text-left group"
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
                                                        <p className="pb-5 text-sm text-ink-muted leading-relaxed pr-6">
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
                    6. WORK SHOWCASE — TRUVISTA CENTERED 3-COLUMN GRID
                ============================================================ */}
                <section className="py-20 sm:py-28 px-5 sm:px-6 lg:px-8 bg-[#FAFBF8] border-t border-line">
                    <div className="max-w-7xl mx-auto">
                        {/* Centered Editorial Header */}
                        <div className="text-center max-w-2xl mx-auto mb-14">
                            <h2 className="font-heading text-3xl sm:text-4xl lg:text-[2.85rem] font-medium tracking-[-0.025em] leading-[1.12] text-forest">
                                <span className="inline-block text-xs sm:text-sm font-normal text-ink-muted tracking-normal align-middle mr-4">
                                    Work Showcase
                                </span>
                                Case Studies &amp; Engineering Showcases
                            </h2>
                            <p className="mt-4 text-sm sm:text-[15px] text-ink-muted leading-relaxed">
                                Selected internal prototypes and software showcases illustrating how we build full-stack web apps, RAG assistants, and automation systems.
                            </p>
                        </div>

                        {/* 3-Column Uniform Clean Image Cards */}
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

                        <div className="mt-12 text-center">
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
                    7. ENGAGEMENT CTA
                ============================================================ */}
                <CtaSection
                    eyebrow="Start a Project"
                    title="Have an idea worth building?"
                    description="Let's turn your next big idea into a reliable digital product."
                    primaryLabel="Let's Talk"
                    primaryHref="/contact"
                    secondaryLabel="Explore Our Work"
                    secondaryHref="/portfolio"
                />
            </div>
        </>
    );
}
