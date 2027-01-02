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
    { icon: Cookie, value: 'Consent First', label: 'Analytics Stay Off Until Accepted' },
    { icon: ShieldCheck, value: 'Zero Resale', label: 'Never Sold to Third Parties' },
    { icon: Lock, value: 'HTTPS', label: 'Encrypted Transport & Headers' },
    { icon: Database, value: 'Direct Rights', label: 'GDPR & CCPA Data Requests' },
];

const PRIVACY_SECTIONS = [
    {
        id: 'overview',
        number: '01',
        title: 'Overview & Consent',
        paragraphs: [
            `At ${SITE_CONFIG.name} (codioratech.com), accessible from ${SITE_CONFIG.domain}/, one of our main priorities is the privacy of our visitors. This Privacy Policy document contains the types of information that are collected and recorded by ${SITE_CONFIG.name} and how we use it.`,
            'If you have additional questions or require more information about our Privacy Policy, do not hesitate to contact us. This Privacy Policy applies only to our online activities and is valid for visitors to our website with regard to the information that they share and/or collect on codioratech.com. This policy is not applicable to any information collected offline or via channels other than this website.',
            'Consent: By using our website, you hereby consent to our Privacy Policy and agree to its terms.',
        ],
    },
    {
        id: 'collection',
        number: '02',
        title: 'Information We Collect',
        paragraphs: [
            'The personal information that you are asked to provide, and the reasons why you are asked to provide it, will be made clear to you at the point we ask you to provide your personal information. We collect only the information needed to communicate with prospective clients, respond to applications, and keep our platform secure.',
        ],
        bullets: [
            'Direct Contact & Inquiries: If you contact us directly, we may receive your full name, work email address, phone number, optional company name, estimated budget, the contents of the message and/or attachments you send us, and any other information you choose to provide.',
            'Account Registration: If you register for an account or portal in the future, we may ask for contact information including name, company name, address, email address, and telephone number.',
            'AI Assistant Messages: Messages sent to our website assistant to explore Codiora Tech services. Avoid sharing passwords, financial credentials, or confidential secrets in the public chat widget.',
            'Technical & Analytics Data: Essential server logs (such as IP based rate limiting metadata for abuse prevention) and optional website analytics via Google Tag Manager only when you explicitly grant consent.',
        ],
    },
    {
        id: 'usage',
        number: '03',
        title: 'How We Use Your Information',
        paragraphs: [
            'We use the information we collect in various clear operational and communication ways, including to:',
        ],
        bullets: [
            'Provide, operate, and maintain our website.',
            'Improve, personalize, and expand our website.',
            'Understand and analyze how you use our website.',
            'Develop new products, services, features, and functionality.',
            'Communicate with you, either directly or through one of our partners, including for customer service, project scoping, career or internship applications, updates and other information relating to the website, and relevant marketing or promotional purposes.',
            'Send you emails and respond to your inquiries.',
            'Find and prevent fraud, automated spam, and API abuse.',
        ],
    },
    {
        id: 'log-files',
        number: '04',
        title: 'Log Files',
        paragraphs: [
            'codioratech.com follows a standard procedure of using log files. These files log visitors when they visit websites. All hosting companies do this as a part of hosting services analytics. The information collected by log files includes internet protocol (IP) addresses, browser type, Internet Service Provider (ISP), date and time stamp, referring/exit pages, and possibly the number of clicks.',
            'These are not linked to any information that is personally identifiable. The purpose of the information is for analyzing trends, administering the site, tracking users\' movement on the website, and gathering demographic information.',
        ],
    },
    {
        id: 'cookies',
        number: '05',
        title: 'Cookies & Web Beacons',
        paragraphs: [
            'Like any other website, codioratech.com uses cookies. These cookies store information including visitors\' preferences and the pages on the website that the visitor accessed or visited, helping optimize the experience by tailoring web page content based on visitors\' browser type and other settings.',
            'Optional analytics scripts remain disabled by default until you explicitly choose "Accept All" in our cookie consent banner. You can reset your cookie preference at any time below.',
        ],
        hasCookieReset: true,
    },
    {
        id: 'advertising',
        number: '06',
        title: 'Advertising Partners Privacy Policies',
        paragraphs: [
            'You may consult the respective Privacy Policies for any advertising or analytics partners associated with codioratech.com. Third party ad servers or ad networks use technologies like cookies, JavaScript, or Web Beacons in their respective advertisements and links that may appear online, which are sent directly to users\' browsers and automatically receive your IP address when this occurs.',
            'These technologies are used to measure the effectiveness of advertising campaigns and/or to personalize advertising content that you see on websites that you visit. Note that codioratech.com has no access to or control over cookies that are used by third party advertisers.',
        ],
    },
    {
        id: 'third-party',
        number: '07',
        title: 'Data Security & Third Party Privacy Policies',
        paragraphs: [
            'We apply practical technical safeguards including HTTPS encryption, strict HTTP security headers, server side input validation, and rate limiting. Contact form submissions may be transmitted via EmailJS, and AI assistant responses are processed through the Google Gemini API and Upstash Redis rate limiting. We never sell personal information to third parties.',
            'codioratech.com\'s Privacy Policy does not apply to other advertisers or external websites. Thus, we advise you to consult the respective Privacy Policies of third party services or ad servers for more detailed information, including their practices and instructions about how to opt out of certain options.',
            'You can choose to disable cookies through your individual browser options. More detailed information about cookie management with specific web browsers can be found on each browser provider\'s website.',
        ],
    },
    {
        id: 'ccpa',
        number: '08',
        title: 'CCPA Privacy Rights (Do Not Sell My Personal Information)',
        paragraphs: [
            'Under the CCPA, among other rights, California consumers have the right to:',
        ],
        bullets: [
            'Request that a business that collects a consumer\'s personal data disclose the categories and specific pieces of personal data that a business has collected about consumers.',
            'Request that a business delete any personal data about the consumer that a business has collected.',
            'Request that a business that sells a consumer\'s personal data not sell the consumer\'s personal data.',
        ],
        footerNote: 'If you make a request, we have one month to respond to you. If you would like to exercise any of these rights, please contact us.',
    },
    {
        id: 'gdpr',
        number: '09',
        title: 'GDPR Data Protection Rights',
        paragraphs: [
            'We would like to make sure you are fully aware of all of your data protection rights. Every user is entitled to the following:',
        ],
        bullets: [
            'The right to access: You have the right to request copies of your personal data. We may charge you a small fee for this service.',
            'The right to rectification: You have the right to request that we correct any information you believe is inaccurate, and to complete information you believe is incomplete.',
            'The right to erasure: You have the right to request that we erase your personal data, under certain conditions.',
            'The right to restrict processing: You have the right to request that we restrict the processing of your personal data, under certain conditions.',
            'The right to object to processing: You have the right to object to our processing of your personal data, under certain conditions.',
            'The right to data portability: You have the right to request that we transfer the data that we have collected to another organization, or directly to you, under certain conditions.',
        ],
        footerNote: 'If you make a request, we have one month to respond to you. If you would like to exercise any of these rights, please contact us.',
    },
    {
        id: 'children',
        number: '10',
        title: 'Children\'s Information',
        paragraphs: [
            'Another part of our priority is adding protection for children while using the internet. We encourage parents and guardians to observe, participate in, and/or monitor and guide their online activity.',
            'codioratech.com does not knowingly collect any Personal Identifiable Information from children under the age of 13. If you think that your child provided this kind of information on our website, we strongly encourage you to contact us immediately and we will do our best efforts to promptly remove such information from our records.',
        ],
    },
    {
        id: 'changes',
        number: '11',
        title: 'Changes to This Privacy Policy',
        paragraphs: [
            'We may update our Privacy Policy from time to time. Thus, we advise you to review this page periodically for any changes. We will notify you of any changes by posting the new Privacy Policy on this page. These changes are effective immediately after they are posted on this page.',
        ],
    },
    {
        id: 'contact',
        number: '12',
        title: 'Your Rights & Contact Us',
        paragraphs: [
            `If you have any questions, suggestions, or data requests regarding our Privacy Policy, please contact us directly at ${SITE_CONFIG.contact.email}. For project level confidentiality and Mutual NDA terms, review our dedicated NDA policy.`,
        ],
    },
];

const LINK_PATTERN = /(contact@codioratech\.com|https:\/\/codioratech\.com\/|https:\/\/codioratech\.com|codioratech\.com)/g;

function renderTextWithLinks(text) {
    const parts = text.split(LINK_PATTERN);
    return parts.map((part, idx) => {
        if (part === 'contact@codioratech.com') {
            return (
                <a
                    key={idx}
                    href={`mailto:${SITE_CONFIG.contact.email}`}
                    className="font-semibold text-forest underline decoration-[#B8E986] decoration-2 underline-offset-2 hover:text-sage transition-colors"
                >
                    {part}
                </a>
            );
        }
        if (
            part === 'https://codioratech.com/' ||
            part === 'https://codioratech.com' ||
            part === 'codioratech.com'
        ) {
            return (
                <a
                    key={idx}
                    href={SITE_CONFIG.domain}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-forest underline decoration-[#B8E986] decoration-2 underline-offset-2 hover:text-sage transition-colors"
                >
                    {part}
                </a>
            );
        }
        return part;
    });
}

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
                description="Read the Privacy Policy for Codiora Tech, covering data collection, cookies, log files, GDPR, CCPA, third party services, and user rights."
                canonicalPath="/privacy-policy"
                breadcrumbs={[{ label: 'Privacy Policy', href: '/privacy-policy' }]}
            />

            <PageHeader
                eyebrow="Legal"
                title="Privacy Policy"
                description="How Codiora Tech collects, uses, and protects personal information, log files, cookies, and inquiry submissions."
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
                                For GDPR, CCPA, or general privacy requests, email our team directly at{' '}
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

                                <div className="space-y-3.5">
                                    {sec.paragraphs.map((para) => (
                                        <p
                                            key={para}
                                            className="text-sm sm:text-base text-ink-secondary leading-[1.75]"
                                        >
                                            {renderTextWithLinks(para)}
                                        </p>
                                    ))}
                                </div>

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
                                                <span>{renderTextWithLinks(item)}</span>
                                            </li>
                                        ))}
                                    </ul>
                                )}

                                {sec.footerNote && (
                                    <p className="mt-4 text-xs sm:text-sm text-ink-muted leading-relaxed">
                                        {sec.footerNote}
                                    </p>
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
