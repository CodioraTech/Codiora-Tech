import { useState } from 'react';
import Link from 'next/link';
import {
    ArrowRight,
    CheckCircle2,
    Cookie,
    Database,
    Lock,
    Mail,
    ShieldCheck,
} from 'lucide-react';
import SEO from '@/components/SEO';
import PageHeader from '@/components/ui/PageHeader';
import CtaSection from '@/components/ui/CtaSection';
import { StaggerContainer, StaggerItem } from '@/components/ui/MotionPrimitives';
import { SITE_CONFIG } from '@/lib/siteConfig';

const PRIVACY_PILLARS = [
    { icon: Cookie, value: 'Consent-First', label: 'Analytics Stay Off Until Accepted' },
    { icon: ShieldCheck, value: 'Zero Resale', label: 'Never Sold to Third Parties' },
    { icon: Lock, value: 'HTTPS', label: 'Encrypted Transport & Headers' },
    { icon: Database, value: 'Direct Rights', label: 'Request Correction or Deletion' },
];

const PRIVACY_SECTIONS = [
    {
        id: 'overview',
        number: '01',
        title: 'Overview & Commitment',
        body: `${SITE_CONFIG.name} ("we", "our", or "us") respects your privacy and is committed to protecting personal information shared with us through ${SITE_CONFIG.domain}. This policy explains what information we collect, how it is used, and the choices available to you.`,
    },
    {
        id: 'collection',
        number: '02',
        title: 'Information We Collect',
        body: 'We collect only the information needed to communicate with prospective clients, respond to applications, and keep our platform secure.',
        bullets: [
            'Inquiry Information: Full name, work email, phone number, optional company name, project type, estimated budget, and project details submitted voluntarily via our contact or application forms.',
            'AI Assistant Messages: Messages sent to our website assistant to explore Codiora Tech services. Avoid sharing passwords, financial credentials, or confidential secrets in the public chat widget.',
            'Technical & Analytics Data: Essential server logs (such as IP-based rate-limiting metadata for abuse prevention) and optional website analytics via Google Tag Manager only when you explicitly grant consent.',
        ],
    },
    {
        id: 'usage',
        number: '03',
        title: 'How We Use Information',
        body: 'Data collected through our website is used strictly for clear operational and communication purposes.',
        bullets: [
            'Respond to project inquiries, technical scoping requests, and career or internship applications.',
            'Protect our API endpoints against automated abuse and spam through rate limiting and payload validation.',
            'Maintain site reliability, accessibility, and core technical performance.',
        ],
    },
    {
        id: 'cookies',
        number: '04',
        title: 'Cookies & Analytics Consent',
        body: 'Optional analytics scripts remain disabled by default until you explicitly choose "Accept All" in our cookie consent banner. You can reset your cookie preference at any time below.',
        hasCookieReset: true,
    },
    {
        id: 'security',
        number: '05',
        title: 'Data Security & Third-Party Services',
        body: 'We apply practical technical safeguards including HTTPS encryption, strict HTTP security headers, server-side input validation, and rate limiting. Contact form submissions may be transmitted via EmailJS, and AI assistant responses are processed through the Google Gemini API and Upstash Redis rate limiting. We never sell personal information to third parties.',
    },
    {
        id: 'rights',
        number: '06',
        title: 'Your Rights & Data Requests',
        body: `You may request access to, correction of, or deletion of personal contact details you have shared with us by emailing ${SITE_CONFIG.contact.email}. For project-level confidentiality and Mutual NDA terms, review our dedicated NDA policy.`,
    },
];

export default function PrivacyPolicy() {
    const [resetConfirmed, setResetConfirmed] = useState(false);

    const handleResetCookies = () => {
        if (typeof window !== 'undefined') {
            localStorage.removeItem('codiora_cookie_consent');
            window.dispatchEvent(new Event('cookie_consent_updated'));
            setResetConfirmed(true);
            setTimeout(() => window.location.reload(), 500);
        }
    };

    return (
        <>
            <SEO
                title="Privacy Policy | Codiora Tech"
                description="Read how Codiora Tech collects, uses, and protects personal data, inquiry submissions, and cookie preferences."
                canonicalPath="/privacy-policy"
                breadcrumbs={[{ label: 'Privacy Policy', href: '/privacy-policy' }]}
            />

            <PageHeader
                eyebrow="Legal"
                title="Privacy Policy"
                description="How Codiora Tech handles information submitted through our website, AI assistant, and project inquiries."
                breadcrumbs={[{ label: 'Privacy Policy', href: '/privacy-policy' }]}
                compact
            />

            {/* Privacy Summary Strip */}
            <section className="bg-white border-b border-line py-8 sm:py-10 px-5 sm:px-6 lg:px-8">
                <StaggerContainer
                    stagger={0.07}
                    className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 lg:divide-x divide-line"
                >
                    {PRIVACY_PILLARS.map((item, idx) => {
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
                    {/* Sticky Contents Sidebar */}
                    <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
                        <div className="bg-white border border-line rounded-[24px] p-6 shadow-soft">
                            <h2 className="font-heading text-xs font-bold uppercase tracking-[0.14em] text-sage mb-4">
                                Policy Contents
                            </h2>
                            <nav aria-label="Privacy policy sections">
                                <ol className="space-y-2.5">
                                    {PRIVACY_SECTIONS.map((sec) => (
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
                                Privacy Questions
                            </h3>
                            <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
                                For data requests or privacy inquiries, email our team directly at{' '}
                                <a
                                    href={`mailto:${SITE_CONFIG.contact.email}`}
                                    className="text-lime-brand font-semibold hover:underline"
                                >
                                    {SITE_CONFIG.contact.email}
                                </a>
                                .
                            </p>
                            <Link
                                href="/nda"
                                className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-white hover:bg-[#D5E8C7] text-forest text-xs font-semibold transition-colors"
                            >
                                <span>View Mutual NDA Policy</span>
                                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                            </Link>
                        </div>
                    </aside>

                    {/* Numbered Editorial Clause Cards */}
                    <div className="lg:col-span-8 space-y-6">
                        {PRIVACY_SECTIONS.map((sec) => (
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

                                {sec.bullets && (
                                    <ul className="mt-5 space-y-3 bg-[#F9FAF8] border border-line rounded-2xl p-5">
                                        {sec.bullets.map((item) => (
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
                                )}

                                {sec.hasCookieReset && (
                                    <div className="mt-5 pt-4 border-t border-line flex flex-wrap items-center justify-between gap-3">
                                        <span className="text-xs text-ink-muted">
                                            Manage your stored browser consent setting:
                                        </span>
                                        <button
                                            type="button"
                                            onClick={handleResetCookies}
                                            className="px-5 py-2.5 rounded-full bg-[#E3EEDB] hover:bg-lime-brand border border-[#CFE0C5] text-forest font-semibold text-xs transition-colors"
                                        >
                                            {resetConfirmed ? 'Preferences Resetting...' : 'Reset Cookie Preferences'}
                                        </button>
                                    </div>
                                )}
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            <CtaSection />
        </>
    );
}
