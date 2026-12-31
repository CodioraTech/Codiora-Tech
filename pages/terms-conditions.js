import Link from 'next/link';
import {
    ArrowRight,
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
    { icon: FileText, value: 'Written SOW', label: 'Every Project Governed in Writing' },
    { icon: ShieldCheck, value: 'Clear IP', label: 'Explicit Ownership Per Contract' },
    { icon: Scale, value: 'Fair Terms', label: 'Balanced Commercial Governance' },
    { icon: Globe, value: 'Transparent', label: 'Honest Website & AI Disclaimers' },
];

const TERMS_SECTIONS = [
    {
        id: 'acceptance',
        number: '01',
        title: 'Acceptance of Terms',
        body: `By accessing or using ${SITE_CONFIG.domain}, you agree to comply with these Terms of Service and applicable laws. Client software, AI, and consulting engagements are separately governed by a signed Master Services Agreement (MSA) or Statement of Work (SOW).`,
    },
    {
        id: 'ip',
        number: '02',
        title: 'Intellectual Property',
        body: `Website branding, original copy, source code, and visuals published on this site belong to ${SITE_CONFIG.name} unless otherwise credited. For commissioned client builds, full intellectual property ownership and licensing terms are defined explicitly in the applicable project contract.`,
    },
    {
        id: 'acceptable-use',
        number: '03',
        title: 'Acceptable Website Use',
        body: 'You agree not to misuse our website, attempt unauthorized access to backend APIs, circumvent rate limits, submit automated spam through inquiry forms, or interfere with normal service availability.',
    },
    {
        id: 'proposals',
        number: '04',
        title: 'Project Proposals & Payment Terms',
        body: 'Content published on this website is provided for general informational purposes and does not constitute a binding offer. Scope, milestones, deliverables, timelines, and payment schedules are confirmed in writing prior to project kickoff.',
    },
    {
        id: 'liability',
        number: '05',
        title: 'Limitation of Liability',
        body: `This website and its informational content (including responses from our AI assistant) are provided on an "as is" basis without warranties of any kind. To the maximum extent permitted by law, ${SITE_CONFIG.name} is not liable for indirect or consequential damages arising from use of this website.`,
    },
    {
        id: 'governing-law',
        number: '06',
        title: 'Governing Law',
        body: 'These Terms are governed by and construed in accordance with the laws of Bangladesh, without regard to conflict-of-law principles, unless another jurisdiction is mutually agreed upon in a written client contract.',
    },
    {
        id: 'updates',
        number: '07',
        title: 'Updates to These Terms',
        body: 'We may revise these Terms periodically as our services and website evolve. Continued use of the site following updates indicates acceptance of the revised Terms.',
    },
];

export default function TermsConditions() {
    return (
        <>
            <SEO
                title="Terms of Service | Codiora Tech"
                description="Terms governing the use of the Codiora Tech website and general software engineering engagement expectations."
                canonicalPath="/terms-conditions"
                breadcrumbs={[{ label: 'Terms of Service', href: '/terms-conditions' }]}
            />

            <PageHeader
                eyebrow="Legal"
                title="Terms of Service"
                description="General terms governing your access to the Codiora Tech website and inquiries submitted through our online channels."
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
                            <h2 className="font-heading text-xs font-bold uppercase tracking-[0.14em] text-sage mb-4">
                                Terms Index
                            </h2>
                            <nav aria-label="Terms of service sections">
                                <ol className="space-y-2.5">
                                    {TERMS_SECTIONS.map((sec) => (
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
                        {TERMS_SECTIONS.map((sec) => (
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
