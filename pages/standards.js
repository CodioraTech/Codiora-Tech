import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
    CheckCircle2,
    Cloud,
    Code2,
    Cpu,
    FileText,
    Layers,
    ShieldCheck,
    Star,
} from 'lucide-react';
import SEO from '@/components/SEO';
import PageHeader from '@/components/ui/PageHeader';
import SectionHeader from '@/components/ui/SectionHeader';
import Button from '@/components/ui/Button';
import CtaSection from '@/components/ui/CtaSection';
import {
    ScrollReveal,
    StaggerContainer,
    StaggerItem,
} from '@/components/ui/MotionPrimitives';
import { ENGINEERING_STANDARDS } from '@/lib/standards';

const STANDARD_ICONS = {
    code: Code2,
    cpu: Cpu,
    cloud: Cloud,
    design: Layers,
    shield: ShieldCheck,
    file: FileText,
};

const BENCHMARKS = [
    { value: '06', label: 'Core Engineering Pillars' },
    { value: '5 / 5', label: 'Verification Discipline' },
    { value: '100%', label: 'Client Code Ownership' },
    { value: 'AA', label: 'WCAG 2.1 Accessibility Target' },
];

const RELEASE_GATES = [
    {
        step: '01',
        title: 'Lint & Production Build Checks',
        desc: 'Every merge passes automated ESLint inspection, clean production compilation, and dependency hygiene verification before staging deployment.',
    },
    {
        step: '02',
        title: 'Automated Playwright & WCAG QA',
        desc: 'Key routes, responsive breakpoints from 320px to 1920px, keyboard navigation, and accessibility rules are validated automatically.',
    },
    {
        step: '03',
        title: 'Security & API Hardening Review',
        desc: 'Input validation, rate limiting, HTTP security headers, and server-side secret boundaries are checked prior to public release.',
    },
    {
        step: '04',
        title: 'Runbook & Repository Handover',
        desc: 'Clean Git history, architecture documentation, environment checklists, and direct walkthroughs ensure zero operational lock-in.',
    },
];

function AnimatedRim({ active, reducedMotion }) {
    if (!active) return null;
    return (
        <motion.div
            layoutId={reducedMotion ? undefined : 'standards-page-rim'}
            aria-hidden="true"
            transition={
                reducedMotion
                    ? { duration: 0.15 }
                    : { type: 'spring', stiffness: 300, damping: 28 }
            }
            className="pointer-events-none absolute -inset-[2px] rounded-[25px] p-[2px] bg-[linear-gradient(135deg,rgba(255,255,255,0.65)_0%,#C7D3C4_22%,#8F9F8B_50%,#EFF3EE_78%,#B7C4B4_100%)] shadow-[0_24px_46px_-24px_rgba(92,118,88,0.34)] z-0"
        >
            <div className="w-full h-full rounded-[23px] bg-gradient-to-b from-[#F5F9F2] via-[#F9FBF7] to-[#F4F8F1]" />
        </motion.div>
    );
}

export default function Standards() {
    const prefersReducedMotion = useReducedMotion();
    const [activeIdx, setActiveIdx] = useState(0);

    return (
        <>
            <SEO
                title="Our Engineering Standards | Codiora Tech"
                description="Explore the six 5-star engineering, AI, cloud, accessibility, security, and handover standards behind every digital product built by Codiora Tech."
                canonicalPath="/standards"
                breadcrumbs={[{ label: 'Our Standards', href: '/standards' }]}
            />

            <PageHeader
                eyebrow="Our Standards"
                title="Standards that speak volumes across every release."
                description="Great digital products are the result of consistent engineering discipline, not last-minute fixes. Here are the concrete standards we enforce across software, AI, cloud, design, and handover."
                breadcrumbs={[{ label: 'Our Standards', href: '/standards' }]}
                actions={
                    <>
                        <Button href="/contact" variant="primary" size="md" arrow>
                            Start a Project
                        </Button>
                        <Button href="/process" variant="secondary" size="md">
                            Development Process
                        </Button>
                    </>
                }
            />

            {/* Architectural Benchmark Strip */}
            <section className="py-10 sm:py-12 px-5 sm:px-6 lg:px-8 bg-white border-b border-line">
                <StaggerContainer
                    stagger={0.08}
                    className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-6 lg:divide-x divide-line"
                >
                    {BENCHMARKS.map((item, idx) => (
                        <StaggerItem
                            key={item.label}
                            y={14}
                            className={idx > 0 ? 'lg:pl-8' : ''}
                        >
                            <div className="font-heading text-3xl sm:text-4xl font-medium tracking-[-0.03em] text-[#0D1410]">
                                {item.value}
                            </div>
                            <p className="mt-1.5 text-xs sm:text-sm text-ink-muted">
                                {item.label}
                            </p>
                        </StaggerItem>
                    ))}
                </StaggerContainer>
            </section>

            {/* Six Detailed 5-Star Engineering Standards */}
            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-[#FAFBF8]">
                <div className="max-w-7xl mx-auto">
                    <SectionHeader
                        eyebrow="Quality Pillars"
                        title="Six non-negotiable standards built into every engagement."
                        description="Each discipline follows clear, verifiable engineering benchmarks rather than vague agency promises."
                        className="mb-12 sm:mb-14"
                    />

                    <StaggerContainer
                        stagger={0.08}
                        className="grid grid-cols-1 md:grid-cols-2 gap-6"
                        onMouseLeave={() => setActiveIdx(0)}
                    >
                        {ENGINEERING_STANDARDS.map((card, idx) => {
                            const Icon = STANDARD_ICONS[card.iconKey] || Code2;
                            const isHighlighted = activeIdx === idx;

                            return (
                                <StaggerItem key={card.slug} y={22}>
                                    <article
                                        onMouseEnter={() => setActiveIdx(idx)}
                                        className={`relative rounded-[24px] p-7 sm:p-9 flex flex-col justify-between h-full transition-transform duration-300 ${
                                            isHighlighted
                                                ? '-translate-y-1'
                                                : 'bg-white border border-line'
                                        }`}
                                    >
                                        <AnimatedRim
                                            active={isHighlighted}
                                            reducedMotion={prefersReducedMotion}
                                        />

                                        <div className="relative z-10">
                                            <div className="flex items-center justify-between gap-4 mb-6">
                                                <div className="flex items-center gap-3.5">
                                                    <div className="w-12 h-12 rounded-full bg-[#E5EFE0] border border-[#D4E3CC] text-forest flex items-center justify-center shrink-0">
                                                        <Icon className="w-5 h-5" aria-hidden="true" />
                                                    </div>
                                                    <div>
                                                        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-sage">
                                                            Standard {card.step}
                                                        </p>
                                                        <h2 className="font-heading text-xl sm:text-2xl font-medium tracking-[-0.02em] text-[#0D1410]">
                                                            {card.owner}
                                                        </h2>
                                                    </div>
                                                </div>

                                                <div
                                                    role="img"
                                                    className="flex items-center gap-1 shrink-0"
                                                    aria-label="5 out of 5 engineering standard"
                                                >
                                                    {[0, 1, 2, 3, 4].map((starIdx) => (
                                                        <Star
                                                            key={starIdx}
                                                            className="w-4 h-4 fill-[#8EA580] text-[#8EA580]"
                                                            aria-hidden="true"
                                                        />
                                                    ))}
                                                </div>
                                            </div>

                                            <p className="text-xs font-medium uppercase tracking-wider text-ink-muted mb-3">
                                                {card.role}
                                            </p>

                                            <p className="text-sm sm:text-[15px] text-[#3E4A42] leading-[1.7] mb-6">
                                                &ldquo;{card.statement}&rdquo;
                                            </p>

                                            <div className="pt-5 border-t border-line">
                                                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-sage mb-3">
                                                    Verification Checklist
                                                </p>
                                                <ul className="space-y-2.5">
                                                    {card.checklist.map((item) => (
                                                        <li
                                                            key={item}
                                                            className="flex items-start gap-2.5 text-xs sm:text-sm text-ink-secondary leading-relaxed"
                                                        >
                                                            <CheckCircle2
                                                                className="w-4 h-4 text-sage shrink-0 mt-0.5"
                                                                aria-hidden="true"
                                                            />
                                                            <span>{item}</span>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        </div>
                                    </article>
                                </StaggerItem>
                            );
                        })}
                    </StaggerContainer>
                </div>
            </section>

            {/* Dark-Forest Release Verification Protocol */}
            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-white border-t border-line">
                <div className="max-w-7xl mx-auto">
                    <ScrollReveal y={22}>
                        <div className="rounded-[32px] bg-[#17221B] text-white p-7 sm:p-12 lg:p-14 shadow-elevated">
                            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-10 sm:mb-12">
                                <div className="lg:col-span-7">
                                    <span className="inline-block text-xs font-semibold uppercase tracking-[0.14em] text-lime-brand mb-3">
                                        Release Protocol
                                    </span>
                                    <h2 className="font-heading text-3xl sm:text-4xl lg:text-[2.75rem] font-medium tracking-[-0.03em] leading-[1.1] text-white">
                                        How every release gets verified before launch.
                                    </h2>
                                </div>
                                <div className="lg:col-span-5">
                                    <p className="text-sm sm:text-[15px] text-white/75 leading-relaxed">
                                        Before any staging build promotes to production, our team walks through four mandatory quality, security, and handover checks.
                                    </p>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                                {RELEASE_GATES.map((gate) => (
                                    <div
                                        key={gate.step}
                                        className="rounded-2xl bg-white/[0.06] border border-white/10 p-6"
                                    >
                                        <span className="inline-block font-heading text-2xl sm:text-3xl font-medium text-lime-brand mb-4">
                                            {gate.step}
                                        </span>
                                        <h3 className="font-heading text-lg font-medium text-white mb-2.5">
                                            {gate.title}
                                        </h3>
                                        <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
                                            {gate.desc}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </ScrollReveal>
                </div>
            </section>

            <CtaSection
                eyebrow="Build With Confidence"
                title="Ready to Hold Your Next Digital Product to Higher Standards?"
                description="Share your software, AI, or cloud roadmap and our engineers will respond directly with clear architectural guidance."
                primaryLabel="Start a Project"
                primaryHref="/contact"
            />
        </>
    );
}
