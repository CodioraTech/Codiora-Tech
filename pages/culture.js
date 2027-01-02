import { BookOpen, CheckCircle2, Code2, MessageSquare, ShieldCheck, Users } from 'lucide-react';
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

const CULTURE_VALUES = [
    {
        icon: Code2,
        number: '01',
        title: 'Craft & Readability',
        desc: 'We write code for the next engineer who will read it, favoring clear abstractions, consistent naming, small pull requests, and thorough peer reviews.',
    },
    {
        icon: BookOpen,
        number: '02',
        title: 'Written Clarity',
        desc: 'Architecture decisions, API contracts, trade offs, and sprint updates are documented concisely so alignment holds cleanly across time zones.',
    },
    {
        icon: ShieldCheck,
        number: '03',
        title: 'Honest Scoping',
        desc: 'We surface technical trade offs, dependencies, and realistic constraints early instead of making promises software cannot sustain.',
    },
    {
        icon: MessageSquare,
        number: '04',
        title: 'Calm, Focused Execution',
        desc: 'We protect uninterrupted deep work blocks for complex engineering while keeping stakeholders continuously informed through live staging links.',
    },
    {
        icon: Users,
        number: '05',
        title: 'Shared Accountability',
        desc: 'Design, frontend, backend, AI, and cloud choices are coordinated collaboratively rather than thrown blindly over departmental walls.',
    },
    {
        icon: CheckCircle2,
        number: '06',
        title: 'Critical Continuous Learning',
        desc: 'Technology shifts rapidly, especially in applied AI. We test emerging tools critically and adopt only what proves reliable in production.',
    },
];

const WEEKLY_RITUALS = [
    {
        step: '01',
        title: 'Concise Architecture RFCs',
        desc: 'Before major schema or AI pipeline changes, engineers outline data flow, failure modes, and security boundaries in short written specs.',
    },
    {
        step: '02',
        title: 'Constructive Peer Code Reviews',
        desc: 'Every merge is reviewed for clarity, edge cases, input validation, accessibility, and maintainability rather than rubber-stamped.',
    },
    {
        step: '03',
        title: 'Live Staging Demonstrations',
        desc: 'Instead of slide decks, we show working software in staging environments every milestone so feedback happens early and concretely.',
    },
    {
        step: '04',
        title: 'Post Release Retrospectives',
        desc: 'After launches, we inspect logs, build times, and user friction to turn real lessons into permanent checklist improvements.',
    },
];

export default function Culture() {
    return (
        <>
            <SEO
                title="Engineering Culture | Codiora Tech"
                description="Explore the engineering values, written communication habits, and weekly rituals that shape how Codiora Tech builds software and AI systems."
                canonicalPath="/culture"
                breadcrumbs={[{ label: 'Culture', href: '/culture' }]}
            />

            <PageHeader
                eyebrow="Culture"
                title="Calm focus, clear writing, and genuine engineering pride."
                description="Great software comes from teams that protect deep thinking, communicate honestly, and hold every line of code to dependable production standards."
                breadcrumbs={[{ label: 'Culture', href: '/culture' }]}
                actions={
                    <>
                        <Button href="/standards" variant="primary" size="md" arrow>
                            Our Engineering Standards
                        </Button>
                        <Button href="/careers" variant="secondary" size="md">
                            Explore Careers
                        </Button>
                    </>
                }
            />

            {/* Six Operating Habits */}
            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-[#FAFBF8]">
                <div className="max-w-7xl mx-auto">
                    <SectionHeader
                        eyebrow="How We Operate"
                        title="Six habits behind our day to day engineering work."
                        description="Culture is not what sits on a poster. It is how pull requests get reviewed, how risks get surfaced, and how promises get kept."
                        className="mb-12 sm:mb-14"
                    />

                    <StaggerContainer stagger={0.08} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {CULTURE_VALUES.map((item) => {
                            const Icon = item.icon;
                            return (
                                <StaggerItem key={item.title} y={22}>
                                    <div className="h-full bg-white border border-line rounded-[24px] p-7 sm:p-8 shadow-soft">
                                        <div className="flex items-center justify-between gap-3 mb-6">
                                            <div className="w-12 h-12 rounded-full bg-[#E5EFE0] border border-[#D4E3CC] text-forest flex items-center justify-center">
                                                <Icon className="w-5 h-5" aria-hidden="true" />
                                            </div>
                                            <span className="font-heading text-xs font-semibold text-sage">
                                                {item.number}
                                            </span>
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
            </section>

            {/* Dark-Forest Weekly Engineering Rituals */}
            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-white border-t border-line">
                <div className="max-w-7xl mx-auto">
                    <ScrollReveal y={22}>
                        <div className="rounded-[32px] bg-[#17221B] text-white p-7 sm:p-12 lg:p-14 shadow-elevated">
                            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-10 sm:mb-12">
                                <div className="lg:col-span-7">
                                    <span className="inline-block text-xs font-semibold uppercase tracking-[0.14em] text-lime-brand mb-3">
                                        Engineering Cadence
                                    </span>
                                    <h2 className="font-heading text-3xl sm:text-4xl lg:text-[2.75rem] font-medium tracking-[-0.03em] leading-[1.1] text-white">
                                        Four rituals that keep delivery calm and predictable.
                                    </h2>
                                </div>
                                <div className="lg:col-span-5">
                                    <p className="text-sm sm:text-[15px] text-white/75 leading-relaxed">
                                        Simple, repeatable habits eliminate heroics and keep product velocity sustainable from kickoff through post launch evolution.
                                    </p>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                                {WEEKLY_RITUALS.map((ritual) => (
                                    <div
                                        key={ritual.step}
                                        className="rounded-2xl bg-white/[0.06] border border-white/10 p-6"
                                    >
                                        <span className="inline-block font-heading text-2xl font-medium text-lime-brand mb-4">
                                            {ritual.step}
                                        </span>
                                        <h3 className="font-heading text-lg font-medium text-white mb-2">
                                            {ritual.title}
                                        </h3>
                                        <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
                                            {ritual.desc}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </ScrollReveal>
                </div>
            </section>

            <CtaSection
                eyebrow="Build With Craft"
                title="Want to Build Software With a Team That Values Discipline?"
                description="Start a project conversation with our engineering leadership or explore our Internship Incubator."
                primaryLabel="Start a Project"
                primaryHref="/contact"
            />
        </>
    );
}
