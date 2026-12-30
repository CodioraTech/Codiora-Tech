import { CheckCircle2, Compass, Cpu, Eye, ShieldCheck, Target, Users } from 'lucide-react';
import SEO from '@/components/SEO';
import PageHeader from '@/components/ui/PageHeader';
import SectionHeader from '@/components/ui/SectionHeader';
import FounderMessage from '@/components/FounderMessage';
import Button from '@/components/ui/Button';
import CtaSection from '@/components/ui/CtaSection';
import { getCoreServices } from '@/lib/services';
import Link from 'next/link';

const PRINCIPLES = [
    {
        title: 'Clarity before complexity',
        desc: 'We start by clarifying the real business problem and user workflow before introducing extra frameworks, queues, or AI layers.',
    },
    {
        title: 'Maintainable by design',
        desc: 'Clean folder structure, clear naming, typed interfaces, and readable documentation ensure code remains easy to evolve after delivery.',
    },
    {
        title: 'Practical, grounded AI',
        desc: 'We apply LLMs, RAG, and automation where they create genuine operational leverage—paired with deterministic validation and human oversight.',
    },
    {
        title: 'Security & accessibility as defaults',
        desc: 'Input validation, environment secret hygiene, semantic HTML, and responsive usability are built into standard delivery, not deferred.',
    },
];

const TEAM_APPROACH = [
    {
        icon: Users,
        title: 'Direct Engineering Collaboration',
        desc: 'Clients speak directly with the engineers making architectural and implementation decisions—preventing requirements from getting lost in translation.',
    },
    {
        icon: Compass,
        title: 'Written Technical Alignment',
        desc: 'Clear architectural notes, milestone breakdowns, and staging links keep decisions transparent across local and international time zones.',
    },
    {
        icon: ShieldCheck,
        title: 'Full Ownership & Handover',
        desc: 'We structure repositories, environment docs, and deployment pipelines so your internal team can run and extend the system independently.',
    },
];

export default function About() {
    const coreServices = getCoreServices();

    return (
        <>
            <SEO
                title="About Us | Codiora Tech"
                description="Learn about Codiora Tech's mission, vision, engineering philosophy, and practical approach to building software and intelligent systems from Dhaka, Bangladesh."
                canonicalPath="/about"
                breadcrumbs={[{ label: 'About', href: '/about' }]}
            />

            <PageHeader
                eyebrow="About Codiora Tech"
                title="Building practical software and intelligent systems that help businesses move forward."
                description="Codiora Tech is a software development and AI engineering company based in Dhaka, Bangladesh. We work with businesses and product teams to design, build, and modernize digital platforms, AI-powered applications, and reliable operational automation."
                breadcrumbs={[{ label: 'About', href: '/about' }]}
                actions={
                    <>
                        <Button href="/contact" variant="primary" size="md" arrow>
                            Start a Conversation
                        </Button>
                        <Button href="/process" variant="secondary" size="md">
                            Our Development Process
                        </Button>
                    </>
                }
            />

            {/* Company Introduction & Engineering Philosophy */}
            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-canvas">
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
                    <div className="lg:col-span-5">
                        <span className="text-xs font-semibold uppercase tracking-[0.14em] text-sage">
                            Engineering Philosophy
                        </span>
                        <h2 className="font-heading text-3xl sm:text-4xl font-bold text-forest mt-3 leading-tight">
                            Software built to endure real-world usage, not just launch day.
                        </h2>
                    </div>

                    <div className="lg:col-span-7 space-y-5 text-base text-ink-secondary leading-relaxed">
                        <p>
                            Modern businesses do not need bloated slide decks or trend-driven technology stacks. They need clear technical judgment, reliable engineering execution, and software that solves operational problems cleanly.
                        </p>
                        <p className="text-ink-muted">
                            At Codiora Tech, we combine full-stack web and backend software engineering with applied AI integration and cloud discipline. Whether architecting a custom SaaS platform, embedding a retrieval-grounded AI assistant, automating cross-system workflows, or hardening deployment pipelines, our focus stays on long-term reliability and clarity.
                        </p>
                    </div>
                </div>
            </section>

            {/* Mission & Vision */}
            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-white border-y border-line">
                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-canvas border border-line rounded-3xl p-8 sm:p-10 flex flex-col justify-between">
                        <div>
                            <div className="w-12 h-12 rounded-2xl bg-lime-soft border border-lime-border text-forest flex items-center justify-center mb-6">
                                <Target className="w-5 h-5" aria-hidden="true" />
                            </div>
                            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-sage">
                                Mission
                            </span>
                            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-forest mt-2 mb-4">
                                Deliver dependable software and practical AI engineering.
                            </h2>
                            <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                                Help startups, growing companies, and operational teams turn complex product ideas and manual workflows into clean, maintainable digital systems that deliver lasting business value.
                            </p>
                        </div>
                    </div>

                    <div className="bg-forest text-white border border-forest-soft rounded-3xl p-8 sm:p-10 flex flex-col justify-between">
                        <div>
                            <div className="w-12 h-12 rounded-2xl bg-white/10 text-lime-brand flex items-center justify-center mb-6">
                                <Eye className="w-5 h-5" aria-hidden="true" />
                            </div>
                            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-lime-brand">
                                Vision &amp; Long-Term Direction
                            </span>
                            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white mt-2 mb-4">
                                A trusted long-term technology partner for intelligent products.
                            </h2>
                            <p className="text-sm sm:text-base text-white/75 leading-relaxed">
                                Grow as an engineering-driven company recognized for thoughtful software architecture, responsible AI adoption, transparent collaboration, and digital products that stand the test of real operational scale.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Core Capabilities */}
            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-canvas">
                <div className="max-w-7xl mx-auto">
                    <SectionHeader
                        eyebrow="Core Capabilities"
                        title="Four tightly connected areas of engineering."
                        className="mb-12"
                    />
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                        {coreServices.map((service) => (
                            <Link
                                key={service.slug}
                                href={`/services/${service.slug}`}
                                className="group bg-white border border-line rounded-3xl p-6 hover:border-forest/25 hover:shadow-card transition-all flex flex-col justify-between"
                            >
                                <div>
                                    <span className="font-heading text-xs font-bold text-sage tracking-wider">
                                        {service.number}
                                    </span>
                                    <h3 className="font-heading text-lg font-bold text-forest mt-2 mb-2 group-hover:text-sage transition-colors">
                                        {service.title}
                                    </h3>
                                    <p className="text-sm text-ink-muted leading-relaxed">
                                        {service.summary}
                                    </p>
                                </div>
                                <span className="mt-5 text-xs font-semibold text-forest">
                                    Explore →
                                </span>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Development Principles & Team Approach */}
            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-white border-y border-line">
                <div className="max-w-7xl mx-auto space-y-20">
                    <div>
                        <SectionHeader
                            eyebrow="Development Principles"
                            title="How we make engineering decisions."
                            className="mb-10"
                        />
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {PRINCIPLES.map((item) => (
                                <div
                                    key={item.title}
                                    className="bg-canvas border border-line rounded-3xl p-7 flex items-start gap-4"
                                >
                                    <CheckCircle2
                                        className="w-5 h-5 text-sage shrink-0 mt-0.5"
                                        aria-hidden="true"
                                    />
                                    <div>
                                        <h3 className="font-heading text-lg font-bold text-forest mb-1.5">
                                            {item.title}
                                        </h3>
                                        <p className="text-sm text-ink-muted leading-relaxed">
                                            {item.desc}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div>
                        <SectionHeader
                            eyebrow="Team Approach"
                            title="Lean, accountable, and built around clear communication."
                            className="mb-10"
                        />
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {TEAM_APPROACH.map((item) => {
                                const Icon = item.icon;
                                return (
                                    <div
                                        key={item.title}
                                        className="bg-canvas border border-line rounded-3xl p-7"
                                    >
                                        <div className="w-11 h-11 rounded-2xl bg-white border border-line text-forest flex items-center justify-center mb-5">
                                            <Icon className="w-5 h-5" aria-hidden="true" />
                                        </div>
                                        <h3 className="font-heading text-lg font-bold text-forest mb-2">
                                            {item.title}
                                        </h3>
                                        <p className="text-sm text-ink-muted leading-relaxed">
                                            {item.desc}
                                        </p>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </section>

            {/* Verified Founder Message */}
            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-canvas">
                <div className="max-w-5xl mx-auto">
                    <FounderMessage />
                </div>
            </section>

            <CtaSection
                title="Looking for a dependable engineering partner?"
                description="Let's discuss your product goals, technical challenges, and how we can help move them forward."
                primaryLabel="Get in Touch"
                primaryHref="/contact"
                secondaryLabel="Explore Our Work"
                secondaryHref="/portfolio"
            />
        </>
    );
}
