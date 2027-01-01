import Link from 'next/link';
import { Building2, ChevronRight, Rocket } from 'lucide-react';
import { ScrollReveal, StaggerContainer, StaggerItem } from '@/components/ui/MotionPrimitives';

const TRACKS = [
    {
        id: 'startups',
        title: 'For Startups',
        icon: Rocket,
        href: '/contact?service=software-development',
        summary: 'Move from idea to dependable MVP and scalable product architecture without bloated overhead.',
        points: [
            'Deploy modern tech stacks quickly & cost-efficiently',
            'Launch products & MVPs faster',
            'Scale applications cleanly as growth accelerates',
        ],
    },
    {
        id: 'enterprises',
        title: 'For Enterprises',
        icon: Building2,
        href: '/contact?service=ai-automation',
        summary: 'Modernize internal systems and automate high-friction workflows with maintainable engineering.',
        points: [
            'Transform legacy systems into agile platforms',
            'Automate operations & maximize engineering ROI',
            'Accelerate speed to market with AI-ready architecture',
        ],
    },
];

/**
 * Clean light editorial Startups-to-Enterprises section matching Codiora Tech's
 * site-wide typography, inline eyebrow format, and calm surface hierarchy.
 */
export default function StartupsEnterprisesSection() {
    return (
        <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-white border-t border-line/70">
            <div className="max-w-7xl mx-auto">
                <ScrollReveal
                    y={24}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center mb-12 sm:mb-16"
                >
                    <div className="lg:col-span-7">
                        <h2 className="font-heading text-[2.15rem] sm:text-[2.95rem] lg:text-[3.35rem] font-medium tracking-[-0.03em] leading-[1.12] text-[#0D1410]">
                            <span className="inline-block text-xs sm:text-[15px] font-normal text-ink-muted tracking-normal align-middle mr-6 sm:mr-12">
                                Partners
                            </span>
                            From Startups to Enterprises: Your Trusted Software Partner
                        </h2>
                    </div>
                    <div className="lg:col-span-5 lg:flex lg:justify-end">
                        <p className="text-sm sm:text-[15px] text-ink-muted leading-[1.68] max-w-md">
                            Leverage our hands-on software and AI engineering expertise to build custom digital platforms that streamline operations, automate manual work, and grow cleanly around your unique business goals.
                        </p>
                    </div>
                </ScrollReveal>

                <StaggerContainer stagger={0.1} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {TRACKS.map((track) => {
                        const Icon = track.icon;
                        return (
                            <StaggerItem key={track.id} y={24}>
                                <div className="h-full rounded-[24px] bg-[#F9FAF8] border border-line p-7 sm:p-9 lg:p-10 flex flex-col justify-between shadow-soft transition-colors hover:border-[#C9DBC0]">
                                    <div>
                                        <div className="w-12 h-12 rounded-full bg-[#9BB08E] text-white flex items-center justify-center mb-7">
                                            <Icon className="w-5 h-5 stroke-[1.85]" aria-hidden="true" />
                                        </div>

                                        <h3 className="font-heading text-2xl sm:text-[1.75rem] font-medium tracking-[-0.025em] text-[#0D1410] mb-3">
                                            {track.title}
                                        </h3>

                                        <p className="text-sm text-ink-muted leading-[1.65] mb-6 max-w-md">
                                            {track.summary}
                                        </p>

                                        <ul className="space-y-3 mb-8">
                                            {track.points.map((point) => (
                                                <li
                                                    key={point}
                                                    className="flex items-start gap-2.5 text-sm text-ink-secondary leading-[1.55]"
                                                >
                                                    <span
                                                        className="w-5 h-5 rounded-full bg-[#E6F0DF] text-forest inline-flex items-center justify-center shrink-0 mt-0.5"
                                                        aria-hidden="true"
                                                    >
                                                        <ChevronRight className="w-3.5 h-3.5 stroke-[2.2]" />
                                                    </span>
                                                    <span>{point}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    <div>
                                        <Link
                                            href={track.href}
                                            className="inline-flex items-center justify-center px-7 py-3 rounded-full bg-[#D5E8C7] hover:bg-lime-brand text-forest text-xs sm:text-sm font-semibold transition-colors"
                                        >
                                            Get in Touch
                                        </Link>
                                    </div>
                                </div>
                            </StaggerItem>
                        );
                    })}
                </StaggerContainer>
            </div>
        </section>
    );
}
