import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
    ArrowRight,
    Building2,
    CheckCircle2,
    ChevronDown,
    Cpu,
    FileCheck2,
    GitBranch,
    Rocket,
    ShieldCheck,
    XCircle,
} from 'lucide-react';
import SEO from '@/components/SEO';
import PageHeader from '@/components/ui/PageHeader';
import SectionHeader from '@/components/ui/SectionHeader';
import WhyCodiora from '@/components/WhyCodiora';
import Button from '@/components/ui/Button';
import CtaSection from '@/components/ui/CtaSection';
import {
    ScrollReveal,
    StaggerContainer,
    StaggerItem,
} from '@/components/ui/MotionPrimitives';

const TRUST_HIGHLIGHTS = [
    { value: '100%', label: 'Client Source Code & IP Ownership' },
    { value: '08', label: 'Defined Delivery & QA Stages' },
    { value: 'Direct', label: 'Access to Core Engineers' },
    { value: 'Mutual', label: 'NDA Available Before Discovery' },
];

const COMPARISON_ROWS = [
    {
        dimension: 'Who You Talk To',
        codiora: 'Direct collaboration with the software and AI engineers architecting your build.',
        typical: 'Account managers relaying requirements second-hand to rotating developers.',
    },
    {
        dimension: 'Architecture & Code Ownership',
        codiora: 'Open-source stack (React, Next.js, Node.js, Python, PostgreSQL) with 100% client repository ownership.',
        typical: 'Proprietary wrappers, undocumented templates, or unclear handover access.',
    },
    {
        dimension: 'AI & Automation Discipline',
        codiora: 'Grounded RAG pipelines, deterministic validation, rate limits, and honest human-in-the-loop fallbacks.',
        typical: 'Fragile prompt demos bundled without guardrails, latency budgets, or error recovery.',
    },
    {
        dimension: 'Visibility During Delivery',
        codiora: 'Written architecture specs, clean pull requests, and live staging links you can test weekly.',
        typical: 'Long silent periods followed by rushed last-minute previews before launch.',
    },
    {
        dimension: 'Security & Accessibility',
        codiora: 'Input validation, secret hygiene, security headers, responsive 320px to 1920px checks, and WCAG audits.',
        typical: 'Treated as optional post-launch add-ons or skipped to meet aggressive sales promises.',
    },
    {
        dimension: 'Confidentiality & NDA',
        codiora: 'Mutual NDA signed before discovery, isolated credentials, and zero client data used for AI training.',
        typical: 'Generic confidentiality notes with unclear internal access controls.',
    },
];

const PARTNER_PROFILES = [
    {
        icon: Rocket,
        tag: 'Founders & Startups',
        title: 'Launching a V1 product built to scale cleanly',
        desc: 'We help founders move from product idea to a clean, maintainable MVP without accumulating throwaway technical debt that forces an early rewrite.',
    },
    {
        icon: Building2,
        tag: 'Growing B2B & SaaS Teams',
        title: 'Modernizing legacy software and shipping faster',
        desc: 'We audit existing repositories, untangle backend and UI bottlenecks, upgrade frameworks safely, and ship reliable product features alongside your roadmap.',
    },
    {
        icon: Cpu,
        tag: 'Operations & AI Adopters',
        title: 'Embedding practical AI and workflow automation',
        desc: 'We connect LLM assistants, document pipelines, and API automations into real operational systems with clear human oversight and predictable security.',
    },
];

const WHY_FAQS = [
    {
        q: 'How do you keep remote engineering projects predictable across time zones?',
        a: 'We operate from Dhaka (GMT+6) and pair overlapping live call windows with concise written technical specs, clean pull requests, and live staging URLs so stakeholders always see concrete progress.',
    },
    {
        q: 'What happens if our internal engineers take over the codebase later?',
        a: 'Smooth handover is built into our workflow from day one. We use standard open-source frameworks, document every environment variable and setup step, and transfer full Git repository ownership.',
    },
    {
        q: 'Will you tell us if a project does not actually need AI?',
        a: 'Yes. We evaluate whether standard deterministic software or simple API automation solves the problem faster and more reliably before recommending LLMs or machine learning components.',
    },
    {
        q: 'Can we sign a Mutual NDA before sharing our product roadmap or repository?',
        a: 'Absolutely. You can review our full A-to-Z confidentiality framework on our NDA page and request a signed Mutual NDA before we look at any proprietary files.',
    },
];

export default function WhyUsPage() {
    const [openFaq, setOpenFaq] = useState(0);

    return (
        <>
            <SEO
                title="Why Codiora Tech | Engineering First Partner"
                description="Discover why startups and growing businesses partner with Codiora Tech for maintainable software, practical AI engineering, security discipline, and transparent delivery."
                canonicalPath="/why-us"
                breadcrumbs={[{ label: 'Why Codiora Tech', href: '/why-us' }]}
                schemaData={{ faqItems: WHY_FAQS }}
            />

            <PageHeader
                eyebrow="Why Codiora Tech"
                title="Thoughtful engineering without agency noise."
                description="We combine full stack software development, practical AI integration, and cloud infrastructure discipline with direct engineer communication and full code ownership."
                breadcrumbs={[{ label: 'Why Codiora Tech', href: '/why-us' }]}
                actions={
                    <>
                        <Button href="/contact" variant="primary" size="md" arrow>
                            Start a Conversation
                        </Button>
                        <Button href="/process" variant="secondary" size="md">
                            See Our Process
                        </Button>
                    </>
                }
            />

            {/* 4-Column Trust Highlights Strip */}
            <section className="bg-white border-b border-line py-8 sm:py-10 px-5 sm:px-6 lg:px-8">
                <StaggerContainer
                    stagger={0.08}
                    className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 lg:divide-x divide-line"
                >
                    {TRUST_HIGHLIGHTS.map((item, idx) => (
                        <StaggerItem
                            key={item.label}
                            y={14}
                            className={idx > 0 ? 'lg:pl-8' : ''}
                        >
                            <div className="font-heading text-3xl sm:text-4xl font-medium tracking-[-0.03em] text-[#0D1410]">
                                {item.value}
                            </div>
                            <p className="mt-1.5 text-xs sm:text-sm text-ink-muted">{item.label}</p>
                        </StaggerItem>
                    ))}
                </StaggerContainer>
            </section>

            {/* Partnership Philosophy Split Section */}
            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-white">
                <div className="max-w-7xl mx-auto">
                    <SectionHeader
                        eyebrow="Partnership"
                        title="Built on technical trust and measurable engineering craft."
                        description="Choosing a software partner is really choosing how cleanly your product will scale a year after launch."
                        className="mb-12 sm:mb-14"
                    />

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                        <ScrollReveal y={22} className="lg:col-span-5">
                            <div className="relative aspect-[4/3.4] w-full rounded-[28px] overflow-hidden border border-line bg-surface-muted shadow-card">
                                <Image
                                    src="/images/why/why.webp"
                                    alt="Codiora Tech client partnership and technical collaboration"
                                    fill
                                    priority
                                    sizes="(max-width: 1024px) 100vw, 42vw"
                                    className="object-cover object-top"
                                />
                            </div>
                        </ScrollReveal>

                        <ScrollReveal y={22} delay={0.08} className="lg:col-span-7 space-y-5">
                            <div className="bg-[#F9FAF8] border border-line rounded-[24px] p-7 sm:p-8 space-y-4">
                                <h3 className="font-heading text-xl sm:text-2xl font-medium tracking-[-0.02em] text-[#0D1410]">
                                    Direct access to the builders, zero bloated overhead.
                                </h3>
                                <p className="text-sm sm:text-[15px] text-ink-muted leading-[1.72]">
                                    Many software agencies win engagements with senior presenters and hand implementation off to disconnected teams. At Codiora Tech, the engineers who scope your architecture, challenge risky assumptions, and review pull requests are the same people shipping your software.
                                </p>
                                <p className="text-sm sm:text-[15px] text-ink-muted leading-[1.72]">
                                    Every decision is documented clearly so your team understands why a database schema, AI retrieval pattern, or cloud setup was chosen and how to evolve it confidently.
                                </p>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                <div className="bg-[#EEF4E9] border border-[#D4E3CC] rounded-[20px] p-5">
                                    <GitBranch className="w-5 h-5 text-forest mb-3" aria-hidden="true" />
                                    <p className="font-heading text-sm font-semibold text-[#0D1410]">Clean Git Handover</p>
                                    <p className="text-xs text-forest/80 mt-1">Readable commits, env docs, and zero lock-in.</p>
                                </div>
                                <div className="bg-[#F9FAF8] border border-line rounded-[20px] p-5">
                                    <ShieldCheck className="w-5 h-5 text-sage mb-3" aria-hidden="true" />
                                    <p className="font-heading text-sm font-semibold text-[#0D1410]">Security Defaults</p>
                                    <p className="text-xs text-ink-muted mt-1">Validation, rate limits, and hardened headers.</p>
                                </div>
                                <div className="bg-[#F9FAF8] border border-line rounded-[20px] p-5">
                                    <FileCheck2 className="w-5 h-5 text-sage mb-3" aria-hidden="true" />
                                    <p className="font-heading text-sm font-semibold text-[#0D1410]">Mutual NDA Ready</p>
                                    <p className="text-xs text-ink-muted mt-1">
                                        Read our full{' '}
                                        <Link href="/nda" className="font-semibold text-forest underline underline-offset-2">
                                            NDA policy
                                        </Link>
                                        .
                                    </p>
                                </div>
                            </div>
                        </ScrollReveal>
                    </div>
                </div>
            </section>

            {/* Core Engineering Differentiators */}
            <WhyCodiora />

            {/* Side-by-Side Comparison Matrix */}
            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-white">
                <div className="max-w-7xl mx-auto">
                    <SectionHeader
                        eyebrow="Comparison"
                        title="How Codiora Tech compares to typical outsourcing."
                        description="A transparent look at the operational habits that protect your budget, code quality, and timeline."
                        className="mb-12 sm:mb-14"
                    />

                    <div className="space-y-4">
                        {COMPARISON_ROWS.map((row) => (
                            <div
                                key={row.dimension}
                                className="grid grid-cols-1 lg:grid-cols-12 gap-4 bg-[#F9FAF8] border border-line rounded-[24px] p-5 sm:p-6 items-center"
                            >
                                <div className="lg:col-span-3">
                                    <span className="font-heading text-base font-medium text-[#0D1410]">
                                        {row.dimension}
                                    </span>
                                </div>
                                <div className="lg:col-span-5 bg-[#EEF4E9] border border-[#D4E3CC] rounded-2xl p-4 flex items-start gap-3">
                                    <CheckCircle2 className="w-4 h-4 text-forest shrink-0 mt-0.5" aria-hidden="true" />
                                    <div>
                                        <p className="text-[11px] font-semibold uppercase tracking-wider text-forest mb-1">
                                            Codiora Tech
                                        </p>
                                        <p className="text-xs sm:text-sm text-forest/90 leading-relaxed">
                                            {row.codiora}
                                        </p>
                                    </div>
                                </div>
                                <div className="lg:col-span-4 bg-white border border-line rounded-2xl p-4 flex items-start gap-3">
                                    <XCircle className="w-4 h-4 text-ink-muted shrink-0 mt-0.5" aria-hidden="true" />
                                    <div>
                                        <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted mb-1">
                                            Typical Outsourcing
                                        </p>
                                        <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                                            {row.typical}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Dark-Forest "Who We Work Best With" Band */}
            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-[#FAFBF8] border-t border-line">
                <div className="max-w-7xl mx-auto">
                    <ScrollReveal y={22}>
                        <div className="rounded-[32px] bg-[#17221B] text-white p-7 sm:p-12 lg:p-14 shadow-elevated">
                            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-10 sm:mb-12">
                                <div className="lg:col-span-7">
                                    <span className="inline-block text-xs font-semibold uppercase tracking-[0.14em] text-lime-brand mb-3">
                                        Best Fit Partners
                                    </span>
                                    <h2 className="font-heading text-3xl sm:text-4xl font-medium tracking-[-0.03em] leading-[1.12] text-white">
                                        Teams that get the most value from working with us.
                                    </h2>
                                </div>
                                <div className="lg:col-span-5">
                                    <p className="text-sm sm:text-[15px] text-white/75 leading-relaxed">
                                        We partner best with leaders who care about durable architecture, honest technical trade offs, and long term product quality.
                                    </p>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                {PARTNER_PROFILES.map((item) => {
                                    const Icon = item.icon;
                                    return (
                                        <div
                                            key={item.tag}
                                            className="rounded-2xl bg-white/[0.06] border border-white/10 p-6 sm:p-7 flex flex-col justify-between"
                                        >
                                            <div>
                                                <div className="flex items-center justify-between gap-3 mb-5">
                                                    <span className="text-xs font-semibold text-lime-brand">
                                                        {item.tag}
                                                    </span>
                                                    <Icon className="w-4 h-4 text-white/75" aria-hidden="true" />
                                                </div>
                                                <h3 className="font-heading text-lg sm:text-xl font-medium text-white mb-2.5">
                                                    {item.title}
                                                </h3>
                                                <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
                                                    {item.desc}
                                                </p>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>

                            <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm text-white/75">
                                <span>Want to see how our 8-stage delivery workflow runs week to week?</span>
                                <Link
                                    href="/process"
                                    className="inline-flex items-center gap-1.5 font-semibold text-lime-brand hover:underline"
                                >
                                    <span>Explore Development Process</span>
                                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                                </Link>
                            </div>
                        </div>
                    </ScrollReveal>
                </div>
            </section>

            {/* Why Us FAQs */}
            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-white border-t border-line">
                <div className="max-w-4xl mx-auto">
                    <SectionHeader
                        eyebrow="Common Questions"
                        title="Answers before you kick off."
                        description="Straightforward clarity on handover, time zones, practical AI advice, and confidentiality."
                        className="mb-10 sm:mb-12"
                    />
                    <div className="divide-y divide-line border-t border-b border-line">
                        {WHY_FAQS.map((item, idx) => {
                            const isOpen = openFaq === idx;
                            return (
                                <div key={item.q}>
                                    <button
                                        type="button"
                                        aria-expanded={isOpen}
                                        onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                                        className="w-full py-5 sm:py-6 flex items-center justify-between gap-4 text-left group"
                                    >
                                        <span className="font-heading text-base sm:text-lg font-medium text-[#0D1410] group-hover:text-sage transition-colors">
                                            {item.q}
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
                                                <p className="pb-6 text-sm sm:text-[15px] text-ink-muted leading-relaxed max-w-3xl">
                                                    {item.a}
                                                </p>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            <CtaSection
                eyebrow="Start a Project"
                title="Ready to Work With a Focused Engineering Partner?"
                description="Share what you are building and let us propose a clear, maintainable technical path forward."
                primaryLabel="Get a Free Consultation"
                primaryHref="/contact"
            />
        </>
    );
}
