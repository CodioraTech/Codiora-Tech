import Link from 'next/link';
import Image from 'next/image';
import { CheckCircle2, Compass, Eye, MapPin, ShieldCheck, Target, Users } from 'lucide-react';
import SEO from '@/components/SEO';
import PageHeader from '@/components/ui/PageHeader';
import SectionHeader from '@/components/ui/SectionHeader';
import FounderMessage from '@/components/FounderMessage';
import Button from '@/components/ui/Button';
import CtaSection from '@/components/ui/CtaSection';
import { ScrollReveal, StaggerContainer, StaggerItem } from '@/components/ui/MotionPrimitives';
import { getCoreServices } from '@/lib/services';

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
        desc: 'We apply LLMs, RAG, and automation where they create genuine operational leverage, paired with deterministic validation and human oversight.',
    },
    {
        title: 'Security & accessibility as defaults',
        desc: 'Input validation, environment secret hygiene, semantic HTML, and responsive usability are built into standard delivery from day one.',
    },
];

const TEAM_APPROACH = [
    {
        icon: Users,
        title: 'Direct Engineering Collaboration',
        desc: 'Clients speak directly with the engineers making architectural and implementation decisions so requirements stay crystal clear.',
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
                description="Codiora Tech is a software development and AI engineering company based in Dhaka, Bangladesh. We work with businesses and product teams to design, build, and modernize digital platforms, AI powered applications, and reliable operational automation."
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

            {/* Team & Engineering Studio Visual Section */}
            <section className="py-14 sm:py-20 px-5 sm:px-6 lg:px-8 bg-white">
                <div className="max-w-7xl mx-auto">
                    <SectionHeader
                        eyebrow="Who We Are"
                        title="Real engineers collaborating side by side to ship dependable products."
                        description="From initial architecture reviews to staging walkthroughs, our team in Dhaka works closely with founders and product leaders to turn complex requirements into clean software."
                        className="mb-10 sm:mb-12"
                    />

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                        <ScrollReveal y={22} className="lg:col-span-7">
                            <div className="relative aspect-[16/9.5] w-full rounded-[28px] overflow-hidden border border-line bg-surface-muted shadow-card">
                                <Image
                                    src="/images/why/about-us.webp"
                                    alt="Codiora Tech engineers collaborating at our Dhaka workspace"
                                    fill
                                    priority
                                    sizes="(max-width: 1024px) 100vw, 60vw"
                                    className="object-cover object-center"
                                />
                                <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-forest/65 via-forest/20 to-transparent pointer-events-none" />
                                <div className="absolute bottom-4 left-4 sm:bottom-5 sm:left-5 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/95 backdrop-blur-sm border border-line text-xs font-semibold text-forest shadow-soft">
                                    <MapPin className="w-3.5 h-3.5 text-sage shrink-0" aria-hidden="true" />
                                    <span>Dhaka Engineering Studio · Direct Team Collaboration</span>
                                </div>
                            </div>
                        </ScrollReveal>

                        <ScrollReveal y={22} delay={0.08} className="lg:col-span-5 space-y-5">
                            <div className="bg-[#F9FAF8] border border-line rounded-[24px] p-6 sm:p-7">
                                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-sage">
                                    How We Operate
                                </span>
                                <h3 className="font-heading text-xl sm:text-2xl font-medium tracking-[-0.02em] text-[#0D1410] mt-2 mb-3">
                                    Engineering clarity without agency layers.
                                </h3>
                                <p className="text-sm sm:text-[15px] text-ink-muted leading-relaxed">
                                    When you partner with Codiora Tech, you work directly with the software architects, AI engineers, and interface designers responsible for shipping your product. Every milestone is backed by written specs, live staging builds, and transparent handover.
                                </p>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="bg-[#EEF4E9] border border-[#D4E3CC] rounded-[20px] p-5">
                                    <p className="font-heading text-2xl font-medium text-[#0D1410]">100%</p>
                                    <p className="text-xs text-forest/80 mt-1">Source Code &amp; IP Ownership</p>
                                </div>
                                <div className="bg-[#F9FAF8] border border-line rounded-[20px] p-5">
                                    <p className="font-heading text-2xl font-medium text-[#0D1410]">NDA</p>
                                    <p className="text-xs text-ink-muted mt-1">
                                        Mutual protection{' '}
                                        <Link href="/nda" className="font-semibold text-forest underline underline-offset-2">
                                            details
                                        </Link>
                                    </p>
                                </div>
                            </div>
                        </ScrollReveal>
                    </div>
                </div>
            </section>

            {/* Company Introduction & Engineering Philosophy */}
            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-[#FAFBF8] border-t border-line">
                <div className="max-w-7xl mx-auto">
                    <SectionHeader
                        eyebrow="Philosophy"
                        title="Software built to endure real world usage, not just launch day."
                        description="Modern businesses need clear technical judgment, reliable engineering execution, and software that solves operational problems cleanly."
                        className="mb-10 sm:mb-12"
                    />

                    <ScrollReveal y={18} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="bg-[#F9FAF8] border border-line rounded-[24px] p-7 sm:p-8">
                            <p className="text-sm sm:text-base text-ink-secondary leading-[1.7]">
                                At Codiora Tech, we combine full stack web and backend software engineering with applied AI integration and cloud discipline. We skip bloated slide decks and focus on architecture that holds up in production.
                            </p>
                        </div>
                        <div className="bg-[#F9FAF8] border border-line rounded-[24px] p-7 sm:p-8">
                            <p className="text-sm sm:text-base text-ink-muted leading-[1.7]">
                                Whether architecting a custom SaaS platform, embedding a retrieval grounded AI assistant, automating cross system workflows, or hardening deployment pipelines, our focus stays on long term reliability and clarity.
                            </p>
                        </div>
                    </ScrollReveal>
                </div>
            </section>

            {/* Mission & Vision */}
            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-[#FAFBF8] border-y border-line">
                <div className="max-w-7xl mx-auto">
                    <SectionHeader
                        eyebrow="Purpose"
                        title="Mission & long term engineering direction."
                        description="Practical goals that guide every software architecture, AI workflow, and client partnership."
                        className="mb-12 sm:mb-14"
                    />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <ScrollReveal y={20} className="bg-white border border-line rounded-[26px] p-8 sm:p-10 flex flex-col justify-between">
                            <div>
                                <div className="w-12 h-12 rounded-full bg-[#E5EFE0] text-forest flex items-center justify-center mb-6">
                                    <Target className="w-5 h-5" aria-hidden="true" />
                                </div>
                                <span className="text-xs font-medium text-sage">Mission</span>
                                <h3 className="font-heading text-2xl sm:text-[1.75rem] font-medium tracking-[-0.02em] text-[#0D1410] mt-2 mb-4 leading-snug">
                                    Deliver dependable software and practical AI engineering.
                                </h3>
                                <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                                    Help startups, growing companies, and operational teams turn complex product ideas and manual workflows into clean, maintainable digital systems that deliver lasting business value.
                                </p>
                            </div>
                        </ScrollReveal>

                        <ScrollReveal y={20} delay={0.08} className="bg-forest text-white border border-forest-soft rounded-[26px] p-8 sm:p-10 flex flex-col justify-between">
                            <div>
                                <div className="w-12 h-12 rounded-full bg-white/10 text-lime-brand flex items-center justify-center mb-6">
                                    <Eye className="w-5 h-5" aria-hidden="true" />
                                </div>
                                <span className="text-xs font-medium text-lime-brand">
                                    Vision &amp; Direction
                                </span>
                                <h3 className="font-heading text-2xl sm:text-[1.75rem] font-medium tracking-[-0.02em] text-white mt-2 mb-4 leading-snug">
                                    A trusted long term technology partner for intelligent products.
                                </h3>
                                <p className="text-sm sm:text-base text-white/75 leading-relaxed">
                                    Grow as an engineering driven company recognized for thoughtful software architecture, responsible AI adoption, transparent collaboration, and digital products that stand the test of real operational scale.
                                </p>
                            </div>
                        </ScrollReveal>
                    </div>
                </div>
            </section>

            {/* Core Capabilities */}
            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-white">
                <div className="max-w-7xl mx-auto">
                    <SectionHeader
                        eyebrow="Capabilities"
                        title="Four tightly connected areas of engineering."
                        description="From core web platforms to applied AI pipelines and resilient cloud operations."
                        className="mb-12 sm:mb-14"
                    />
                    <StaggerContainer stagger={0.08} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                        {coreServices.map((service) => (
                            <StaggerItem key={service.slug} y={20}>
                                <Link
                                    href={`/services/${service.slug}`}
                                    className="group bg-[#F9FAF8] border border-line rounded-[24px] p-6 sm:p-7 hover:bg-white hover:border-forest/25 hover:shadow-card transition-all flex flex-col justify-between h-full"
                                >
                                    <div>
                                        <span className="font-heading text-xs font-bold text-sage tracking-wider">
                                            {service.number}
                                        </span>
                                        <h3 className="font-heading text-lg font-medium tracking-[-0.015em] text-[#0D1410] mt-2 mb-2 group-hover:text-sage transition-colors">
                                            {service.title}
                                        </h3>
                                        <p className="text-sm text-ink-muted leading-relaxed">
                                            {service.summary}
                                        </p>
                                    </div>
                                    <span className="mt-6 text-xs font-semibold text-forest">
                                        Explore →
                                    </span>
                                </Link>
                            </StaggerItem>
                        ))}
                    </StaggerContainer>
                </div>
            </section>

            {/* Development Principles & Team Approach */}
            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-[#FAFBF8] border-y border-line">
                <div className="max-w-7xl mx-auto space-y-20">
                    <div>
                        <SectionHeader
                            eyebrow="Principles"
                            title="How we make engineering decisions."
                            description="Simple, durable rules we follow across every sprint, architecture review, and deployment."
                            className="mb-12"
                        />
                        <StaggerContainer stagger={0.08} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {PRINCIPLES.map((item) => (
                                <StaggerItem key={item.title} y={18}>
                                    <div className="bg-white border border-line rounded-[24px] p-7 flex items-start gap-4 h-full">
                                        <CheckCircle2
                                            className="w-5 h-5 text-sage shrink-0 mt-0.5"
                                            aria-hidden="true"
                                        />
                                        <div>
                                            <h3 className="font-heading text-lg font-medium text-[#0D1410] mb-1.5">
                                                {item.title}
                                            </h3>
                                            <p className="text-sm text-ink-muted leading-relaxed">
                                                {item.desc}
                                            </p>
                                        </div>
                                    </div>
                                </StaggerItem>
                            ))}
                        </StaggerContainer>
                    </div>

                    <div>
                        <SectionHeader
                            eyebrow="Team Approach"
                            title="Lean, accountable, and built around clear communication."
                            description="Direct access to the builders owning your codebase, documentation, and cloud handover."
                            className="mb-12"
                        />
                        <StaggerContainer stagger={0.08} className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {TEAM_APPROACH.map((item) => {
                                const Icon = item.icon;
                                return (
                                    <StaggerItem key={item.title} y={18}>
                                        <div className="bg-white border border-line rounded-[24px] p-7 h-full">
                                            <div className="w-11 h-11 rounded-full bg-[#9BB08E] text-white flex items-center justify-center mb-5">
                                                <Icon className="w-5 h-5" aria-hidden="true" />
                                            </div>
                                            <h3 className="font-heading text-lg font-medium text-[#0D1410] mb-2">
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

            {/* Culture & Shared Milestones Visual Section */}
            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-white border-b border-line">
                <div className="max-w-7xl mx-auto">
                    <SectionHeader
                        eyebrow="Our People & Culture"
                        title="Celebrating progress, built on genuine teamwork."
                        description="Shipping reliable software takes focus, trust, and people who genuinely care about getting the details right. We celebrate every clean launch and milestone together."
                        className="mb-10 sm:mb-12"
                    />

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                        <ScrollReveal y={22} className="lg:col-span-5 space-y-5 order-2 lg:order-1">
                            <div className="rounded-[26px] bg-gradient-to-br from-[#F2F7EE] via-[#F7FAF5] to-[#ECF3E7] border border-[#DCE7D4] p-7 sm:p-8 space-y-5">
                                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-sage">
                                    How We Work Together
                                </span>
                                <h3 className="font-heading text-xl sm:text-2xl font-medium tracking-[-0.02em] text-[#0D1410] leading-snug">
                                    A supportive team culture focused on quality and shared growth.
                                </h3>
                                <ul className="space-y-3.5 text-sm text-[#455048] leading-relaxed">
                                    <li className="flex items-start gap-3">
                                        <CheckCircle2 className="w-[18px] h-[18px] text-sage shrink-0 mt-0.5" aria-hidden="true" />
                                        <span>
                                            <strong className="font-semibold text-[#0D1410]">Ownership mindset:</strong>{' '}
                                            Every engineer understands the product goal and stands behind what ships.
                                        </span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <CheckCircle2 className="w-[18px] h-[18px] text-sage shrink-0 mt-0.5" aria-hidden="true" />
                                        <span>
                                            <strong className="font-semibold text-[#0D1410]">Open collaboration:</strong>{' '}
                                            Constructive code reviews and candid technical discussions keep quality high.
                                        </span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <CheckCircle2 className="w-[18px] h-[18px] text-sage shrink-0 mt-0.5" aria-hidden="true" />
                                        <span>
                                            <strong className="font-semibold text-[#0D1410]">Continuous learning:</strong>{' '}
                                            We stay curious across modern web, AI, automation, and cloud engineering.
                                        </span>
                                    </li>
                                </ul>

                                <div className="pt-2 flex flex-wrap gap-3">
                                    <Button href="/culture" variant="primary" size="sm" arrow>
                                        Explore Our Culture
                                    </Button>
                                    <Button href="/careers" variant="secondary" size="sm">
                                        View Careers
                                    </Button>
                                </div>
                            </div>
                        </ScrollReveal>

                        <ScrollReveal y={22} delay={0.08} className="lg:col-span-7 order-1 lg:order-2">
                            <div className="relative aspect-[16/9.2] w-full rounded-[28px] overflow-hidden border border-line bg-surface-muted shadow-card">
                                <Image
                                    src="/images/why/team-celebration.webp"
                                    alt="Smiling team members celebrating a successful milestone together inside a bright glass walled office"
                                    fill
                                    sizes="(max-width: 1024px) 100vw, 60vw"
                                    className="object-cover object-top"
                                />
                            </div>
                        </ScrollReveal>
                    </div>
                </div>
            </section>

            {/* Verified Founder Message */}
            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-white">
                <div className="max-w-5xl mx-auto">
                    <FounderMessage />
                </div>
            </section>

            <CtaSection
                eyebrow="Start a Project"
                title="Looking for a dependable engineering partner?"
                description="Let's discuss your product goals, technical challenges, and how we can help move them forward."
                primaryLabel="Get in Touch"
                primaryHref="/contact"
                secondaryLabel="Explore Case Studies"
                secondaryHref="/case-studies"
            />
        </>
    );
}
