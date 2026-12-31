import { CheckCircle2, Cloud, Code2, Cpu, Compass } from 'lucide-react';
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

const EVOLUTION_PILLARS = [
    {
        step: '01',
        icon: Code2,
        phase: 'Foundation',
        title: 'Full-Stack Web & Product Engineering',
        desc: 'Codiora Tech began in Dhaka with a direct engineering conviction: businesses deserve clean, custom web software built with modern React, Next.js, TypeScript, and maintainable backend APIs instead of fragile patched templates.',
        outcomes: [
            'Clean component design systems and accessible responsive UI',
            'Normalized relational database modeling and REST API contracts',
            'Direct collaboration between clients and the engineers writing code',
        ],
    },
    {
        step: '02',
        icon: Cpu,
        phase: 'Expansion',
        title: 'Applied AI Engineering & Business Automation',
        desc: 'As foundation models and retrieval systems matured, we expanded into practical AI engineering: grounded RAG pipelines, structured document extraction, support assistants, and human-in-the-loop operational agents.',
        outcomes: [
            'Grounded retrieval over verified business documents rather than guesswork',
            'Schema-validated AI integrations with clear fallbacks and rate limits',
            'Workflow automation eliminating repetitive manual coordination',
        ],
    },
    {
        step: '03',
        icon: Cloud,
        phase: 'Integration',
        title: 'Unified Cloud, DevOps & Security Hardening',
        desc: 'Great software still fails when infrastructure is brittle. Bringing Docker containerization, automated CI/CD gates, Redis protection, and security headers under the same roof allowed us to ship complete production platforms.',
        outcomes: [
            'Reproducible container builds and staging-to-production pipelines',
            'Defense-in-depth headers, secret isolation, and automated QA checks',
            '100% client ownership of repositories, cloud accounts, and runbooks',
        ],
    },
    {
        step: '04',
        icon: Compass,
        phase: 'Today & Forward',
        title: 'Long-Term Software & AI Engineering Partner',
        desc: 'Today, Codiora Tech operates as a focused international-quality engineering studio from Dhaka, combining software craftsmanship, applied AI, cloud reliability, and hands-on engineering mentorship through CodeCamp and our Internship Program.',
        outcomes: [
            'Four integrated engineering practices aligned to real business goals',
            'Structured 3-cohort annual Engineering Internship Incubator',
            'Uncompromising commitment to honesty, confidentiality, and clean handover',
        ],
    },
];

const CORE_CONVICTION = [
    {
        title: 'Honest Capabilities',
        desc: 'We never inflate team size, fabricate client logos, or claim unverified metrics. Trust begins with clear, verifiable engineering work.',
    },
    {
        title: 'Engineering First',
        desc: 'Every engagement is shaped by architects and full-stack engineers who understand trade-offs, security, and maintainability firsthand.',
    },
    {
        title: 'Built to Endure',
        desc: 'We design software, AI workflows, and cloud foundations that your internal team can confidently inspect, extend, and own for years.',
    },
];

export default function History() {
    return (
        <>
            <SEO
                title="Our Story & History | Codiora Tech"
                description="Learn how Codiora Tech evolved from full-stack web engineering into an integrated software development, AI engineering, and cloud partner."
                canonicalPath="/history"
                breadcrumbs={[{ label: 'History', href: '/history' }]}
            />

            <PageHeader
                eyebrow="Our Story"
                title="Built around practical engineering from day one."
                description="Our trajectory has been guided by one steady principle: combine modern software craftsmanship with honest, business-focused technical execution."
                breadcrumbs={[{ label: 'History', href: '/history' }]}
                actions={
                    <>
                        <Button href="/about" variant="primary" size="md" arrow>
                            About Codiora Tech
                        </Button>
                        <Button href="/team" variant="secondary" size="md">
                            Meet Our Disciplines
                        </Button>
                    </>
                }
            />

            {/* Evolution Timeline */}
            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-[#FAFBF8]">
                <div className="max-w-6xl mx-auto">
                    <SectionHeader
                        eyebrow="Evolution"
                        title="How our engineering practice developed."
                        description="Each capability we added solved real bottlenecks our clients faced when taking digital products from concept to dependable production."
                        className="mb-12 sm:mb-14"
                    />

                    <StaggerContainer stagger={0.09} className="space-y-6">
                        {EVOLUTION_PILLARS.map((item) => {
                            const Icon = item.icon;
                            return (
                                <StaggerItem key={item.step} y={22}>
                                    <article className="bg-white border border-line rounded-[26px] p-7 sm:p-9 lg:p-10 shadow-soft grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
                                        <div className="lg:col-span-4 flex items-start gap-4">
                                            <div className="w-12 h-12 rounded-full bg-[#E5EFE0] border border-[#D4E3CC] text-forest flex items-center justify-center shrink-0">
                                                <Icon className="w-5 h-5" aria-hidden="true" />
                                            </div>
                                            <div>
                                                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-sage block">
                                                    Stage {item.step} · {item.phase}
                                                </span>
                                                <h3 className="font-heading text-xl sm:text-2xl font-medium tracking-[-0.02em] text-[#0D1410] mt-1">
                                                    {item.title}
                                                </h3>
                                            </div>
                                        </div>

                                        <div className="lg:col-span-8 space-y-5">
                                            <p className="text-sm sm:text-[15px] text-ink-muted leading-[1.72]">
                                                {item.desc}
                                            </p>
                                            <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-line">
                                                {item.outcomes.map((outcome) => (
                                                    <li
                                                        key={outcome}
                                                        className="flex items-start gap-2 text-xs text-ink-secondary leading-relaxed"
                                                    >
                                                        <CheckCircle2
                                                            className="w-3.5 h-3.5 text-sage shrink-0 mt-0.5"
                                                            aria-hidden="true"
                                                        />
                                                        <span>{outcome}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </article>
                                </StaggerItem>
                            );
                        })}
                    </StaggerContainer>
                </div>
            </section>

            {/* Dark-Forest Long-Term Conviction */}
            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-white border-t border-line">
                <div className="max-w-7xl mx-auto">
                    <ScrollReveal y={22}>
                        <div className="rounded-[32px] bg-[#17221B] text-white p-7 sm:p-12 lg:p-14 shadow-elevated">
                            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-10 sm:mb-12">
                                <div className="lg:col-span-7">
                                    <span className="inline-block text-xs font-semibold uppercase tracking-[0.14em] text-lime-brand mb-3">
                                        What Never Changes
                                    </span>
                                    <h2 className="font-heading text-3xl sm:text-4xl lg:text-[2.75rem] font-medium tracking-[-0.03em] leading-[1.1] text-white">
                                        The principles guiding our long-term direction.
                                    </h2>
                                </div>
                                <div className="lg:col-span-5">
                                    <p className="text-sm sm:text-[15px] text-white/75 leading-relaxed">
                                        Frameworks and models evolve rapidly, but dependable software always depends on clarity, ownership, and disciplined engineering.
                                    </p>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                                {CORE_CONVICTION.map((item) => (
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
                eyebrow="Build Together"
                title="Let's Build Your Next Product Chapter Together."
                description="Explore how Codiora Tech can support your custom software, applied AI, and cloud roadmap."
                primaryLabel="Get in Touch"
                primaryHref="/contact"
            />
        </>
    );
}
