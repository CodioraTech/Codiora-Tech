import Link from 'next/link';
import {
    ArrowLeft,
    ArrowRight,
    CheckCircle2,
    Clock,
    CreditCard,
    FileCheck2,
    Mail,
    MapPin,
    RefreshCw,
    ShieldCheck,
} from 'lucide-react';
import SEO from '@/components/SEO';
import PageHeader from '@/components/ui/PageHeader';
import CtaSection from '@/components/ui/CtaSection';
import { StaggerContainer, StaggerItem } from '@/components/ui/MotionPrimitives';
import { SITE_CONFIG } from '@/lib/siteConfig';

const REFUND_PILLARS = [
    { icon: RefreshCw, value: '7 Days', label: 'Full Refund Before Work Starts' },
    { icon: CheckCircle2, value: '14 Days', label: 'Qualifying Standard Packages' },
    { icon: Clock, value: '5 to 10 Days', label: 'Processing Time After Approval' },
    { icon: CreditCard, value: '48 Hours', label: 'Cancellation Review Response' },
];

const REFUND_TOC = [
    { id: 'commitment', number: '01', title: 'Commitment to Satisfaction' },
    { id: 'general-guidelines', number: '02', title: 'General Refund Guidelines' },
    { id: 'service-policies', number: '03', title: 'Service Specific Policies' },
    { id: 'non-refundable', number: '04', title: 'Non Refundable Items' },
    { id: 'how-to-cancel', number: '05', title: 'How to Cancel' },
    { id: 'billing-disputes', number: '06', title: 'Billing Disputes' },
];

const SERVICE_POLICIES = [
    {
        code: 'A',
        title: 'Web & Mobile App Development',
        intro: 'Given the custom nature of development work, refunds are handled based on project phases:',
        items: [
            {
                label: 'Discovery Phase',
                text: 'If you cancel during the initial requirement gathering phase, 50% of the deposit is refundable.',
            },
            {
                label: 'Development Phase',
                text: 'Once the project architecture is approved and coding begins, the initial deposit becomes non refundable to cover resource allocation.',
            },
            {
                label: 'Milestone Payments',
                text: 'Payments made upon the completion and approval of specific milestones (e.g., Alpha Release, Beta Release) are final and non-refundable. Approval of a milestone implies satisfaction with the delivered work.',
            },
            {
                label: 'Bug Fixes',
                text: 'We provide a complimentary 30-day bug fix period post-launch. Issues found here are resolved free of charge, but do not qualify for cash refunds.',
            },
        ],
    },
    {
        code: 'B',
        title: 'UI/UX Design Services',
        intro: 'Design is subjective, and we offer revisions to ensure satisfaction. Refund rules are as follows:',
        items: [
            {
                label: 'Before First Draft',
                text: 'Full refund minus a 10% administration fee if cancelled before any concepts are presented.',
            },
            {
                label: 'After First Draft',
                text: 'If you are unhappy with the initial concepts and choose to terminate immediately, a 50% refund is available.',
            },
            {
                label: 'After Revisions',
                text: 'Once you have requested revisions or changes to a design, it is considered that you have accepted the creative direction. No refunds are available after the revision process starts.',
            },
        ],
    },
    {
        code: 'C',
        title: 'Digital Marketing & SEO',
        intro: 'Marketing involves third party costs and long term strategies:',
        items: [
            {
                label: 'Ad Spend',
                text: 'Payments made to third parties (Google Ads, Facebook Ads, etc.) are strictly non-refundable. We cannot recover funds paid to ad networks.',
            },
            {
                label: 'Management Fees',
                text: 'Service fees are non refundable once the campaign setup has begun.',
            },
            {
                label: 'SEO Services',
                text: 'SEO is a long term process. We do not guarantee specific rankings due to search engine algorithm updates. Therefore, SEO fees are generally non refundable once the monthly work has commenced.',
            },
        ],
    },
];

const NON_REFUNDABLE_ITEMS = [
    {
        title: 'Hostings & Domains',
        desc: 'Purchase of domain names, SSL certificates, or server hosting.',
    },
    {
        title: 'Third Party Licenses',
        desc: 'Themes, plugins, fonts, or stock images purchased specifically for your project.',
    },
    {
        title: 'Consultation Hourly',
        desc: 'Fees for consultation calls or workshops that have already taken place.',
    },
];

const CANCELLATION_STEPS = [
    `Send an email to ${SITE_CONFIG.contact.email}.`,
    'Use the subject line: "Cancellation Request - [Project Name/ID]".',
    'Briefly explain the reason for cancellation.',
    'Our team will review your request and contract terms within 48 hours.',
];

export default function RefundPolicy() {
    return (
        <>
            <SEO
                title="Refund & Cancellation Policy | Codiora Tech"
                description="Comprehensive details on Codiora Tech billing integrity, transparency, 7-day and 14-day refund guidelines, service specific policies, and cancellation procedures."
                canonicalPath="/refund-policy"
                breadcrumbs={[{ label: 'Refund Policy', href: '/refund-policy' }]}
            />

            <PageHeader
                eyebrow="Legal Framework"
                title="Refund & Cancellation"
                description="Comprehensive details on our billing integrity, transparency, and refund procedures. Effective Date: January 18, 2026."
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
                            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-muted mb-1">
                                Effective Date
                            </p>
                            <p className="font-heading text-sm font-semibold text-forest mb-5">
                                January 18, 2026
                            </p>
                            <h2 className="font-heading text-xs font-bold uppercase tracking-[0.14em] text-sage mb-4 pt-4 border-t border-line">
                                Policy Contents
                            </h2>
                            <nav aria-label="Refund policy sections">
                                <ol className="space-y-2.5">
                                    {REFUND_TOC.map((sec) => (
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
                            <div>
                                <h3 className="font-heading text-lg font-medium text-white">
                                    Codiora Tech Billing Support
                                </h3>
                                <p className="text-xs text-lime-brand font-medium mt-0.5">
                                    We are here to help you.
                                </p>
                            </div>
                            <div className="space-y-2 text-xs sm:text-sm text-white/80">
                                <a
                                    href={`mailto:${SITE_CONFIG.contact.email}`}
                                    className="flex items-center gap-2 text-lime-brand font-semibold hover:underline"
                                >
                                    <Mail className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                                    <span>{SITE_CONFIG.contact.email}</span>
                                </a>
                                <p className="flex items-start gap-2 text-white/75 leading-snug">
                                    <MapPin className="w-3.5 h-3.5 shrink-0 mt-0.5 text-lime-brand" aria-hidden="true" />
                                    <span>Gulshan Lake Drive Road, Dhaka, Bangladesh, 1212</span>
                                </p>
                            </div>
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
                        {/* 01. Commitment to Satisfaction */}
                        <article
                            id="commitment"
                            className="scroll-mt-28 bg-white border border-line rounded-[26px] p-7 sm:p-9 shadow-soft space-y-4"
                        >
                            <div className="flex items-center gap-3">
                                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#E3EEDB] text-forest font-heading text-xs font-bold shrink-0">
                                    01
                                </span>
                                <h2 className="font-heading text-xl sm:text-2xl font-medium tracking-[-0.02em] text-[#0D1410]">
                                    Commitment to Satisfaction
                                </h2>
                            </div>
                            <p className="text-sm sm:text-base text-ink-secondary leading-[1.75]">
                                At {SITE_CONFIG.name}, our primary goal is to provide exceptional software solutions that drive value for our clients. We believe in complete transparency regarding our billing, deliverables, and refund policies.
                            </p>
                            <p className="text-sm sm:text-base text-ink-secondary leading-[1.75]">
                                We encourage all clients to read this policy carefully before starting any project. By ensuring a clear understanding of our terms, we can maintain a healthy, trust based professional relationship.
                            </p>
                        </article>

                        {/* 02. General Refund Guidelines */}
                        <article
                            id="general-guidelines"
                            className="scroll-mt-28 bg-white border border-line rounded-[26px] p-7 sm:p-9 shadow-soft"
                        >
                            <div className="flex items-center gap-3 mb-5">
                                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#E3EEDB] text-forest font-heading text-xs font-bold shrink-0">
                                    02
                                </span>
                                <h2 className="font-heading text-xl sm:text-2xl font-medium tracking-[-0.02em] text-[#0D1410]">
                                    General Refund Guidelines
                                </h2>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="rounded-2xl bg-[#F9FAF8] border border-line p-5 space-y-3">
                                    <h3 className="font-heading text-base font-semibold text-forest">
                                        Refund Window
                                    </h3>
                                    <ul className="space-y-2.5 text-sm text-ink-secondary leading-relaxed">
                                        <li className="flex items-start gap-2">
                                            <span className="text-sage font-bold mt-0.5" aria-hidden="true">&#9657;</span>
                                            <span>
                                                <strong className="text-[#0D1410]">7 Days:</strong> Full refund for project deposits if no work has commenced.
                                            </span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <span className="text-sage font-bold mt-0.5" aria-hidden="true">&#9657;</span>
                                            <span>
                                                <strong className="text-[#0D1410]">14 Days:</strong> Money back guarantee for qualifying standard packages or SaaS subscriptions.
                                            </span>
                                        </li>
                                    </ul>
                                </div>

                                <div className="rounded-2xl bg-[#F9FAF8] border border-line p-5 space-y-3">
                                    <h3 className="font-heading text-base font-semibold text-forest">
                                        Processing Time
                                    </h3>
                                    <ul className="space-y-2.5 text-sm text-ink-secondary leading-relaxed">
                                        <li className="flex items-start gap-2">
                                            <span className="text-sage font-bold mt-0.5" aria-hidden="true">&#9657;</span>
                                            <span>Refunds are processed within 5 to 10 business days after approval.</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <span className="text-sage font-bold mt-0.5" aria-hidden="true">&#9657;</span>
                                            <span>The exact time for funds to appear depends on your bank or payment provider.</span>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </article>

                        {/* 03. Service-Specific Policies */}
                        <article
                            id="service-policies"
                            className="scroll-mt-28 bg-white border border-line rounded-[26px] p-7 sm:p-9 shadow-soft space-y-6"
                        >
                            <div className="flex items-center gap-3">
                                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#E3EEDB] text-forest font-heading text-xs font-bold shrink-0">
                                    03
                                </span>
                                <h2 className="font-heading text-xl sm:text-2xl font-medium tracking-[-0.02em] text-[#0D1410]">
                                    Service Specific Policies
                                </h2>
                            </div>

                            <div className="space-y-5">
                                {SERVICE_POLICIES.map((group) => (
                                    <div
                                        key={group.code}
                                        className="rounded-2xl bg-[#F9FAF8] border border-line p-5 sm:p-6 space-y-4"
                                    >
                                        <div>
                                            <h3 className="font-heading text-lg font-medium text-[#0D1410]">
                                                {group.code}. {group.title}
                                            </h3>
                                            <p className="text-sm text-ink-muted mt-1 leading-relaxed">
                                                {group.intro}
                                            </p>
                                        </div>
                                        <ul className="space-y-3 pt-3 border-t border-line/80">
                                            {group.items.map((item) => (
                                                <li
                                                    key={item.label}
                                                    className="flex items-start gap-2.5 text-sm text-ink-secondary leading-relaxed"
                                                >
                                                    <CheckCircle2
                                                        className="w-4 h-4 text-sage shrink-0 mt-0.5"
                                                        aria-hidden="true"
                                                    />
                                                    <span>
                                                        <strong className="text-[#0D1410]">
                                                            {item.label}:
                                                        </strong>{' '}
                                                        {item.text}
                                                    </span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                ))}
                            </div>
                        </article>

                        {/* 04. Non-Refundable Items */}
                        <article
                            id="non-refundable"
                            className="scroll-mt-28 bg-white border border-line rounded-[26px] p-7 sm:p-9 shadow-soft"
                        >
                            <div className="flex items-center gap-3 mb-5">
                                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#E3EEDB] text-forest font-heading text-xs font-bold shrink-0">
                                    04
                                </span>
                                <h2 className="font-heading text-xl sm:text-2xl font-medium tracking-[-0.02em] text-[#0D1410]">
                                    Non Refundable Items
                                </h2>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                {NON_REFUNDABLE_ITEMS.map((item) => (
                                    <div
                                        key={item.title}
                                        className="rounded-2xl bg-[#F9FAF8] border border-line p-5"
                                    >
                                        <ShieldCheck
                                            className="w-4 h-4 text-sage mb-3"
                                            aria-hidden="true"
                                        />
                                        <h3 className="font-heading text-sm font-semibold text-[#0D1410] mb-1.5">
                                            {item.title}
                                        </h3>
                                        <p className="text-xs sm:text-[13px] text-ink-muted leading-relaxed">
                                            {item.desc}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </article>

                        {/* 05. How to Cancel */}
                        <article
                            id="how-to-cancel"
                            className="scroll-mt-28 bg-white border border-line rounded-[26px] p-7 sm:p-9 shadow-soft"
                        >
                            <div className="flex items-center gap-3 mb-3.5">
                                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#E3EEDB] text-forest font-heading text-xs font-bold shrink-0">
                                    05
                                </span>
                                <h2 className="font-heading text-xl sm:text-2xl font-medium tracking-[-0.02em] text-[#0D1410]">
                                    How to Cancel
                                </h2>
                            </div>
                            <p className="text-sm sm:text-base text-ink-secondary leading-[1.75] mb-5">
                                To cancel a service, you must submit a formal request via email. Verbal cancellations over the phone or chat are not considered valid until confirmed in writing.
                            </p>
                            <ol className="space-y-3 bg-[#F9FAF8] border border-line rounded-2xl p-5 sm:p-6">
                                {CANCELLATION_STEPS.map((step, idx) => (
                                    <li
                                        key={step}
                                        className="flex items-start gap-3 text-sm text-forest leading-relaxed"
                                    >
                                        <span className="w-6 h-6 rounded-full bg-forest text-lime-brand font-heading text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                                            {idx + 1}
                                        </span>
                                        <span>{step}</span>
                                    </li>
                                ))}
                            </ol>
                        </article>

                        {/* 06. Billing Disputes */}
                        <article
                            id="billing-disputes"
                            className="scroll-mt-28 bg-white border border-line rounded-[26px] p-7 sm:p-9 shadow-soft space-y-5"
                        >
                            <div className="flex items-center gap-3">
                                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#E3EEDB] text-forest font-heading text-xs font-bold shrink-0">
                                    06
                                </span>
                                <h2 className="font-heading text-xl sm:text-2xl font-medium tracking-[-0.02em] text-[#0D1410]">
                                    Billing Disputes
                                </h2>
                            </div>
                            <p className="text-sm sm:text-base text-ink-secondary leading-[1.75]">
                                If you believe there has been a billing error, please contact us immediately. We operate in good faith and will work quickly to resolve any genuine mistakes.
                            </p>
                            <div className="rounded-2xl bg-[#EEF4E9] border border-[#D4E3CC] p-5 sm:p-6 space-y-1.5">
                                <h3 className="font-heading text-base font-semibold text-[#0D1410]">
                                    Codiora Tech Billing Support
                                </h3>
                                <p className="text-sm text-ink-secondary">We are here to help you.</p>
                                <p className="text-sm font-semibold text-forest">
                                    <a
                                        href={`mailto:${SITE_CONFIG.contact.email}`}
                                        className="underline decoration-lime-brand decoration-2 underline-offset-2"
                                    >
                                        {SITE_CONFIG.contact.email}
                                    </a>
                                </p>
                                <p className="text-xs sm:text-sm text-ink-muted">
                                    Gulshan Lake Drive Road, Dhaka, Bangladesh, 1212
                                </p>
                            </div>
                        </article>

                        {/* Bottom Legal Navigation Row */}
                        <div className="pt-4 flex flex-wrap items-center justify-between gap-4">
                            <Link
                                href="/"
                                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-line hover:border-forest/30 text-sm font-semibold text-forest transition-colors"
                            >
                                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                                <span>Back to Home</span>
                            </Link>
                            <Link
                                href="/contact"
                                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#D5E8C7] hover:bg-lime-brand text-sm font-semibold text-forest transition-colors"
                            >
                                <span>Contact Us</span>
                                <ArrowRight className="w-4 h-4" aria-hidden="true" />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            <CtaSection />
        </>
    );
}
