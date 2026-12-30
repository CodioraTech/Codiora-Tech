import SEO from '@/components/SEO';
import PageHeader from '@/components/ui/PageHeader';
import SectionHeader from '@/components/ui/SectionHeader';
import CtaSection from '@/components/ui/CtaSection';

const EVOLUTION_PILLARS = [
    {
        step: '01',
        title: 'Foundations in Full-Stack Web Engineering',
        desc: 'Codiora Tech began with a focus on clean web engineering, building modern React, Next.js, and backend API systems structured for maintainability.',
    },
    {
        step: '02',
        title: 'Expanding Into Applied AI & Automation',
        desc: 'As large language models and intelligent workflows matured, we expanded into practical AI engineering: retrieval-grounded assistants, document automation, and human-in-the-loop agents.',
    },
    {
        step: '03',
        title: 'Integrated Cloud & Production Reliability',
        desc: 'Bringing together software development, applied AI, and cloud engineering under one roof allows us to deliver complete, production-ready digital products rather than isolated prototypes.',
    },
];

export default function History() {
    return (
        <>
            <SEO
                title="Our Story & Direction | Codiora Tech"
                description="Learn how Codiora Tech evolved from full-stack web engineering into an integrated software development, AI engineering, and cloud partner."
                canonicalPath="/history"
                breadcrumbs={[{ label: 'Our Story', href: '/history' }]}
            />

            <PageHeader
                eyebrow="Our Story"
                title="Built around practical engineering from day one."
                description="Our trajectory has been guided by one consistent principle: pair modern software craftsmanship with honest, business-focused technical execution."
                breadcrumbs={[{ label: 'Our Story', href: '/history' }]}
            />

            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-canvas">
                <div className="max-w-5xl mx-auto">
                    <SectionHeader
                        eyebrow="Evolution"
                        title="How our engineering focus developed."
                        className="mb-12"
                    />
                    <div className="space-y-6">
                        {EVOLUTION_PILLARS.map((item) => (
                            <div
                                key={item.step}
                                className="bg-white border border-line rounded-3xl p-7 sm:p-9 shadow-soft flex flex-col sm:flex-row gap-6 items-start"
                            >
                                <span className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-lime-soft border border-lime-border font-heading text-xs font-bold text-forest shrink-0">
                                    {item.step}
                                </span>
                                <div>
                                    <h3 className="font-heading text-xl sm:text-2xl font-bold text-forest mb-2">
                                        {item.title}
                                    </h3>
                                    <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                                        {item.desc}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <CtaSection
                title="Let's build your next chapter together."
                description="Explore how Codiora Tech can support your software and AI product roadmap."
                primaryLabel="Get in Touch"
                primaryHref="/contact"
                secondaryLabel="About Us"
                secondaryHref="/about"
            />
        </>
    );
}
