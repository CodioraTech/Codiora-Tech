import { CheckCircle2, Compass, Handshake, Layers } from 'lucide-react';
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

const MODELS = [
    {
        icon: Handshake,
        badge: 'Tier 01',
        title: 'Referral Partner',
        bestFor: 'Consultants, founders, and advisors introducing qualified software or AI opportunities.',
        summary:
            'Introduce organizations that need custom web software, applied AI integration, workflow automation, or cloud engineering.',
        points: [
            'Simple warm introduction with transparent scoping updates',
            'Written referral terms agreed prior to project kickoff',
            'Zero ongoing technical delivery or support overhead for you',
            'Direct milestone visibility so you know your referral is in good hands',
        ],
    },
    {
        icon: Layers,
        badge: 'Tier 02',
        title: 'Delivery & White-Label Partner',
        bestFor: 'Design studios, branding agencies, and digital agencies expanding into full-stack & AI.',
        summary:
            'Embed Codiora Tech engineers alongside your agency on joint or white-label client builds under strict NDA.',
        points: [
            'Co-delivery or white-label engineering under mutual NDA & non-solicitation',
            'Faithful execution of Figma design systems with WCAG accessibility',
            'Dedicated Slack or async engineering channel and weekly staging demos',
            '100% source code ownership handed cleanly to your agency or end client',
        ],
    },
    {
        icon: Compass,
        badge: 'Tier 03',
        title: 'Strategic Advisory Partner',
        bestFor: 'Technology consultancies and venture studios running recurring multi-project roadmaps.',
        summary:
            'Ongoing engineering collaboration for teams regularly scoping SaaS platforms, AI products, and cloud migrations.',
        points: [
            'Joint pre-sales architecture scoping and feasibility reviews',
            'Honest effort estimates, milestone breakdowns, and risk callouts',
            'Priority scheduling for recurring engineering sprints and audits',
            'Long-term post-launch stabilization and platform continuity',
        ],
    },
];

const IDEAL_PARTNERS = [
    {
        title: 'UI/UX & Product Design Studios',
        desc: 'You craft sharp Figma systems and need engineers who preserve every typography detail, responsive grid, and interaction cleanly in Next.js or React.',
    },
    {
        title: 'Growth & Digital Marketing Agencies',
        desc: 'Your clients ask for custom portals, internal automations, CRM integrations, or AI assistants beyond standard website builders.',
    },
    {
        title: 'Fractional CTOs & Technical Advisors',
        desc: 'You guide product strategy and need a disciplined engineering squad capable of turning architecture blueprints into clean production code.',
    },
    {
        title: 'Business & Operations Consultancies',
        desc: 'You map operational bottlenecks and need dependable workflow automation, document processing, and internal business software.',
    },
];

export default function PartnerProgram() {
    return (
        <>
            <SEO
                title="Become a Partner | Partner Program | Codiora Tech"
                description="Explore Codiora Tech referral, white-label delivery, and strategic advisory partner models with mutual NDA protection."
                canonicalPath="/partner-program"
                breadcrumbs={[
                    { label: 'Partners', href: '/partners' },
                    { label: 'Partner Program', href: '/partner-program' },
                ]}
            />

            <PageHeader
                eyebrow="Partner Program"
                title="Structured collaboration built on mutual trust."
                description="Clear agreements, direct senior engineering communication, and mutual NDA protection for agencies, design studios, and advisors partnering with Codiora Tech."
                breadcrumbs={[
                    { label: 'Partners', href: '/partners' },
                    { label: 'Partner Program', href: '/partner-program' },
                ]}
                actions={
                    <>
                        <Button href="/partner-apply" variant="primary" size="md" arrow>
                            Apply Now
                        </Button>
                        <Button href="/nda" variant="secondary" size="md">
                            Read Mutual NDA Guide
                        </Button>
                    </>
                }
            />

            {/* Collaboration Tiers */}
            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-[#FAFBF8]">
                <div className="max-w-7xl mx-auto">
                    <SectionHeader
                        eyebrow="Collaboration Tiers"
                        title="Choose the structure that fits your practice."
                        description="Three clear partnership tracks designed for straightforward commercial terms and reliable technical execution."
                        className="mb-12 sm:mb-14"
                    />

                    <StaggerContainer stagger={0.08} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        {MODELS.map((model) => {
                            const Icon = model.icon;
                            return (
                                <StaggerItem key={model.title} y={22}>
                                    <div className="h-full bg-white border border-line rounded-[26px] p-7 sm:p-8 shadow-soft flex flex-col justify-between">
                                        <div>
                                            <div className="flex items-center justify-between gap-3 mb-6">
                                                <div className="w-12 h-12 rounded-full bg-[#E5EFE0] border border-[#D4E3CC] text-forest flex items-center justify-center">
                                                    <Icon className="w-5 h-5" aria-hidden="true" />
                                                </div>
                                                <span className="px-3 py-1 rounded-full bg-[#F4F6F3] border border-line text-[11px] font-semibold uppercase tracking-wider text-sage">
                                                    {model.badge}
                                                </span>
                                            </div>

                                            <h3 className="font-heading text-xl sm:text-2xl font-medium tracking-[-0.02em] text-[#0D1410] mb-2">
                                                {model.title}
                                            </h3>
                                            <p className="text-sm text-ink-muted leading-relaxed mb-4">
                                                {model.summary}
                                            </p>

                                            <div className="p-3.5 rounded-2xl bg-[#F9FAF8] border border-line/80 text-xs text-ink-secondary mb-6">
                                                <span className="font-semibold text-forest block mb-0.5">
                                                    Ideal for
                                                </span>
                                                {model.bestFor}
                                            </div>

                                            <ul className="space-y-3 mb-8">
                                                {model.points.map((pt) => (
                                                    <li
                                                        key={pt}
                                                        className="flex items-start gap-2.5 text-xs sm:text-sm text-ink-secondary leading-relaxed"
                                                    >
                                                        <CheckCircle2
                                                            className="w-4 h-4 text-sage shrink-0 mt-0.5"
                                                            aria-hidden="true"
                                                        />
                                                        <span>{pt}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>

                                        <Button href="/partner-apply" variant="secondary" size="sm" arrow className="w-full">
                                            Discuss {model.title}
                                        </Button>
                                    </div>
                                </StaggerItem>
                            );
                        })}
                    </StaggerContainer>
                </div>
            </section>

            {/* Who Partners With Us */}
            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-white border-t border-line">
                <div className="max-w-7xl mx-auto">
                    <ScrollReveal y={22}>
                        <div className="rounded-[32px] bg-[#17221B] text-white p-7 sm:p-12 lg:p-14 shadow-elevated">
                            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-10 sm:mb-12">
                                <div className="lg:col-span-7">
                                    <span className="inline-block text-xs font-semibold uppercase tracking-[0.14em] text-lime-brand mb-3">
                                        Who We Work With
                                    </span>
                                    <h2 className="font-heading text-3xl sm:text-4xl lg:text-[2.75rem] font-medium tracking-[-0.03em] leading-[1.1] text-white">
                                        Designed for teams that value engineering reliability.
                                    </h2>
                                </div>
                                <div className="lg:col-span-5">
                                    <p className="text-sm sm:text-[15px] text-white/75 leading-relaxed">
                                        Our strongest partnerships are with organizations that care deeply about client outcomes and want a transparent, drama-free technical partner.
                                    </p>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                {IDEAL_PARTNERS.map((item) => (
                                    <div
                                        key={item.title}
                                        className="rounded-2xl bg-white/[0.06] border border-white/10 p-6 sm:p-7"
                                    >
                                        <h3 className="font-heading text-lg font-medium text-white mb-2">
                                            {item.title}
                                        </h3>
                                        <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
                                            {item.desc}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </ScrollReveal>
                </div>
            </section>

            <CtaSection
                eyebrow="Get Started"
                title="Ready to Connect With Our Partnership Team?"
                description="Tell us about your organization and the types of software or AI projects you would like to collaborate on."
                primaryLabel="Submit Partner Application"
                primaryHref="/partner-apply"
            />
        </>
    );
}
