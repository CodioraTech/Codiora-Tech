import Link from 'next/link';
import {
    ArrowLeft,
    ArrowRight,
    CheckCircle2,
    FileText,
    Globe,
    Mail,
    Scale,
    ShieldCheck,
} from 'lucide-react';
import SEO from '@/components/SEO';
import PageHeader from '@/components/ui/PageHeader';
import CtaSection from '@/components/ui/CtaSection';
import { StaggerContainer, StaggerItem } from '@/components/ui/MotionPrimitives';
import { SITE_CONFIG } from '@/lib/siteConfig';

const TERMS_PILLARS = [
    { icon: FileText, value: '40 / 30 / 30', label: 'Structured Milestone Schedule' },
    { icon: ShieldCheck, value: 'Clear IP', label: 'Client Code & Platform Ownership' },
    { icon: Scale, value: 'Written SOW', label: 'Balanced Commercial Governance' },
    { icon: Globe, value: '30-Day Notice', label: 'Advance Material Revision Notice' },
];

const PAYMENT_PHASES = [
    {
        percent: '40%',
        title: 'Phase 1: Mobilization Deposit',
        desc: 'Required upfront to initiate the project, reserve team availability, and begin the discovery and design phase.',
    },
    {
        percent: '30%',
        title: 'Phase 2: Progress Milestone',
        desc: 'Due upon completion of 50% of the total scope, typically post-design approval or core development implementation.',
    },
    {
        percent: '30%',
        title: 'Phase 3: Final Delivery',
        desc: 'The final balance is due prior to server deployment, source code handover, or final credential transfer.',
    },
];

const LIABILITY_ITEMS = [
    {
        index: 'i',
        text: 'Your access to or use of or inability to access or use the Service.',
    },
    {
        index: 'ii',
        text: 'Any conduct or content of any third party on the Service.',
    },
    {
        index: 'iii',
        text: 'Any content obtained from the Service.',
    },
    {
        index: 'iv',
        text: 'Unauthorized access, use or alteration of your transmissions or content.',
    },
];

const TERMS_TOC = [
    { id: 'acceptance', number: '01', title: 'Acceptance of Terms' },
    { id: 'ip', number: '02', title: 'Intellectual Property' },
    { id: 'responsibilities', number: '03', title: 'User Responsibilities' },
    { id: 'payment-terms', number: '04', title: 'Payment Terms & Schedule' },
    { id: 'liability', number: '05', title: 'Limitation of Liability' },
    { id: 'governing-law', number: '06', title: 'Governing Law' },
    { id: 'changes', number: '07', title: 'Changes to Terms' },
    { id: 'termination', number: '08', title: 'Termination' },
];

export default function TermsConditions() {
    return (
        <>
            <SEO
                title="Terms of Service & Conditions | Codiora Tech"
                description="User Agreement and Terms & Conditions governing the Codiora Tech website, intellectual property, 40/30/30 milestone payments, liability, and project governance."
                canonicalPath="/terms-conditions"
                breadcrumbs={[{ label: 'Terms of Service', href: '/terms-conditions' }]}
            />

            <PageHeader
                eyebrow="User Agreement"
                title="Terms & Conditions"
                description="Clear terms governing your access to the Codiora Tech website, intellectual property rights, milestone billing schedules, and client engagement standards. Last Updated: January 14, 2026."
                breadcrumbs={[{ label: 'Terms of Service', href: '/terms-conditions' }]}
                compact
            />

            {/* Terms Summary Strip */}
            <section className="bg-white border-b border-line py-8 sm:py-10 px-5 sm:px-6 lg:px-8">
                <StaggerContainer
                    stagger={0.07}
                    className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 lg:divide-x divide-line"
                >
                    {TERMS_PILLARS.map((item, idx) => {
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
                                Last Updated
                            </p>
                            <p className="font-heading text-sm font-semibold text-forest mb-5">
                                January 14, 2026
                            </p>
                            <h2 className="font-heading text-xs font-bold uppercase tracking-[0.14em] text-sage mb-4 pt-4 border-t border-line">
                                Terms Index
                            </h2>
                            <nav aria-label="Terms and conditions sections">
                                <ol className="space-y-2.5">
                                    {TERMS_TOC.map((sec) => (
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
                                Questions About These Terms
                            </h3>
                            <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
                                Contact us at{' '}
                                <a
                                    href={`mailto:${SITE_CONFIG.contact.email}`}
                                    className="text-lime-brand font-semibold hover:underline"
                                >
                                    {SITE_CONFIG.contact.email}
                                </a>{' '}
                                or write to {SITE_CONFIG.location.fullAddress}.
                            </p>
                            <Link
                                href="/refund-policy"
                                className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-white hover:bg-[#D5E8C7] text-forest text-xs font-semibold transition-colors"
                            >
                                <span>Review Refund Policy</span>
                                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                            </Link>
                        </div>
                    </aside>

                    <div className="lg:col-span-8 space-y-6">
                        {/* 01. Acceptance of Terms */}
                        <article
                            id="acceptance"
                            className="scroll-mt-28 bg-white border border-line rounded-[26px] p-7 sm:p-9 shadow-soft"
                        >
                            <div className="flex items-center gap-3 mb-3.5">
                                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#E3EEDB] text-forest font-heading text-xs font-bold shrink-0">
                                    01
                                </span>
                                <h2 className="font-heading text-xl sm:text-2xl font-medium tracking-[-0.02em] text-[#0D1410]">
                                    Acceptance of Terms
                                </h2>
                            </div>
                            <p className="text-sm sm:text-base text-ink-secondary leading-[1.75]">
                                By accessing or using the website operated by {SITE_CONFIG.name} (&ldquo;we&rdquo;, &ldquo;us&rdquo;, or &ldquo;our&rdquo;) at {SITE_CONFIG.domain}, you agree to be bound by these Terms and Conditions and applicable laws. If you disagree with any part of the terms, then you may not access the Service. Commissioned software, AI, and consulting engagements may additionally be governed by a signed Master Services Agreement (MSA) or Statement of Work (SOW).
                            </p>
                        </article>

                        {/* 02. Intellectual Property */}
                        <article
                            id="ip"
                            className="scroll-mt-28 bg-white border border-line rounded-[26px] p-7 sm:p-9 shadow-soft"
                        >
                            <div className="flex items-center gap-3 mb-3.5">
                                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#E3EEDB] text-forest font-heading text-xs font-bold shrink-0">
                                    02
                                </span>
                                <h2 className="font-heading text-xl sm:text-2xl font-medium tracking-[-0.02em] text-[#0D1410]">
                                    Intellectual Property
                                </h2>
                            </div>
                            <p className="text-sm sm:text-base text-ink-secondary leading-[1.75]">
                                The Service and its original content, features, and functionality are and will remain the exclusive property of {SITE_CONFIG.name} and its licensors. The Service is protected by copyright, trademark, and other laws of both the United States and foreign countries. For commissioned client builds, full source code and intellectual property ownership transfer according to the agreed project contract upon completion of final milestone payments.
                            </p>
                        </article>

                        {/* 03. User Responsibilities */}
                        <article
                            id="responsibilities"
                            className="scroll-mt-28 bg-white border border-line rounded-[26px] p-7 sm:p-9 shadow-soft"
                        >
                            <div className="flex items-center gap-3 mb-3.5">
                                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#E3EEDB] text-forest font-heading text-xs font-bold shrink-0">
                                    03
                                </span>
                                <h2 className="font-heading text-xl sm:text-2xl font-medium tracking-[-0.02em] text-[#0D1410]">
                                    User Responsibilities
                                </h2>
                            </div>
                            <p className="text-sm sm:text-base text-ink-secondary leading-[1.75] mb-4">
                                When using our services, you agree not to:
                            </p>
                            <ul className="space-y-3 bg-[#F9FAF8] border border-line rounded-2xl p-5 sm:p-6">
                                {[
                                    'Use the service for any illegal or unauthorized purpose.',
                                    'Attempt to gain unauthorized access to any systems connected to our servers or circumvent API rate limits.',
                                    'Harass, abuse, insult, harm, defame, slander, disparage, or intimidate.',
                                    'Upload or transmit viruses, automated form spam, or malicious code.',
                                ].map((item) => (
                                    <li
                                        key={item}
                                        className="flex items-start gap-2.5 text-sm text-forest leading-relaxed"
                                    >
                                        <CheckCircle2
                                            className="w-4 h-4 text-sage shrink-0 mt-0.5"
                                            aria-hidden="true"
                                        />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </article>

                        {/* 04. Payment Terms & Schedule */}
                        <article
                            id="payment-terms"
                            className="scroll-mt-28 bg-white border border-line rounded-[26px] p-7 sm:p-9 shadow-soft"
                        >
                            <div className="flex items-center gap-3 mb-3.5">
                                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#E3EEDB] text-forest font-heading text-xs font-bold shrink-0">
                                    04
                                </span>
                                <h2 className="font-heading text-xl sm:text-2xl font-medium tracking-[-0.02em] text-[#0D1410]">
                                    Payment Terms &amp; Schedule
                                </h2>
                            </div>
                            <p className="text-sm sm:text-base text-ink-secondary leading-[1.75] mb-6">
                                Unless a custom schedule is mutually agreed in your Statement of Work (SOW), software, design, and AI engineering projects follow our transparent three-phase milestone schedule:
                            </p>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                {PAYMENT_PHASES.map((phase) => (
                                    <div
                                        key={phase.title}
                                        className="rounded-2xl bg-[#F9FAF8] border border-line p-5 flex flex-col justify-between"
                                    >
                                        <div>
                                            <p className="font-heading text-4xl font-medium tracking-[-0.03em] text-forest mb-3">
                                                {phase.percent}
                                            </p>
                                            <h3 className="font-heading text-sm font-semibold text-[#0D1410] mb-2">
                                                {phase.title}
                                            </h3>
                                            <p className="text-xs sm:text-[13px] text-ink-muted leading-relaxed">
                                                {phase.desc}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <p className="mt-5 text-xs sm:text-sm text-ink-muted leading-relaxed">
                                Informational content published on this website does not constitute a binding commercial quote. Final deliverables, scope, and timelines are always confirmed in writing prior to kickoff.
                            </p>
                        </article>

                        {/* 05. Limitation of Liability */}
                        <article
                            id="liability"
                            className="scroll-mt-28 bg-white border border-line rounded-[26px] p-7 sm:p-9 shadow-soft"
                        >
                            <div className="flex items-center gap-3 mb-3.5">
                                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#E3EEDB] text-forest font-heading text-xs font-bold shrink-0">
                                    05
                                </span>
                                <h2 className="font-heading text-xl sm:text-2xl font-medium tracking-[-0.02em] text-[#0D1410]">
                                    Limitation of Liability
                                </h2>
                            </div>
                            <p className="text-sm sm:text-base text-ink-secondary leading-[1.75] mb-5">
                                This website and its informational content (including responses from our AI assistant) are provided on an &ldquo;as is&rdquo; basis. In no event shall {SITE_CONFIG.name}, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from:
                            </p>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                                {LIABILITY_ITEMS.map((item) => (
                                    <div
                                        key={item.index}
                                        className="flex items-start gap-3 p-4 rounded-2xl bg-[#F9FAF8] border border-line text-sm text-ink-secondary leading-relaxed"
                                    >
                                        <span className="w-7 h-7 rounded-full bg-[#E5EFE0] text-forest font-heading text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                                            {item.index}
                                        </span>
                                        <span>{item.text}</span>
                                    </div>
                                ))}
                            </div>
                        </article>

                        {/* 06. Governing Law */}
                        <article
                            id="governing-law"
                            className="scroll-mt-28 bg-white border border-line rounded-[26px] p-7 sm:p-9 shadow-soft"
                        >
                            <div className="flex items-center gap-3 mb-3.5">
                                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#E3EEDB] text-forest font-heading text-xs font-bold shrink-0">
                                    06
                                </span>
                                <h2 className="font-heading text-xl sm:text-2xl font-medium tracking-[-0.02em] text-[#0D1410]">
                                    Governing Law
                                </h2>
                            </div>
                            <p className="text-sm sm:text-base text-ink-secondary leading-[1.75]">
                                These Terms shall be governed and construed in accordance with the laws of California, United States, without regard to its conflict of law provisions. Our failure to enforce any right or provision of these Terms will not be considered a waiver of those rights.
                            </p>
                        </article>

                        {/* 07. Changes to Terms */}
                        <article
                            id="changes"
                            className="scroll-mt-28 bg-white border border-line rounded-[26px] p-7 sm:p-9 shadow-soft"
                        >
                            <div className="flex items-center gap-3 mb-3.5">
                                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#E3EEDB] text-forest font-heading text-xs font-bold shrink-0">
                                    07
                                </span>
                                <h2 className="font-heading text-xl sm:text-2xl font-medium tracking-[-0.02em] text-[#0D1410]">
                                    Changes to Terms
                                </h2>
                            </div>
                            <p className="text-sm sm:text-base text-ink-secondary leading-[1.75]">
                                We reserve the right, at our sole discretion, to modify or replace these Terms at any time. If a revision is material we will try to provide at least 30 days notice prior to any new terms taking effect. What constitutes a material change will be determined at our sole discretion. Continued use of the site following updates indicates acceptance of the revised Terms.
                            </p>
                        </article>

                        {/* 08. Termination */}
                        <article
                            id="termination"
                            className="scroll-mt-28 bg-white border border-line rounded-[26px] p-7 sm:p-9 shadow-soft"
                        >
                            <div className="flex items-center gap-3 mb-3.5">
                                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#E3EEDB] text-forest font-heading text-xs font-bold shrink-0">
                                    08
                                </span>
                                <h2 className="font-heading text-xl sm:text-2xl font-medium tracking-[-0.02em] text-[#0D1410]">
                                    Termination
                                </h2>
                            </div>
                            <p className="text-sm sm:text-base text-ink-secondary leading-[1.75]">
                                We may terminate or suspend access to our Service immediately, without prior notice or liability, for any reason whatsoever, including without limitation if you breach the Terms. All provisions of the Terms which by their nature should survive termination shall survive termination, including, without limitation, ownership provisions, warranty disclaimers, indemnity and limitations of liability.
                            </p>
                        </article>

                        {/* Bottom Legal Navigation Row */}
                        <div className="pt-4 flex flex-wrap items-center justify-between gap-4">
                            <Link
                                href="/privacy-policy"
                                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-line hover:border-forest/30 text-sm font-semibold text-forest transition-colors"
                            >
                                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                                <span>Privacy Policy</span>
                            </Link>
                            <Link
                                href="/"
                                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#D5E8C7] hover:bg-lime-brand text-sm font-semibold text-forest transition-colors"
                            >
                                <span>Back to Home</span>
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
