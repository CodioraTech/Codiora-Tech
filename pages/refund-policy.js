import Link from 'next/link';
import {
    ArrowRight,
    CheckCircle2,
    CreditCard,
    FileCheck2,
    Mail,
    RefreshCw,
    ShieldCheck,
} from 'lucide-react';
import SEO from '@/components/SEO';
import PageHeader from '@/components/ui/PageHeader';
import CtaSection from '@/components/ui/CtaSection';
import { StaggerContainer, StaggerItem } from '@/components/ui/MotionPrimitives';
import { SITE_CONFIG } from '@/lib/siteConfig';

const REFUND_PILLARS = [
    { icon: RefreshCw, value: 'Pre-Kickoff', label: 'Unused Advance Deposits Refundable' },
    { icon: CheckCircle2, value: 'Milestone', label: 'Clear Phase-by-Phase Approvals' },
    { icon: ShieldCheck, value: 'Fair Billing', label: 'Unstarted Work Always Protected' },
    { icon: CreditCard, value: 'Original Method', label: 'Approved Refunds Returned Cleanly' },
];

const REFUND_SECTIONS = [
    {
        id: 'general-principle',
        number: '01',
        title: 'General Principle',
        body: 'Software engineering and AI consulting services involve dedicated technical time and milestone deliverables. Specific refund and cancellation terms are defined in each signed Statement of Work (SOW). Where not superseded by a signed contract, the clear guidelines below apply.',
    },
    {
        id: 'pre-kickoff',
        number: '02',
        title: 'Pre-Kickoff Cancellation',
        body: 'If a project is cancelled in writing before discovery or engineering work has commenced, unused advance deposits are eligible for refund minus any non-recoverable third-party payment processing fees.',
    },
    {
        id: 'milestones',
        number: '03',
        title: 'Milestone-Based Engagements',
        body: 'Once a project milestone has been delivered and approved, fees paid for that completed phase are non-refundable. If an engagement is paused or terminated mid-project, only completed work and approved expenses up to the written cancellation date are billed, and any unused prepaid balance for unstarted milestones is refunded.',
    },
    {
        id: 'third-party-costs',
        number: '04',
        title: 'Third-Party Infrastructure & Licenses',
        body: 'Third-party cloud hosting charges, domain registrations, API credits, or external software licenses purchased directly on a client behalf are governed by the respective vendor billing policies and are non-refundable through Codiora Tech.',
    },
    {
        id: 'review-process',
        number: '05',
        title: 'Requesting a Billing Review or Cancellation',
        body: `To request a cancellation review or discuss a billing concern, email ${SITE_CONFIG.contact.email} with your project reference and invoice details. Approved refunds are processed back to the original payment method with written confirmation.`,
    },
];

export default function RefundPolicy() {
    return (
        <>
            <SEO
                title="Refund Policy | Codiora Tech"
                description="Review Codiora Tech's clear refund and cancellation principles for software development and AI engineering engagements."
                canonicalPath="/refund-policy"
                breadcrumbs={[{ label: 'Refund Policy', href: '/refund-policy' }]}
            />

            <PageHeader
                eyebrow="Legal"
                title="Refund Policy"
                description="Clear, fair principles covering project deposits, milestone approvals, third-party costs, and cancellations."
                breadcrumbs={[{ label: 'Refund Policy', href: '/refund-policy' }]}
                compact
            />

            {/* Refund Summary Strip */}
            <section className="bg-white border-b border-line py-8 sm:py-10 px-5 sm:px-6 lg:px-8">
                <StaggerContainer
                    stagger={0.07}
                    className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 lg:divide-x divide-line"
                >
                    {REFUND_PILLARS.map((item, idx) => {
                        const Icon = item.icon;
                        return (
                            <StaggerItem key={item.label} y={14} className={idx > 0 ? 'lg:pl-8' : ''}>
                                <div className="flex items-center gap-3 mb-2">
                                    <span className="w-9 h-9 rounded-full bg-[#E5EFE0] text-forest flex items-center justify-center shrink-0">
                                        <Icon className="w-4 h-4" aria-hidden="true" />
                                    </span>
                                    <span className="font-heading text-xl sm:text-2xl font-medium tracking-[-0.025em] text-[#0D1410]">
                                        {item.value}
                                    </span>
                                </div>
                                <p className="text-xs sm:text-sm text-ink-muted">{item.label}</p>
                            </StaggerItem>
                        );
                    })}
                </StaggerContainer>
            </section>

            {/* Structured Two-Column Editorial Clauses */}
            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-[#FAFBF8]">
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
                    <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
                        <div className="bg-white border border-line rounded-[24px] p-6 shadow-soft">
                            <h2 className="font-heading text-xs font-bold uppercase tracking-[0.14em] text-sage mb-4">
                                Policy Contents
                            </h2>
                            <nav aria-label="Refund policy sections">
                                <ol className="space-y-2.5">
                                    {REFUND_SECTIONS.map((sec) => (
                                        <li key={sec.id}>
                                            <a
                                                href={`#${sec.id}`}
                                                className="flex items-start gap-2.5 text-xs sm:text-sm text-ink-muted hover:text-forest transition-colors leading-snug"
                                            >
                                                <span className="font-heading font-bold text-sage shrink-0">
                                                    {sec.number}
                                                </span>
                                                <span>{sec.title}</span>
                                            </a>
                                        </li>
                                    ))}
                                </ol>
                            </nav>
                        </div>

                        <div className="bg-[#17221B] text-white rounded-[24px] p-6 shadow-card space-y-4">
                            <div className="w-10 h-10 rounded-xl bg-white/10 text-lime-brand flex items-center justify-center">
                                <Mail className="w-5 h-5" aria-hidden="true" />
                            </div>
                            <h3 className="font-heading text-lg font-medium text-white">
                                Billing &amp; Support
                            </h3>
                            <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
                                Reach our team at{' '}
                                <a
                                    href={`mailto:${SITE_CONFIG.contact.email}`}
                                    className="text-lime-brand font-semibold hover:underline"
                                >
                                    {SITE_CONFIG.contact.email}
                                </a>{' '}
                                or call{' '}
                                <a href={SITE_CONFIG.contact.phoneHref} className="text-white underline">
                                    {SITE_CONFIG.contact.phoneDisplay}
                                </a>
                                .
                            </p>
                            <Link
                                href="/terms-conditions"
                                className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-white hover:bg-[#D5E8C7] text-forest text-xs font-semibold transition-colors"
                            >
                                <FileCheck2 className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>Terms of Service</span>
                                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                            </Link>
                        </div>
                    </aside>

                    <div className="lg:col-span-8 space-y-6">
                        {REFUND_SECTIONS.map((sec) => (
                            <article
                                key={sec.id}
                                id={sec.id}
                                className="scroll-mt-28 bg-white border border-line rounded-[26px] p-7 sm:p-9 shadow-soft"
                            >
                                <div className="flex items-center gap-3 mb-3.5">
                                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#E3EEDB] text-forest font-heading text-xs font-bold shrink-0">
                                        {sec.number}
                                    </span>
                                    <h2 className="font-heading text-xl sm:text-2xl font-medium tracking-[-0.02em] text-[#0D1410]">
                                        {sec.title}
                                    </h2>
                                </div>

                                <p className="text-sm sm:text-base text-ink-secondary leading-[1.75]">
                                    {sec.body}
                                </p>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            <CtaSection />
        </>
    );
}
