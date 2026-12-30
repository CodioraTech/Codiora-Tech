import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
    ArrowDown,
    ArrowRight,
    CheckCircle2,
    ChevronDown,
    Cpu,
    Database,
    Globe,
    Layers,
    Server,
    ShieldCheck,
} from 'lucide-react';
import SEO from '@/components/SEO';
import Button from '@/components/ui/Button';
import SectionHeader from '@/components/ui/SectionHeader';
import ServiceCard from '@/components/ui/ServiceCard';
import ProjectCard from '@/components/ui/ProjectCard';
import TechBadge from '@/components/ui/TechBadge';
import CtaSection from '@/components/ui/CtaSection';
import HeroVisual from '@/components/HeroVisual';
import { getCoreServices } from '@/lib/services';
import { getFeaturedProjects } from '@/lib/portfolio';

const APPROACH_STAGES = [
    {
        number: '01',
        title: 'Discover',
        description:
            'Clarify business objectives, user workflows, constraints, and existing technical systems before defining a solution.',
    },
    {
        number: '02',
        title: 'Strategize',
        description:
            'Establish system architecture, data models, milestone scope, and whether deterministic code or AI best fits each requirement.',
    },
    {
        number: '03',
        title: 'Design',
        description:
            'Translate requirements into intuitive user flows, accessible component systems, and clean responsive interfaces.',
    },
    {
        number: '04',
        title: 'Develop',
        description:
            'Engineer maintainable frontend applications, backend APIs, AI integrations, and automation pipelines in transparent sprints.',
    },
    {
        number: '05',
        title: 'Test',
        description:
            'Validate functionality, responsive layouts, accessibility, input security, and edge cases prior to release.',
    },
    {
        number: '06',
        title: 'Deploy',
        description:
            'Configure production infrastructure, environment security, CI/CD checks, and monitoring for controlled launches.',
    },
    {
        number: '07',
        title: 'Improve',
        description:
            'Support post-launch stability, iterate on real user feedback, and keep dependencies and systems healthy over time.',
    },
];

const DIFFERENTIATORS = [
    {
        title: 'Engineering-first approach',
        description:
            'Every recommendation starts from system reliability, clean data modeling, and maintainable architecture—not visual gimmicks or short-lived hacks.',
    },
    {
        title: 'Business-focused problem solving',
        description:
            'We focus on the operational bottlenecks and product goals that matter to your users, avoiding overengineered abstractions that slow teams down.',
    },
    {
        title: 'Modern technology stack',
        description:
            'We build on proven, widely adopted open-source technologies such as Next.js, TypeScript, Node.js, Python, PostgreSQL, and Docker—preventing vendor lock-in.',
    },
    {
        title: 'AI-ready software architecture',
        description:
            'Whether you are shipping AI features today or planning for them later, we structure clean APIs, data boundaries, and evaluation guardrails from the start.',
    },
    {
        title: 'Scalable and maintainable solutions',
        description:
            'Readable code, modular components, typed interfaces, and clear documentation mean your internal engineers can confidently own and extend what we build.',
    },
    {
        title: 'Transparent communication',
        description:
            'Direct collaboration with the engineers building your product—backed by written technical decisions, staged previews, and realistic scoping.',
    },
    {
        title: 'Focus on long-term product value',
        description:
            'We design for total lifecycle clarity: security fundamentals, accessibility, technical SEO, and operational observability built in from day one.',
    },
];

const TECHNOLOGY_GROUPS = [
    {
        name: 'Frontend',
        icon: Globe,
        summary: 'Accessible, responsive product interfaces and design systems.',
        items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'],
    },
    {
        name: 'Backend',
        icon: Server,
        summary: 'Structured APIs, business logic services, and worker pipelines.',
        items: ['Node.js', 'NestJS', 'Express.js', 'Python', 'FastAPI'],
    },
    {
        name: 'Databases',
        icon: Database,
        summary: 'Normalized relational stores, document models, and fast caching.',
        items: ['PostgreSQL', 'MongoDB', 'MySQL', 'Redis'],
    },
    {
        name: 'AI & Automation',
        icon: Cpu,
        summary: 'Grounded language models, retrieval pipelines, and task agents.',
        items: [
            'Large Language Models',
            'AI API Integration',
            'AI Agents',
            'Machine Learning Integration',
            'Intelligent Automation',
        ],
    },
    {
        name: 'Infrastructure',
        icon: Layers,
        summary: 'Containerized deployments, CI/CD automation, and cloud operations.',
        items: ['Docker', 'AWS', 'Vercel', 'Cloud Services'],
    },
];

export default function Home() {
    const coreServices = getCoreServices();
    const featuredProjects = getFeaturedProjects();
    const [openDiff, setOpenDiff] = useState(0);

    return (
        <>
            <SEO
                title="Codiora Tech | Software Development & AI Engineering"
                description="Codiora Tech helps businesses turn complex ideas into custom software platforms, intelligent AI solutions, business automation, and scalable cloud systems."
                canonicalPath="/"
            />

            {/* ================================================================
                SECTION 2: HERO (Editorial framed forest/sage canvas)
            ================================================================ */}
            <section className="pt-24 sm:pt-28 pb-10 sm:pb-14 px-4 sm:px-6 lg:px-8 bg-canvas">
                <div className="max-w-7xl mx-auto">
                    <div className="relative overflow-hidden rounded-[2rem] sm:rounded-[2.5rem] bg-gradient-to-br from-[#2B3E32] via-[#1C2A21] to-[#17221B] text-white border border-forest-soft shadow-elevated px-6 py-12 sm:px-10 sm:py-16 lg:px-14 lg:py-20">
                        <div className="absolute inset-0 dark-grid-bg opacity-70 pointer-events-none" aria-hidden="true" />
                        <div
                            className="absolute -top-32 right-0 w-[440px] h-[440px] rounded-full bg-lime-brand/15 blur-3xl pointer-events-none"
                            aria-hidden="true"
                        />
                        <div
                            className="absolute bottom-0 -left-24 w-[360px] h-[360px] rounded-full bg-sage-hero/25 blur-3xl pointer-events-none"
                            aria-hidden="true"
                        />

                        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                            {/* Left Column: Editorial Headline & CTAs */}
                            <div className="lg:col-span-7 flex flex-col justify-between">
                                <div className="inline-flex items-center gap-2 self-start px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-medium text-lime-brand mb-7">
                                    <span className="w-1.5 h-1.5 rounded-full bg-lime-brand" aria-hidden="true" />
                                    <span>Software Development &amp; AI Engineering · Dhaka, Bangladesh</span>
                                </div>

                                <h1 className="font-heading text-4xl sm:text-5xl lg:text-[3.65rem] font-bold tracking-[-0.03em] leading-[1.06] text-white max-w-2xl">
                                    We build digital products for a more intelligent world.
                                </h1>

                                <p className="mt-6 text-base sm:text-lg text-white/80 leading-relaxed max-w-xl">
                                    Codiora Tech helps businesses turn complex ideas into powerful software, intelligent AI solutions, and scalable digital experiences.
                                </p>

                                <div className="mt-9 flex flex-wrap items-center gap-3.5">
                                    <Button href="/contact" variant="lime" size="lg" arrow>
                                        Start a Project
                                    </Button>
                                    <Button href="/portfolio" variant="ghost-dark" size="lg">
                                        Explore Our Work
                                    </Button>
                                </div>

                                {/* Scroll cue + concise positioning strip */}
                                <div className="mt-12 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                                    <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-white/70">
                                        <span>Custom Software &amp; SaaS</span>
                                        <span className="w-1 h-1 rounded-full bg-lime-brand/60 hidden sm:inline-block" aria-hidden="true" />
                                        <span>Applied AI &amp; Automation</span>
                                        <span className="w-1 h-1 rounded-full bg-lime-brand/60 hidden sm:inline-block" aria-hidden="true" />
                                        <span>Cloud Architecture</span>
                                    </div>

                                    <a
                                        href="#positioning"
                                        aria-label="Scroll to company overview"
                                        className="w-10 h-10 rounded-full border border-white/20 bg-white/5 hover:bg-lime-brand hover:text-forest hover:border-lime-brand flex items-center justify-center text-white transition-colors"
                                    >
                                        <ArrowDown className="w-4 h-4" aria-hidden="true" />
                                    </a>
                                </div>
                            </div>

                            {/* Right Column: Sophisticated Technical Visual */}
                            <div className="lg:col-span-5">
                                <HeroVisual />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ================================================================
                SECTION 3: TRUST & POSITIONING
            ================================================================ */}
            <section id="positioning" className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-canvas">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
                        <div className="lg:col-span-5">
                            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-sage mb-4">
                                <span className="w-1.5 h-1.5 rounded-full bg-forest" aria-hidden="true" />
                                <span>About Codiora Tech</span>
                            </div>
                            <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-[-0.025em] leading-[1.12] text-forest">
                                Practical software and intelligent systems built for real business operations.
                            </h2>
                            <div className="mt-7">
                                <Button href="/about" variant="secondary" size="md" arrow>
                                    Learn About Us
                                </Button>
                            </div>
                        </div>

                        <div className="lg:col-span-7 space-y-6">
                            <p className="text-base sm:text-lg text-ink-secondary leading-relaxed">
                                Codiora Tech is a software development and AI engineering company based in Dhaka, Bangladesh. We partner with product founders, growing companies, and operational teams to architect custom web platforms, integrate applied AI capabilities, automate repetitive business workflows, and deploy dependable cloud infrastructure.
                            </p>
                            <p className="text-base text-ink-muted leading-relaxed">
                                Rather than treating software delivery as a short-term handoff, we approach every engagement as a long-term engineering partnership—prioritizing clear requirements, readable code, sensible technology choices, and maintainable architecture from discovery through deployment.
                            </p>

                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
                                {[
                                    {
                                        title: 'Product Builders',
                                        desc: 'Founders & teams launching new SaaS platforms and AI-powered web products.',
                                    },
                                    {
                                        title: 'Operations Teams',
                                        desc: 'Businesses replacing manual coordination with structured software and AI workflows.',
                                    },
                                    {
                                        title: 'Engineering Leaders',
                                        desc: 'Organizations modernizing legacy systems, APIs, and cloud delivery pipelines.',
                                    },
                                ].map((item) => (
                                    <div
                                        key={item.title}
                                        className="bg-white border border-line rounded-2xl p-5"
                                    >
                                        <h3 className="font-heading text-sm font-bold text-forest mb-1.5">
                                            {item.title}
                                        </h3>
                                        <p className="text-xs text-ink-muted leading-relaxed">
                                            {item.desc}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ================================================================
                SECTION 4: SERVICES OVERVIEW (4 Flagship Bento/Editorial Cards)
            ================================================================ */}
            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-white border-y border-line">
                <div className="max-w-7xl mx-auto">
                    <SectionHeader
                        eyebrow="Services"
                        title="Core software, AI, and cloud capabilities."
                        description="Four focused engineering practices designed to take products from initial technical architecture to reliable production operations."
                        action={
                            <Button href="/services" variant="secondary" size="md" arrow>
                                View All Services
                            </Button>
                        }
                        className="mb-12"
                    />

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        {coreServices.map((service, index) => (
                            <ServiceCard
                                key={service.slug}
                                service={service}
                                variant="bento"
                                featured={index === 0}
                            />
                        ))}
                    </div>
                </div>
            </section>

            {/* ================================================================
                SECTION 5: FEATURED WORK
            ================================================================ */}
            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-canvas">
                <div className="max-w-7xl mx-auto">
                    <SectionHeader
                        eyebrow="Selected Work"
                        title="Engineering showcases and internal prototypes."
                        description="Explore how we structure full-stack applications, RAG-grounded AI systems, and automated workflows. Each project clearly indicates its build status."
                        action={
                            <Button href="/portfolio" variant="lime" size="md" arrow>
                                Explore All Work
                            </Button>
                        }
                        className="mb-12"
                    />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
                        {featuredProjects.map((project, idx) => (
                            <ProjectCard
                                key={project.slug}
                                project={project}
                                priority={idx < 2}
                            />
                        ))}
                    </div>
                </div>
            </section>

            {/* ================================================================
                SECTION 6: OUR APPROACH (7-Stage Lifecycle)
            ================================================================ */}
            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-white border-y border-line">
                <div className="max-w-7xl mx-auto">
                    <SectionHeader
                        eyebrow="Our Approach"
                        title="A structured engineering lifecycle from idea to iteration."
                        description="Every product moves through seven deliberate stages so technical decisions remain transparent, testable, and aligned with your goals."
                        action={
                            <Button href="/process" variant="secondary" size="md" arrow>
                                Full Delivery Process
                            </Button>
                        }
                        className="mb-12"
                    />

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                        {APPROACH_STAGES.map((stage) => (
                            <div
                                key={stage.number}
                                className="group bg-canvas border border-line rounded-3xl p-6 hover:bg-white hover:border-forest/25 hover:shadow-card transition-all duration-300 flex flex-col justify-between"
                            >
                                <div>
                                    <div className="flex items-center justify-between mb-5">
                                        <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white border border-line font-heading text-xs font-bold text-forest group-hover:bg-lime-brand group-hover:border-lime-brand transition-colors">
                                            {stage.number}
                                        </span>
                                        <span className="h-px flex-1 mx-3 bg-line" aria-hidden="true" />
                                    </div>
                                    <h3 className="font-heading text-xl font-bold text-forest mb-2">
                                        {stage.title}
                                    </h3>
                                    <p className="text-sm text-ink-muted leading-relaxed">
                                        {stage.description}
                                    </p>
                                </div>
                            </div>
                        ))}

                        {/* 8th Grid Tile: Direct Process Link Card */}
                        <Link
                            href="/process"
                            className="group bg-forest text-white rounded-3xl p-6 border border-forest-soft hover:bg-forest-muted transition-colors flex flex-col justify-between"
                        >
                            <div>
                                <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/10 text-lime-brand text-[11px] font-semibold uppercase tracking-wider mb-5">
                                    Lifecycle Detail
                                </span>
                                <h3 className="font-heading text-xl font-bold text-white mb-2">
                                    See deliverables for every phase
                                </h3>
                                <p className="text-sm text-white/75 leading-relaxed">
                                    Review how we handle scoping, architecture reviews, AI integration, QA, and handover.
                                </p>
                            </div>
                            <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-lime-brand">
                                <span>Explore Process</span>
                                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                            </span>
                        </Link>
                    </div>
                </div>
            </section>

            {/* ================================================================
                SECTION 7: WHY CODIORA TECH (Reference 1 Editorial Split + Accordion)
            ================================================================ */}
            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-canvas">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
                        {/* Left Editorial Engineering Summary Card */}
                        <div className="lg:col-span-5">
                            <div className="bg-forest text-white rounded-3xl p-8 sm:p-10 border border-forest-soft shadow-card relative overflow-hidden">
                                <div className="absolute inset-0 dark-grid-bg opacity-50 pointer-events-none" aria-hidden="true" />
                                <div className="relative z-10">
                                    <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-lime-brand text-xs font-semibold uppercase tracking-[0.14em] mb-6">
                                        <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                                        Engineering Discipline
                                    </span>

                                    <h3 className="font-heading text-2xl sm:text-3xl font-bold text-white leading-snug mb-4">
                                        Built on clarity, clean code, and direct technical accountability.
                                    </h3>

                                    <p className="text-sm sm:text-base text-white/75 leading-relaxed mb-8">
                                        You collaborate directly with engineers who care about how your product performs six months and two years after launch—not just on demo day.
                                    </p>

                                    <ul className="space-y-3.5 border-t border-white/10 pt-6 text-sm text-white/85">
                                        {[
                                            'Full source code & repository ownership',
                                            'Clean documentation & handover architecture',
                                            'Security, accessibility & performance basics built in',
                                            'Honest scoping without inflated claims',
                                        ].map((point) => (
                                            <li key={point} className="flex items-start gap-2.5">
                                                <CheckCircle2
                                                    className="w-4 h-4 text-lime-brand shrink-0 mt-0.5"
                                                    aria-hidden="true"
                                                />
                                                <span>{point}</span>
                                            </li>
                                        ))}
                                    </ul>

                                    <div className="mt-8">
                                        <Button href="/why-us" variant="lime" size="md" arrow>
                                            Why Work With Us
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right Interactive Accordion */}
                        <div className="lg:col-span-7">
                            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-sage mb-3">
                                <span className="w-1.5 h-1.5 rounded-full bg-forest" aria-hidden="true" />
                                <span>Why Codiora Tech</span>
                            </div>
                            <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-[-0.025em] leading-[1.12] text-forest mb-8">
                                Engineered for reliability and long-term product value.
                            </h2>

                            <div className="divide-y divide-line border-y border-line bg-white rounded-3xl px-6 sm:px-8 shadow-soft">
                                {DIFFERENTIATORS.map((item, idx) => {
                                    const isOpen = openDiff === idx;
                                    return (
                                        <div key={item.title} className="py-1">
                                            <button
                                                type="button"
                                                aria-expanded={isOpen}
                                                onClick={() => setOpenDiff(isOpen ? -1 : idx)}
                                                className="w-full py-4.5 py-4 flex items-center justify-between gap-4 text-left group"
                                            >
                                                <span className="font-heading text-base sm:text-lg font-bold text-forest group-hover:text-sage transition-colors">
                                                    {item.title}
                                                </span>
                                                <span
                                                    className={`w-8 h-8 rounded-full border flex items-center justify-center shrink-0 transition-all ${
                                                        isOpen
                                                            ? 'bg-forest border-forest text-lime-brand rotate-180'
                                                            : 'bg-canvas border-line text-forest'
                                                    }`}
                                                >
                                                    <ChevronDown className="w-4 h-4" aria-hidden="true" />
                                                </span>
                                            </button>

                                            <AnimatePresence initial={false}>
                                                {isOpen && (
                                                    <motion.div
                                                        initial={{ height: 0, opacity: 0 }}
                                                        animate={{ height: 'auto', opacity: 1 }}
                                                        exit={{ height: 0, opacity: 0 }}
                                                        transition={{ duration: 0.22 }}
                                                        className="overflow-hidden"
                                                    >
                                                        <p className="pb-5 text-sm sm:text-[15px] text-ink-muted leading-relaxed pr-8">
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
                </div>
            </section>

            {/* ================================================================
                SECTION 8: TECHNOLOGY EXPERTISE
            ================================================================ */}
            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-white border-t border-line">
                <div className="max-w-7xl mx-auto">
                    <SectionHeader
                        eyebrow="Technology Stack"
                        title="Modern tools chosen for clarity and durability."
                        description="We work across established open-source frameworks, cloud platforms, and AI ecosystems—selecting the right stack for each project's constraints."
                        action={
                            <Button href="/expertise" variant="secondary" size="md" arrow>
                                Explore Tech Stack
                            </Button>
                        }
                        className="mb-12"
                    />

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {TECHNOLOGY_GROUPS.map((group, idx) => {
                            const Icon = group.icon;
                            const spanTwo = idx === 3; // Give AI & Automation balanced editorial breathing room on desktop
                            return (
                                <div
                                    key={group.name}
                                    className={`bg-canvas border border-line rounded-3xl p-6 sm:p-7 hover:bg-white hover:border-forest/20 hover:shadow-soft transition-all ${
                                        spanTwo ? 'lg:col-span-2' : ''
                                    }`}
                                >
                                    <div className="flex items-center gap-3 mb-4">
                                        <div className="w-10 h-10 rounded-2xl bg-white border border-line flex items-center justify-center text-forest">
                                            <Icon className="w-5 h-5" aria-hidden="true" />
                                        </div>
                                        <div>
                                            <h3 className="font-heading text-lg font-bold text-forest">
                                                {group.name}
                                            </h3>
                                        </div>
                                    </div>

                                    <p className="text-sm text-ink-muted leading-relaxed mb-5">
                                        {group.summary}
                                    </p>

                                    <div className="flex flex-wrap gap-2">
                                        {group.items.map((tech) => (
                                            <TechBadge key={tech} variant="white">
                                                {tech}
                                            </TechBadge>
                                        ))}
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    <p className="mt-6 text-xs text-ink-muted">
                        Technology names represent tools and frameworks our engineers build with; Codiora Tech operates as an independent engineering company.
                    </p>
                </div>
            </section>

            {/* ================================================================
                SECTION 9: ENGAGEMENT CTA
            ================================================================ */}
            <CtaSection
                eyebrow="Start a Project"
                title="Have an idea worth building?"
                description="Let's turn your next big idea into a reliable digital product."
                primaryLabel="Let's Talk"
                primaryHref="/contact"
                secondaryLabel="Explore Our Work"
                secondaryHref="/portfolio"
            />
        </>
    );
}
