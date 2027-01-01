import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { ScrollReveal, StaggerContainer, StaggerItem } from '@/components/ui/MotionPrimitives';

const TRACKS = [
    {
        id: 'startups',
        label: '01 · Early-Stage Teams',
        title: 'For Startups',
        href: '/contact?service=software-development',
        summary:
            'Launch a focused first release with clean architecture your team can extend as real users arrive.',
        points: [
            'Move from product spec to working MVP on a practical stack',
            'Prioritize core features so budget goes where it matters most',
            'Build modular APIs and schemas ready for future iterations',
        ],
    },
    {
        id: 'enterprises',
        label: '02 · Established Operations',
        title: 'For Enterprises',
        href: '/contact?service=ai-automation',
        summary:
            'Upgrade aging internal tools and connect manual workflows into dependable software your staff relies on.',
        points: [
            'Refactor legacy systems incrementally without disrupting operations',
            'Automate repetitive reporting, intake, and cross-tool syncing',
            'Apply API validation, role-based access, and full documentation',
        ],
    },
];

/**
 * Clean, grounded editorial Startups-to-Enterprises section matching Codiora Tech's
 * typography and calm card hierarchy without decorative icons.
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
                            Practical software and AI engineering shaped around your current stage, whether you are validating a first product or modernizing systems your team runs every day.
                        </p>
                    </div>
                </ScrollReveal>

                <StaggerContainer stagger={0.1} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {TRACKS.map((track) => (
                        <StaggerItem key={track.id} y={24}>
                            <div className="h-full rounded-[24px] bg-[#F9FAF8] border border-line p-7 sm:p-9 lg:p-10 flex flex-col justify-between shadow-soft transition-colors hover:border-[#C9DBC0]">
                                <div>
                                    <p className="text-xs font-medium text-sage tracking-[0.04em] mb-3">
                                        {track.label}
                                    </p>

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
                    ))}
                </StaggerContainer>
            </div>
        </section>
    );
}
