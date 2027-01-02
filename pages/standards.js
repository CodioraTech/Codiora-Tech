import Image from 'next/image';
import { CheckCircle2, Star } from 'lucide-react';
import SEO from '@/components/SEO';
import PageHeader from '@/components/ui/PageHeader';
import SectionHeader from '@/components/ui/SectionHeader';
import TechBadge from '@/components/ui/TechBadge';
import Button from '@/components/ui/Button';
import CtaSection from '@/components/ui/CtaSection';
import {
    ScrollReveal,
    StaggerContainer,
    StaggerItem,
} from '@/components/ui/MotionPrimitives';
import { CLIENT_REVIEWS } from '@/lib/standards';

const BENCHMARKS = [
    { value: '5.0', label: 'Client Delivery Standard' },
    { value: '100%', label: 'Client Code Ownership' },
    { value: 'NDA', label: 'Mutual Protection Up Front' },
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
        desc: 'Input validation, rate limiting, HTTP security headers, and server side secret boundaries are checked prior to public release.',
    },
    {
        step: '04',
        title: 'Runbook & Repository Handover',
        desc: 'Clean Git history, architecture documentation, environment checklists, and direct walkthroughs ensure zero operational lock-in.',
    },
];

export default function Standards() {
    return (
        <>
            <SEO
                title="Our Standards & Client Reviews | Codiora Tech"
                description="Read feedback from founders, CTOs, and operations leaders who partnered with Codiora Tech for custom software development, AI automation, ERP systems, and cloud engineering."
                canonicalPath="/standards"
                breadcrumbs={[{ label: 'Our Standards', href: '/standards' }]}
            />

            <PageHeader
                eyebrow="Our Standards"
                title="Standards that speak volumes across every client build."
                description="Read what CTOs, founders, and operations directors say about working directly with our engineering team across custom software, applied AI, automation, and cloud infrastructure."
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

            {/* Delivery Benchmark Strip */}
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
                            <div className="font-heading text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-[#0D1410]">
                                {item.value}
                            </div>
                            <p className="mt-1.5 text-xs sm:text-sm text-[#455048]">
                                {item.label}
                            </p>
                        </StaggerItem>
                    ))}
                </StaggerContainer>
            </section>

            {/* Case-Studies-Style Editorial Cards (Horizontal 2-Column Card Stack) */}
            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-[#FAFBF8]">
                <div className="max-w-7xl mx-auto">
                    <SectionHeader
                        eyebrow="Client Feedback"
                        title="Direct reviews from founders, CTOs, and product leaders."
                        description="Each card highlights the engagement focus, verified feedback, and concrete engineering standards delivered."
                        className="mb-12 sm:mb-14"
                    />

                    <div className="space-y-6 sm:space-y-7">
                        {CLIENT_REVIEWS.map((review, idx) => (
                            <ScrollReveal key={review.slug} y={20} amount={0.1}>
                                <article className="bg-white border border-line rounded-[26px] p-6 sm:p-8 lg:p-10 shadow-soft hover:border-forest/25 hover:shadow-card transition-all duration-300 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
                                    {/* Left Editorial Quote & Reviewer Column */}
                                    <div className="lg:col-span-7 flex flex-col justify-between gap-6">
                                        <div className="space-y-5">
                                            <div className="flex flex-wrap items-center gap-3">
                                                <span className="font-heading text-xs font-semibold text-sage tracking-[0.1em]">
                                                    {String(idx + 1).padStart(2, '0')}
                                                </span>
                                                <span className="text-[#CBD6C5]" aria-hidden="true">
                                                    /
                                                </span>
                                                <TechBadge variant="lime">{review.service}</TechBadge>
                                                <div
                                                    role="img"
                                                    className="flex items-center gap-0.5 ml-auto sm:ml-1"
                                                    aria-label="5 out of 5 client rating"
                                                >
                                                    {[0, 1, 2, 3, 4].map((starIdx) => (
                                                        <Star
                                                            key={starIdx}
                                                            className="w-4 h-4 fill-[#F5B301] text-[#F5B301]"
                                                            aria-hidden="true"
                                                        />
                                                    ))}
                                                </div>
                                            </div>

                                            <blockquote className="text-[15.5px] sm:text-[17px] text-[#26312A] leading-[1.72] max-w-[62ch]">
                                                &ldquo;{review.statement}&rdquo;
                                            </blockquote>
                                        </div>

                                        <div className="pt-5 border-t border-line flex items-center gap-4">
                                            <div className="relative w-12 h-12 rounded-full overflow-hidden border border-[#D4E3CC] bg-surface-muted shrink-0">
                                                <Image
                                                    src={review.avatar}
                                                    alt={`${review.name}, ${review.role}`}
                                                    fill
                                                    sizes="48px"
                                                    className="object-cover object-top"
                                                />
                                            </div>
                                            <div className="min-w-0">
                                                <h2 className="font-heading text-base font-semibold text-[#0D1410] truncate">
                                                    {review.name}
                                                </h2>
                                                <p className="text-xs sm:text-[13px] text-[#455048] truncate mt-0.5">
                                                    {review.role}
                                                </p>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Right Inset Soft-Sage Delivery Highlights Card */}
                                    <div className="lg:col-span-5 rounded-[20px] bg-gradient-to-br from-[#F2F7EE] via-[#F7FAF5] to-[#ECF3E7] border border-[#DCE7D4] p-6 sm:p-7 flex flex-col justify-center">
                                        <p className="font-heading text-[11px] font-semibold uppercase tracking-[0.14em] text-sage mb-4">
                                            Delivery Highlights
                                        </p>
                                        <ul className="space-y-3">
                                            {review.checklist.map((item) => (
                                                <li
                                                    key={item}
                                                    className="flex items-start gap-2.5 text-[14px] text-[#17221B] leading-[1.6]"
                                                >
                                                    <CheckCircle2
                                                        className="w-[18px] h-[18px] text-sage shrink-0 mt-0.5"
                                                        aria-hidden="true"
                                                    />
                                                    <span>{item}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </article>
                            </ScrollReveal>
                        ))}
                    </div>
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
                                    <h2 className="font-heading text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-[-0.03em] leading-[1.1] text-white">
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
                title="Ready to Partner With an Engineering Team You Can Rely On?"
                description="Share your software, AI, or cloud roadmap and our engineers will respond directly with clear architectural guidance."
                primaryLabel="Start a Project"
                primaryHref="/contact"
            />
        </>
    );
}
