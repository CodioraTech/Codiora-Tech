import { CheckCircle2, Eye, FileSignature, Layers, MessageSquareQuote, ShieldCheck, Star } from 'lucide-react';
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
import { SITE_CONFIG } from '@/lib/siteConfig';

const CLIENT_STANDARDS = [
    {
        icon: ShieldCheck,
        title: 'Verified Reviews Only',
        desc: 'We never publish anonymous quotes, stock-photo personas, or fabricated star ratings. Every testimonial published here must come from a real, consenting client partner.',
    },
    {
        icon: Layers,
        title: 'Inspectable Engineering Work',
        desc: 'Instead of unverified hype, inspect our full-stack web platforms, AI prototypes, and responsive UI architectures directly in our Portfolio Showcase.',
    },
    {
        icon: CheckCircle2,
        title: 'Accountable Production Handover',
        desc: 'We earn long-term trust through clean repositories, readable code, automated QA checks, timely communication, and 100% client IP ownership.',
    },
];

const EVALUATION_PATHS = [
    {
        step: '01',
        icon: Eye,
        title: 'Inspect Our Work Showcase',
        desc: 'Review real interface architectures, full-stack systems, and applied AI concepts across web, mobile, and automation domains.',
        href: '/case-studies',
        cta: 'Explore Case Studies',
    },
    {
        step: '02',
        icon: Star,
        title: 'Review Our 5-Star Standards',
        desc: 'See the exact engineering, AI grounding, security, accessibility, and handover checklists enforced on every release.',
        href: '/standards',
        cta: 'View Our Standards',
    },
    {
        step: '03',
        icon: FileSignature,
        title: 'Start Under Mutual NDA',
        desc: 'Book a direct scoping conversation with our engineers protected by our Mutual Non-Disclosure Agreement before sharing sensitive specs.',
        href: '/nda',
        cta: 'Read NDA Guide',
    },
];

export default function Testimonials() {
    return (
        <>
            <SEO
                title="Client Feedback & Verification Standards | Codiora Tech"
                description="Codiora Tech commitment to verified client feedback, zero fabricated reviews, inspectable engineering showcases, and accountable delivery."
                canonicalPath="/testimonials"
                breadcrumbs={[{ label: 'Testimonials', href: '/testimonials' }]}
            />

            <PageHeader
                eyebrow="Client Feedback"
                title="Real trust is earned in production, not invented quotes."
                description="We publish client testimonials strictly with explicit verification and permission. While formal public client reviews are being collected, you can evaluate our engineering directly through our live showcases, standards, and process."
                breadcrumbs={[{ label: 'Testimonials', href: '/testimonials' }]}
                actions={
                    <>
                        <Button href="/case-studies" variant="primary" size="md" arrow>
                            Explore Case Studies
                        </Button>
                        <Button
                            href={`mailto:${SITE_CONFIG.contact.email}?subject=Client%20Feedback%20for%20Codiora%20Tech`}
                            variant="secondary"
                            size="md"
                            external
                        >
                            Share Client Feedback
                        </Button>
                    </>
                }
            />

            {/* Verified Review Commitment Banner + Three Core Standards */}
            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-[#FAFBF8]">
                <div className="max-w-7xl mx-auto space-y-14">
                    <ScrollReveal y={20}>
                        <div className="bg-white border border-line rounded-[28px] p-8 sm:p-12 lg:p-14 text-center shadow-soft max-w-4xl mx-auto">
                            <div className="w-14 h-14 rounded-full bg-[#E5EFE0] border border-[#D4E3CC] text-forest flex items-center justify-center mx-auto mb-5">
                                <MessageSquareQuote className="w-6 h-6" aria-hidden="true" />
                            </div>
                            <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.14em] text-sage mb-2">
                                Transparency Commitment
                            </span>
                            <h2 className="font-heading text-2xl sm:text-3xl font-medium tracking-[-0.025em] text-[#0D1410] mb-3.5">
                                Verified public client reviews coming soon.
                            </h2>
                            <p className="text-sm sm:text-[15px] text-ink-muted max-w-2xl mx-auto leading-[1.72]">
                                Many agencies fill this page with fictional names and made-up ratings. We intentionally publish only attributable, consented client feedback. Have you collaborated with Codiora Tech and would like to share an attributed review? Write to us directly at{' '}
                                <a
                                    href={`mailto:${SITE_CONFIG.contact.email}`}
                                    className="font-semibold text-forest underline decoration-lime-brand decoration-2 underline-offset-2"
                                >
                                    {SITE_CONFIG.contact.email}
                                </a>
                                .
                            </p>
                        </div>
                    </ScrollReveal>

                    <div>
                        <SectionHeader
                            eyebrow="Verification Policy"
                            title="Three promises behind every review we publish."
                            description="How we keep social proof honest, traceable, and grounded in actual engineering work."
                            className="mb-10 sm:mb-12"
                        />

                        <StaggerContainer stagger={0.08} className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {CLIENT_STANDARDS.map((item) => {
                                const Icon = item.icon;
                                return (
                                    <StaggerItem key={item.title} y={20}>
                                        <div className="h-full bg-white border border-line rounded-[24px] p-7 sm:p-8 shadow-soft">
                                            <div className="w-11 h-11 rounded-full bg-[#E5EFE0] border border-[#D4E3CC] text-forest flex items-center justify-center mb-5">
                                                <Icon className="w-5 h-5" aria-hidden="true" />
                                            </div>
                                            <h3 className="font-heading text-xl font-medium tracking-[-0.02em] text-[#0D1410] mb-2.5">
                                                {item.title}
                                            </h3>
                                            <p className="text-sm text-ink-muted leading-relaxed">
                                                {item.desc}
                                            </p>
                                        </div>
                                    </StaggerItem>
                                );
                            })}
                        </StaggerContainer>
                    </div>
                </div>
            </section>

            {/* Dark-Forest Evaluation Paths */}
            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-white border-t border-line">
                <div className="max-w-7xl mx-auto">
                    <ScrollReveal y={22}>
                        <div className="rounded-[32px] bg-[#17221B] text-white p-7 sm:p-12 lg:p-14 shadow-elevated">
                            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-10 sm:mb-12">
                                <div className="lg:col-span-7">
                                    <span className="inline-block text-xs font-semibold uppercase tracking-[0.14em] text-lime-brand mb-3">
                                        Evaluate Us Firsthand
                                    </span>
                                    <h2 className="font-heading text-3xl sm:text-4xl lg:text-[2.75rem] font-medium tracking-[-0.03em] leading-[1.1] text-white">
                                        How prospective partners evaluate Codiora Tech today.
                                    </h2>
                                </div>
                                <div className="lg:col-span-5">
                                    <p className="text-sm sm:text-[15px] text-white/75 leading-relaxed">
                                        Test our technical depth directly through real software showcases, documented standards, and an engineering scoping conversation.
                                    </p>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                                {EVALUATION_PATHS.map((item) => {
                                    const Icon = item.icon;
                                    return (
                                        <div
                                            key={item.step}
                                            className="rounded-2xl bg-white/[0.06] border border-white/10 p-6 sm:p-7 flex flex-col justify-between gap-6"
                                        >
                                            <div>
                                                <div className="flex items-center justify-between mb-4">
                                                    <Icon className="w-5 h-5 text-lime-brand" aria-hidden="true" />
                                                    <span className="font-heading text-xs font-semibold text-white/50">
                                                        {item.step}
                                                    </span>
                                                </div>
                                                <h3 className="font-heading text-lg font-medium text-white mb-2">
                                                    {item.title}
                                                </h3>
                                                <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
                                                    {item.desc}
                                                </p>
                                            </div>
                                            <div>
                                                <Button href={item.href} variant="lime" size="sm" arrow>
                                                    {item.cta}
                                                </Button>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </ScrollReveal>
                </div>
            </section>

            <CtaSection
                eyebrow="Technical Discovery"
                title="Evaluate Our Engineering Thinking Firsthand."
                description="Book a focused scoping conversation to see how we approach architecture, applied AI, and predictable delivery."
                primaryLabel="Start a Conversation"
                primaryHref="/contact"
            />
        </>
    );
}
