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
    { icon: Globe, value: '30 Day Notice', label: 'Advance Material Revision Notice' },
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
        desc: 'Due upon completion of 50% of the total scope, typically post design approval or core development implementation.',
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
    { id: 'acceptance', number: '01', title: 'Acceptance of Terms & Terminology' },
    { id: 'cookies', number: '02', title: 'Cookies' },
    { id: 'ip', number: '03', title: 'Intellectual Property & License' },
    { id: 'responsibilities', number: '04', title: 'User Responsibilities' },
    { id: 'payment-terms', number: '05', title: 'Payment Terms & Schedule' },
    { id: 'comments', number: '06', title: 'Comments & User Content' },
    { id: 'hyperlinking', number: '07', title: 'Hyperlinking to Our Content' },
    { id: 'iframes', number: '08', title: 'iFrames & Content Liability' },
    { id: 'reservation', number: '09', title: 'Reservation of Rights & Link Removal' },
    { id: 'liability', number: '10', title: 'Limitation of Liability' },
    { id: 'disclaimer', number: '11', title: 'Disclaimer' },
    { id: 'governing-law', number: '12', title: 'Governing Law' },
    { id: 'changes', number: '13', title: 'Changes to Terms' },
    { id: 'termination', number: '14', title: 'Termination' },
];

function SiteUrlLink({ children }) {
    return (
        <a
            href={SITE_CONFIG.domain}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-forest underline decoration-[#B8E986] decoration-2 underline-offset-2 hover:text-sage transition-colors"
        >
            {children}
        </a>
    );
}

export default function TermsConditions() {
    return (
        <>
            <SEO
                title="Terms of Service & Conditions | Codiora Tech"
                description="User Agreement and Terms & Conditions governing Codiora Tech, intellectual property, cookies, hyperlinking, disclaimer, 40/30/30 milestone payments, and liability."
                canonicalPath="/terms-conditions"
                breadcrumbs={[{ label: 'Terms of Service', href: '/terms-conditions' }]}
            />

            <PageHeader
                eyebrow="User Agreement"
                title="Terms & Conditions"
                description="Clear terms governing your access to our website, intellectual property rights, hyperlinking policies, milestone billing schedules, and client engagement standards. Last Updated: January 14, 2026."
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
                        {/* 01. Acceptance of Terms & Terminology */}
                        <article
                            id="acceptance"
                            className="scroll-mt-28 bg-white border border-line rounded-[26px] p-7 sm:p-9 shadow-soft"
                        >
                            <div className="flex items-center gap-3 mb-3.5">
                                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#E3EEDB] text-forest font-heading text-xs font-bold shrink-0">
                                    01
                                </span>
                                <h2 className="font-heading text-xl sm:text-2xl font-medium tracking-[-0.02em] text-[#0D1410]">
                                    Acceptance of Terms &amp; Terminology
                                </h2>
                            </div>
                            <div className="space-y-3.5 text-sm sm:text-base text-ink-secondary leading-[1.75]">
                                <p>
                                    These terms and conditions outline the rules and regulations for the use of {SITE_CONFIG.name}&apos;s website, located at <SiteUrlLink>{SITE_CONFIG.domain}/</SiteUrlLink>. By accessing this website we assume you accept these terms and conditions. Do not continue to use <SiteUrlLink>codioratech.com</SiteUrlLink> if you do not agree to all of the terms and conditions stated on this page. Commissioned software, AI, and consulting engagements may additionally be governed by a signed Master Services Agreement (MSA) or Statement of Work (SOW).
                                </p>
                                <p>
                                    The following terminology applies to these Terms and Conditions, Privacy Statement and Disclaimer Notice, and all Agreements: &ldquo;Client&rdquo;, &ldquo;You&rdquo;, and &ldquo;Your&rdquo; refer to you, the person logging on to this website and compliant with the Company&apos;s terms and conditions. &ldquo;The Company&rdquo;, &ldquo;Ourselves&rdquo;, &ldquo;We&rdquo;, &ldquo;Our&rdquo;, and &ldquo;Us&rdquo; refer to {SITE_CONFIG.name}. &ldquo;Party&rdquo;, &ldquo;Parties&rdquo;, or &ldquo;Us&rdquo; refers to both the Client and ourselves. All terms refer to the offer, acceptance, and consideration of payment necessary to undertake the process of our assistance to the Client in the most appropriate manner for the express purpose of meeting the Client&apos;s needs in respect of provision of the Company&apos;s stated services, in accordance with and subject to applicable law, including prevailing law of Bangladesh where applicable. Any use of the above terminology or other words in the singular, plural, capitalization, and/or he/she or they are taken as interchangeable and therefore as referring to the same.
                                </p>
                            </div>
                        </article>

                        {/* 02. Cookies */}
                        <article
                            id="cookies"
                            className="scroll-mt-28 bg-white border border-line rounded-[26px] p-7 sm:p-9 shadow-soft"
                        >
                            <div className="flex items-center gap-3 mb-3.5">
                                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#E3EEDB] text-forest font-heading text-xs font-bold shrink-0">
                                    02
                                </span>
                                <h2 className="font-heading text-xl sm:text-2xl font-medium tracking-[-0.02em] text-[#0D1410]">
                                    Cookies
                                </h2>
                            </div>
                            <div className="space-y-3.5 text-sm sm:text-base text-ink-secondary leading-[1.75]">
                                <p>
                                    We employ the use of cookies. By accessing <SiteUrlLink>codioratech.com</SiteUrlLink>, you agree to the use of cookies in accordance with the {SITE_CONFIG.name}{' '}
                                    <Link
                                        href="/privacy-policy"
                                        className="font-semibold text-forest underline decoration-[#B8E986] decoration-2 underline-offset-2 hover:text-sage"
                                    >
                                        Privacy Policy
                                    </Link>
                                    .
                                </p>
                                <p>
                                    Most interactive websites use cookies to retrieve user details for each visit. Cookies are used by our website to enable the functionality of certain areas and make it easier for people visiting our website. Optional analytics cookies remain off until accepted, and some affiliate or advertising partners may also use cookies on external platforms.
                                </p>
                            </div>
                        </article>

                        {/* 03. Intellectual Property & License */}
                        <article
                            id="ip"
                            className="scroll-mt-28 bg-white border border-line rounded-[26px] p-7 sm:p-9 shadow-soft"
                        >
                            <div className="flex items-center gap-3 mb-3.5">
                                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#E3EEDB] text-forest font-heading text-xs font-bold shrink-0">
                                    03
                                </span>
                                <h2 className="font-heading text-xl sm:text-2xl font-medium tracking-[-0.02em] text-[#0D1410]">
                                    Intellectual Property &amp; License
                                </h2>
                            </div>
                            <p className="text-sm sm:text-base text-ink-secondary leading-[1.75] mb-4">
                                Unless otherwise stated, {SITE_CONFIG.name} and/or its licensors own the intellectual property rights for all material on <SiteUrlLink>codioratech.com</SiteUrlLink>. All intellectual property rights are reserved. The Service is protected by copyright, trademark, and other laws of both the United States and foreign countries. You may access material from <SiteUrlLink>codioratech.com</SiteUrlLink> for your own personal use, subject to restrictions set in these terms and conditions. For commissioned client builds, full source code and intellectual property ownership transfer according to the agreed project contract upon completion of final milestone payments.
                            </p>
                            <p className="text-sm sm:text-base text-ink-secondary leading-[1.75] mb-4">
                                You must not:
                            </p>
                            <ul className="space-y-3 bg-[#F9FAF8] border border-line rounded-2xl p-5 sm:p-6">
                                {[
                                    'Republish material from ',
                                    'Sell, rent, or sub license material from ',
                                    'Reproduce, duplicate, or copy material from ',
                                    'Redistribute content from ',
                                ].map((prefix) => (
                                    <li
                                        key={prefix}
                                        className="flex items-start gap-2.5 text-sm text-forest leading-relaxed"
                                    >
                                        <CheckCircle2
                                            className="w-4 h-4 text-sage shrink-0 mt-0.5"
                                            aria-hidden="true"
                                        />
                                        <span>
                                            {prefix}
                                            <SiteUrlLink>codioratech.com</SiteUrlLink>.
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </article>

                        {/* 04. User Responsibilities */}
                        <article
                            id="responsibilities"
                            className="scroll-mt-28 bg-white border border-line rounded-[26px] p-7 sm:p-9 shadow-soft"
                        >
                            <div className="flex items-center gap-3 mb-3.5">
                                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#E3EEDB] text-forest font-heading text-xs font-bold shrink-0">
                                    04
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

                        {/* 05. Payment Terms & Schedule */}
                        <article
                            id="payment-terms"
                            className="scroll-mt-28 bg-white border border-line rounded-[26px] p-7 sm:p-9 shadow-soft"
                        >
                            <div className="flex items-center gap-3 mb-3.5">
                                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#E3EEDB] text-forest font-heading text-xs font-bold shrink-0">
                                    05
                                </span>
                                <h2 className="font-heading text-xl sm:text-2xl font-medium tracking-[-0.02em] text-[#0D1410]">
                                    Payment Terms &amp; Schedule
                                </h2>
                            </div>
                            <p className="text-sm sm:text-base text-ink-secondary leading-[1.75] mb-6">
                                Unless a custom schedule is mutually agreed in your Statement of Work (SOW), software, design, and AI engineering projects follow our transparent three phase milestone schedule:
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

                        {/* 06. Comments & User Content */}
                        <article
                            id="comments"
                            className="scroll-mt-28 bg-white border border-line rounded-[26px] p-7 sm:p-9 shadow-soft"
                        >
                            <div className="flex items-center gap-3 mb-3.5">
                                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#E3EEDB] text-forest font-heading text-xs font-bold shrink-0">
                                    06
                                </span>
                                <h2 className="font-heading text-xl sm:text-2xl font-medium tracking-[-0.02em] text-[#0D1410]">
                                    Comments &amp; User Content
                                </h2>
                            </div>
                            <div className="space-y-3.5 text-sm sm:text-base text-ink-secondary leading-[1.75] mb-4">
                                <p>
                                    Where parts of this website offer an opportunity for users to post and exchange opinions and information, {SITE_CONFIG.name} does not filter, edit, publish, or review Comments prior to their presence on the website. Comments do not reflect the views and opinions of {SITE_CONFIG.name}, its agents, and/or affiliates; they reflect the views and opinions of the person who posts them. To the extent permitted by applicable laws, {SITE_CONFIG.name} shall not be liable for the Comments or for any liability, damages, or expenses caused and/or suffered as a result of any use, posting, or appearance of the Comments on this website.
                                </p>
                                <p>
                                    {SITE_CONFIG.name} reserves the right to monitor all Comments and to remove any Comments which can be considered inappropriate, offensive, or cause a breach of these Terms and Conditions. You warrant and represent that:
                                </p>
                            </div>
                            <ul className="space-y-3 bg-[#F9FAF8] border border-line rounded-2xl p-5 sm:p-6 mb-4">
                                {[
                                    'You are entitled to post the Comments on our website and have all necessary licenses and consents to do so.',
                                    'The Comments do not invade any intellectual property right, including without limitation copyright, patent, or trademark of any third party.',
                                    'The Comments do not contain any defamatory, libelous, offensive, indecent, or otherwise unlawful material which is an invasion of privacy.',
                                    'The Comments will not be used to solicit or promote business or custom or present commercial activities or unlawful activity.',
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
                            <p className="text-sm sm:text-base text-ink-secondary leading-[1.75]">
                                You hereby grant {SITE_CONFIG.name} a non exclusive license to use, reproduce, edit, and authorize others to use, reproduce, and edit any of your Comments in any and all forms, formats, or media.
                            </p>
                        </article>

                        {/* 07. Hyperlinking to Our Content */}
                        <article
                            id="hyperlinking"
                            className="scroll-mt-28 bg-white border border-line rounded-[26px] p-7 sm:p-9 shadow-soft"
                        >
                            <div className="flex items-center gap-3 mb-3.5">
                                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#E3EEDB] text-forest font-heading text-xs font-bold shrink-0">
                                    07
                                </span>
                                <h2 className="font-heading text-xl sm:text-2xl font-medium tracking-[-0.02em] text-[#0D1410]">
                                    Hyperlinking to Our Content
                                </h2>
                            </div>
                            <p className="text-sm sm:text-base text-ink-secondary leading-[1.75] mb-4">
                                The following organizations may link to our website without prior written approval:
                            </p>
                            <ul className="space-y-2.5 bg-[#F9FAF8] border border-line rounded-2xl p-5 mb-4">
                                {[
                                    'Government agencies.',
                                    'Search engines.',
                                    'News organizations.',
                                    'Online directory distributors may link to our website in the same manner as they hyperlink to the websites of other listed businesses.',
                                    'System wide Accredited Businesses except soliciting non profit organizations, charity shopping malls, and charity fundraising groups which may not hyperlink to our website.',
                                ].map((item) => (
                                    <li key={item} className="flex items-start gap-2.5 text-sm text-forest leading-relaxed">
                                        <CheckCircle2 className="w-4 h-4 text-sage shrink-0 mt-0.5" aria-hidden="true" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                            <p className="text-sm sm:text-base text-ink-secondary leading-[1.75] mb-4">
                                These organizations may link to our home page, to publications, or to other website information so long as the link: (a) is not in any way deceptive; (b) does not falsely imply sponsorship, endorsement, or approval of the linking party and its products and/or services; and (c) fits within the context of the linking party&apos;s site. We may also consider and approve link requests from:
                            </p>
                            <ul className="space-y-2.5 bg-[#F9FAF8] border border-line rounded-2xl p-5 mb-4">
                                {[
                                    'Commonly known consumer and/or business information sources.',
                                    'dot.com community sites.',
                                    'Associations or other groups representing charities.',
                                    'Online directory distributors and internet portals.',
                                    'Accounting, law, and consulting firms.',
                                    'Educational institutions and trade associations.',
                                ].map((item) => (
                                    <li key={item} className="flex items-start gap-2.5 text-sm text-forest leading-relaxed">
                                        <CheckCircle2 className="w-4 h-4 text-sage shrink-0 mt-0.5" aria-hidden="true" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                            <div className="space-y-3.5 text-sm sm:text-base text-ink-secondary leading-[1.75]">
                                <p>
                                    We will approve link requests from these organizations if we decide that: (a) the link would not make us look unfavorably to ourselves or to our accredited businesses; (b) the organization does not have any negative records with us; (c) the benefit to us from the visibility of the hyperlink compensates the absence of {SITE_CONFIG.name}; and (d) the link is in the context of general resource information.
                                </p>
                                <p>
                                    If you are one of the organizations listed above and are interested in linking to our website, please email{' '}
                                    <a
                                        href={`mailto:${SITE_CONFIG.contact.email}`}
                                        className="font-semibold text-forest underline decoration-[#B8E986] decoration-2 underline-offset-2 hover:text-sage transition-colors"
                                    >
                                        {SITE_CONFIG.contact.email}
                                    </a>{' '}
                                    with your name, organization name, contact information, your site URL, a list of any URLs from which you intend to link to our website, and a list of the URLs on our site to which you would like to link. Please allow 2 to 3 weeks for a response.
                                </p>
                                <p>
                                    Approved organizations may hyperlink to our website by use of our corporate name, by use of the uniform resource locator being linked to, or by use of any other description of our website that makes sense within the context and format of content on the linking party&apos;s site. No use of {SITE_CONFIG.name}&apos;s logo or other artwork will be allowed for linking absent a trademark license agreement.
                                </p>
                            </div>
                        </article>

                        {/* 08. iFrames & Content Liability */}
                        <article
                            id="iframes"
                            className="scroll-mt-28 bg-white border border-line rounded-[26px] p-7 sm:p-9 shadow-soft"
                        >
                            <div className="flex items-center gap-3 mb-3.5">
                                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#E3EEDB] text-forest font-heading text-xs font-bold shrink-0">
                                    08
                                </span>
                                <h2 className="font-heading text-xl sm:text-2xl font-medium tracking-[-0.02em] text-[#0D1410]">
                                    iFrames &amp; Content Liability
                                </h2>
                            </div>
                            <div className="space-y-3.5 text-sm sm:text-base text-ink-secondary leading-[1.75]">
                                <p>
                                    <strong>iFrames:</strong> Without prior approval and written permission, you may not create frames around our web pages that alter in any way the visual presentation or appearance of our website.
                                </p>
                                <p>
                                    <strong>Content Liability:</strong> We shall not be held responsible for any content that appears on your website. You agree to protect and defend us against all claims arising on your website. No link(s) should appear on any website that may be interpreted as libelous, obscene, or criminal, or which infringes, otherwise violates, or advocates the infringement or other violation of any third party rights.
                                </p>
                            </div>
                        </article>

                        {/* 09. Reservation of Rights & Link Removal */}
                        <article
                            id="reservation"
                            className="scroll-mt-28 bg-white border border-line rounded-[26px] p-7 sm:p-9 shadow-soft"
                        >
                            <div className="flex items-center gap-3 mb-3.5">
                                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#E3EEDB] text-forest font-heading text-xs font-bold shrink-0">
                                    09
                                </span>
                                <h2 className="font-heading text-xl sm:text-2xl font-medium tracking-[-0.02em] text-[#0D1410]">
                                    Reservation of Rights &amp; Link Removal
                                </h2>
                            </div>
                            <div className="space-y-3.5 text-sm sm:text-base text-ink-secondary leading-[1.75]">
                                <p>
                                    We reserve the right to request that you remove all links or any particular link to our website. You agree to immediately remove all links to our website upon request. We also reserve the right to amend these terms and conditions and this linking policy at any time. By continuously linking to our website, you agree to be bound to and follow these linking terms and conditions.
                                </p>
                                <p>
                                    If you find any link on our website that is offensive for any reason, you are free to contact and inform us at any moment. We will consider requests to remove links, but we are not obligated to do so or to respond to you directly. We do not ensure that the information on this website is correct, we do not warrant its completeness or accuracy, nor do we promise to ensure that the website remains available or that the material on the website is kept up to date.
                                </p>
                            </div>
                        </article>

                        {/* 10. Limitation of Liability */}
                        <article
                            id="liability"
                            className="scroll-mt-28 bg-white border border-line rounded-[26px] p-7 sm:p-9 shadow-soft"
                        >
                            <div className="flex items-center gap-3 mb-3.5">
                                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#E3EEDB] text-forest font-heading text-xs font-bold shrink-0">
                                    10
                                </span>
                                <h2 className="font-heading text-xl sm:text-2xl font-medium tracking-[-0.02em] text-[#0D1410]">
                                    Limitation of Liability
                                </h2>
                            </div>
                            <p className="text-sm sm:text-base text-ink-secondary leading-[1.75] mb-5">
                                This website and its informational content (including responses from our AI assistant) are provided on an &ldquo;as is&rdquo; basis. In no event shall {SITE_CONFIG.name}, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential, or punitive damages, including without limitation loss of profits, data, use, goodwill, or other intangible losses, resulting from:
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

                        {/* 11. Disclaimer */}
                        <article
                            id="disclaimer"
                            className="scroll-mt-28 bg-white border border-line rounded-[26px] p-7 sm:p-9 shadow-soft"
                        >
                            <div className="flex items-center gap-3 mb-3.5">
                                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#E3EEDB] text-forest font-heading text-xs font-bold shrink-0">
                                    11
                                </span>
                                <h2 className="font-heading text-xl sm:text-2xl font-medium tracking-[-0.02em] text-[#0D1410]">
                                    Disclaimer
                                </h2>
                            </div>
                            <p className="text-sm sm:text-base text-ink-secondary leading-[1.75] mb-4">
                                To the maximum extent permitted by applicable law, we exclude all representations, warranties, and conditions relating to our website and the use of this website. Nothing in this disclaimer will:
                            </p>
                            <ul className="space-y-3 bg-[#F9FAF8] border border-line rounded-2xl p-5 sm:p-6 mb-4">
                                {[
                                    'Limit or exclude our or your liability for death or personal injury.',
                                    'Limit or exclude our or your liability for fraud or fraudulent misrepresentation.',
                                    'Limit any of our or your liabilities in any way that is not permitted under applicable law.',
                                    'Exclude any of our or your liabilities that may not be excluded under applicable law.',
                                ].map((item) => (
                                    <li key={item} className="flex items-start gap-2.5 text-sm text-forest leading-relaxed">
                                        <CheckCircle2 className="w-4 h-4 text-sage shrink-0 mt-0.5" aria-hidden="true" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                            <p className="text-sm sm:text-base text-ink-secondary leading-[1.75]">
                                The limitations and prohibitions of liability set in this Section and elsewhere in this disclaimer: (a) are subject to the preceding paragraph; and (b) govern all liabilities arising under the disclaimer, including liabilities arising in contract, in tort, and for breach of statutory duty. As long as the website and the information and services on the website are provided free of charge, we will not be liable for any loss or damage of any nature.
                            </p>
                        </article>

                        {/* 12. Governing Law */}
                        <article
                            id="governing-law"
                            className="scroll-mt-28 bg-white border border-line rounded-[26px] p-7 sm:p-9 shadow-soft"
                        >
                            <div className="flex items-center gap-3 mb-3.5">
                                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#E3EEDB] text-forest font-heading text-xs font-bold shrink-0">
                                    12
                                </span>
                                <h2 className="font-heading text-xl sm:text-2xl font-medium tracking-[-0.02em] text-[#0D1410]">
                                    Governing Law
                                </h2>
                            </div>
                            <p className="text-sm sm:text-base text-ink-secondary leading-[1.75]">
                                These Terms shall be governed and construed in accordance with the laws of California, United States, without regard to its conflict of law provisions (unless a separate signed agreement designates the prevailing laws of Bangladesh or another jurisdiction). Our failure to enforce any right or provision of these Terms will not be considered a waiver of those rights.
                            </p>
                        </article>

                        {/* 13. Changes to Terms */}
                        <article
                            id="changes"
                            className="scroll-mt-28 bg-white border border-line rounded-[26px] p-7 sm:p-9 shadow-soft"
                        >
                            <div className="flex items-center gap-3 mb-3.5">
                                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#E3EEDB] text-forest font-heading text-xs font-bold shrink-0">
                                    13
                                </span>
                                <h2 className="font-heading text-xl sm:text-2xl font-medium tracking-[-0.02em] text-[#0D1410]">
                                    Changes to Terms
                                </h2>
                            </div>
                            <p className="text-sm sm:text-base text-ink-secondary leading-[1.75]">
                                We reserve the right, at our sole discretion, to modify or replace these Terms at any time. If a revision is material we will try to provide at least 30 days notice prior to any new terms taking effect. What constitutes a material change will be determined at our sole discretion. Continued use of the site following updates indicates acceptance of the revised Terms.
                            </p>
                        </article>

                        {/* 14. Termination */}
                        <article
                            id="termination"
                            className="scroll-mt-28 bg-white border border-line rounded-[26px] p-7 sm:p-9 shadow-soft"
                        >
                            <div className="flex items-center gap-3 mb-3.5">
                                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#E3EEDB] text-forest font-heading text-xs font-bold shrink-0">
                                    14
                                </span>
                                <h2 className="font-heading text-xl sm:text-2xl font-medium tracking-[-0.02em] text-[#0D1410]">
                                    Termination
                                </h2>
                            </div>
                            <p className="text-sm sm:text-base text-ink-secondary leading-[1.75]">
                                We may terminate or suspend access to our Service immediately, without prior notice or liability, for any reason whatsoever, including without limitation if you breach the Terms. All provisions of the Terms which by their nature should survive termination shall survive termination, including, without limitation, ownership provisions, warranty disclaimers, indemnity, and limitations of liability.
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
