import { CheckCircle2, FileSignature, Handshake, Layers, ShieldCheck, Users } from 'lucide-react';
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

const TRACKS = [
    {
        icon: Layers,
        number: '01',
        title: 'Agency Delivery Collaboration',
        desc: 'Partner with our software and AI engineers when your design studio, marketing agency, or advisory practice needs dependable full-stack, SaaS, or applied AI engineering execution.',
        highlights: [
            'White-label or co-branded technical execution',
            'Clean component systems directly matching Figma designs',
            'Live staging previews ready for your client walkthroughs',
        ],
    },
    {
        icon: Handshake,
        number: '02',
        title: 'Client Referral Partnerships',
        desc: 'Introduce organizations looking for custom software, LLM integration, workflow automation, or cloud engineering while staying informed across scoping and delivery.',
        highlights: [
            'Transparent scoping feedback prior to proposal sign-off',
            'Written referral terms established before kickoff',
            'Zero ongoing engineering management burden on your team',
        ],
    },
    {
        icon: ShieldCheck,
        number: '03',
        title: 'Technical Advisory Support',
        desc: 'Collaborate on architecture reviews, AI feasibility assessments, codebase security audits, and realistic milestone planning for mutual clients.',
        highlights: [
            'Honest build-vs-buy and LLM-vs-ML architecture analysis',
            'Clear risk identification and technical due diligence notes',
            'Direct participation from senior engineers on discovery calls',
        ],
    },
];

const PARTNER_PROCESS = [
    {
        step: '01',
        title: 'Initial Alignment Call',
        desc: 'Share your agency focus, typical client profiles, and the software or AI gaps where an engineering partner adds the most leverage.',
    },
    {
        step: '02',
        title: 'Mutual NDA & Non-Solicitation',
        desc: 'Before reviewing any client briefs or repositories, we sign a clear Mutual NDA and non-solicitation agreement protecting your client relationships.',
    },
    {
        step: '03',
        title: 'Joint Scoping & Proposal Support',
        desc: 'We break down architecture, risks, timelines, and realistic milestone estimates so you can present technical proposals with confidence.',
    },
    {
        step: '04',
        title: 'Transparent Co-Delivery & Handover',
        desc: 'Weekly staging builds, clean Git repositories, documentation, and smooth end-client ownership transfer with zero friction.',
    },
];

const SAFEGUARDS = [
    {
        icon: FileSignature,
        title: 'Mutual NDA & Non-Solicitation',
        desc: 'Your client relationships remain strictly yours. Every partnership is backed by written confidentiality and non-solicitation commitments.',
    },
    {
        icon: Users,
        title: 'Direct Senior Engineering Access',
        desc: 'Collaborate directly with the engineers writing the code rather than translating requirements through non-technical account layers.',
    },
    {
        icon: ShieldCheck,
        title: 'Clean Repositories & Zero Lock-In',
        desc: 'We deliver maintainable, well-documented codebases and cloud environments that end clients own 100% upon completion.',
    },
];

export default function Partners() {
    return (
        <>
            <SEO
                title="Partnerships | Codiora Tech"
                description="Collaborate with Codiora Tech through agency delivery partnerships, client referrals, and technical advisory engagements under mutual NDA."
                canonicalPath="/partners"
                breadcrumbs={[{ label: 'Partners', href: '/partners' }]}
            />

            <PageHeader
                eyebrow="Partnerships"
                title="Partner with an engineering team you can stand behind."
                description="We collaborate with digital agencies, product studios, independent consultants, and technology advisors who want a dependable software and AI engineering partner."
                breadcrumbs={[{ label: 'Partners', href: '/partners' }]}
                actions={
                    <>
                        <Button href="/partner-apply" variant="primary" size="md" arrow>
                            Apply to Partner
                        </Button>
                        <Button href="/partner-program" variant="secondary" size="md">
                            Partner Program Tiers
                        </Button>
                    </>
                }
            />

            {/* Collaboration Tracks */}
            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-[#FAFBF8]">
                <div className="max-w-7xl mx-auto">
                    <SectionHeader
                        eyebrow="Collaboration Tracks"
                        title="Flexible ways to collaborate with Codiora Tech."
                        description="Whether you need silent white-label execution, co-branded engineering, or reliable client referrals, we structure terms cleanly up front."
                        className="mb-12 sm:mb-14"
                    />

                    <StaggerContainer stagger={0.08} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        {TRACKS.map((track) => {
                            const Icon = track.icon;
                            return (
                                <StaggerItem key={track.title} y={22}>
                                    <div className="h-full bg-white border border-line rounded-[24px] p-7 sm:p-8 shadow-soft flex flex-col justify-between">
                                        <div>
                                            <div className="flex items-center justify-between gap-3 mb-6">
                                                <div className="w-12 h-12 rounded-full bg-[#E5EFE0] border border-[#D4E3CC] text-forest flex items-center justify-center">
                                                    <Icon className="w-5 h-5" aria-hidden="true" />
                                                </div>
                                                <span className="font-heading text-xs font-semibold text-sage">
                                                    {track.number}
                                                </span>
                                            </div>
                                            <h3 className="font-heading text-xl sm:text-2xl font-medium tracking-[-0.02em] text-[#0D1410] mb-3">
                                                {track.title}
                                            </h3>
                                            <p className="text-sm text-ink-muted leading-relaxed mb-6">
                                                {track.desc}
                                            </p>
                                        </div>

                                        <ul className="pt-5 border-t border-line space-y-2.5">
                                            {track.highlights.map((item) => (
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
                                </StaggerItem>
                            );
                        })}
                    </StaggerContainer>
                </div>
            </section>

            {/* How Partnering Works */}
            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-white border-t border-line">
                <div className="max-w-7xl mx-auto">
                    <SectionHeader
                        eyebrow="Partnership Flow"
                        title="How we onboard and deliver together."
                        description="Four straightforward steps designed to protect your reputation, simplify scoping, and keep technical execution predictable."
                        className="mb-12 sm:mb-14"
                    />

                    <StaggerContainer stagger={0.08} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                        {PARTNER_PROCESS.map((item) => (
                            <StaggerItem key={item.step} y={20}>
                                <div className="h-full bg-[#F9FAF8] border border-line rounded-[24px] p-6 sm:p-7">
                                    <span className="inline-block font-heading text-2xl font-medium text-sage mb-4">
                                        {item.step}
                                    </span>
                                    <h3 className="font-heading text-lg font-medium tracking-[-0.015em] text-[#0D1410] mb-2">
                                        {item.title}
                                    </h3>
                                    <p className="text-sm text-ink-muted leading-relaxed">
                                        {item.desc}
                                    </p>
                                </div>
                            </StaggerItem>
                        ))}
                    </StaggerContainer>
                </div>
            </section>

            {/* Dark-Forest Partner Safeguards */}
            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-[#FAFBF8] border-t border-line">
                <div className="max-w-7xl mx-auto">
                    <ScrollReveal y={22}>
                        <div className="rounded-[32px] bg-[#17221B] text-white p-7 sm:p-12 lg:p-14 shadow-elevated">
                            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-10 sm:mb-12">
                                <div className="lg:col-span-7">
                                    <span className="inline-block text-xs font-semibold uppercase tracking-[0.14em] text-lime-brand mb-3">
                                        Partner Safeguards
                                    </span>
                                    <h2 className="font-heading text-3xl sm:text-4xl lg:text-[2.75rem] font-medium tracking-[-0.03em] leading-[1.1] text-white">
                                        Built on confidentiality, clarity, and mutual respect.
                                    </h2>
                                </div>
                                <div className="lg:col-span-5">
                                    <p className="text-sm sm:text-[15px] text-white/75 leading-relaxed">
                                        We treat every partner engagement with the same engineering standards and legal protections we apply to direct enterprise engagements.
                                    </p>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                                {SAFEGUARDS.map((item) => {
                                    const Icon = item.icon;
                                    return (
                                        <div
                                            key={item.title}
                                            className="rounded-2xl bg-white/[0.06] border border-white/10 p-6 sm:p-7"
                                        >
                                            <Icon
                                                className="w-5 h-5 text-lime-brand mb-4"
                                                aria-hidden="true"
                                            />
                                            <h3 className="font-heading text-lg font-medium text-white mb-2">
                                                {item.title}
                                            </h3>
                                            <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
                                                {item.desc}
                                            </p>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </ScrollReveal>
                </div>
            </section>

            <CtaSection
                eyebrow="Partner With Us"
                title="Interested in Exploring an Engineering Partnership?"
                description="Share a short overview of your agency or advisory practice and our leadership will follow up directly."
                primaryLabel="Submit Partner Inquiry"
                primaryHref="/partner-apply"
            />
        </>
    );
}
