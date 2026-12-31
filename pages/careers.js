import Link from 'next/link';
import { ArrowRight, Briefcase, CheckCircle2, Clock, Lock, Mail, MapPin } from 'lucide-react';
import SEO from '@/components/SEO';
import PageHeader from '@/components/ui/PageHeader';
import SectionHeader from '@/components/ui/SectionHeader';
import TechBadge from '@/components/ui/TechBadge';
import Button from '@/components/ui/Button';
import CtaSection from '@/components/ui/CtaSection';
import { StaggerContainer, StaggerItem } from '@/components/ui/MotionPrimitives';
import { careerRoles } from '@/lib/careers';
import { SITE_CONFIG } from '@/lib/siteConfig';

const WORK_ENVIRONMENT = [
    {
        title: 'Engineering Ownership',
        desc: 'Engineers participate directly in architectural design, code reviews, and technical trade-offs rather than ticket assembly.',
    },
    {
        title: 'Clear Written Collaboration',
        desc: 'Concise specs, clean pull requests, and structured asynchronous updates protect focused deep-work blocks.',
    },
    {
        title: 'Modern Applied Tech',
        desc: 'Work across full-stack TypeScript, React, Next.js, Python and Node backends, practical AI pipelines, and cloud infrastructure.',
    },
    {
        title: 'Continuous Technical Growth',
        desc: 'Learn through real production architecture reviews, security discipline, and direct mentorship across disciplines.',
    },
];

export default function Careers() {
    const openRoles = careerRoles.filter((r) => r.status === 'open');
    const closedRoles = careerRoles.filter((r) => r.status !== 'open');
    const hasOpenRoles = openRoles.length > 0;

    return (
        <>
            <SEO
                title="Careers | Join Our Engineering Team | Codiora Tech"
                description="Explore software engineering, AI, and product design career opportunities at Codiora Tech in Dhaka, Bangladesh."
                canonicalPath="/careers"
                breadcrumbs={[{ label: 'Careers', href: '/careers' }]}
            />

            <PageHeader
                eyebrow="Careers"
                title="Build practical software and AI systems with people who care about craft."
                description="We value thoughtful problem-solving, clean code, honest communication, and curiosity over flashy titles."
                breadcrumbs={[{ label: 'Careers', href: '/careers' }]}
                actions={
                    <>
                        <Button href="/internship" variant="primary" size="md" arrow>
                            Explore Internship Program
                        </Button>
                        {hasOpenRoles ? (
                            <Button
                                href={`mailto:${SITE_CONFIG.contact.careersEmail}?subject=Career%20Application%20-%20Codiora%20Tech`}
                                variant="secondary"
                                size="md"
                                external
                            >
                                Apply via Email
                            </Button>
                        ) : (
                            <Button href="/codecamp" variant="secondary" size="md">
                                Explore CodeCamp
                            </Button>
                        )}
                    </>
                }
            />

            {/* How We Work */}
            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-white">
                <div className="max-w-7xl mx-auto">
                    <SectionHeader
                        eyebrow="Culture"
                        title="What it's like to engineer at Codiora Tech."
                        description="High-trust collaboration, clear architectural standards, and focused engineering time built for people who love shipping clean work."
                        className="mb-12 sm:mb-14"
                    />
                    <StaggerContainer stagger={0.08} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                        {WORK_ENVIRONMENT.map((item) => (
                            <StaggerItem key={item.title} y={20}>
                                <div className="bg-[#F9FAF8] border border-line rounded-[24px] p-6 sm:p-7 h-full">
                                    <CheckCircle2 className="w-5 h-5 text-sage mb-4" aria-hidden="true" />
                                    <h3 className="font-heading text-lg font-medium tracking-[-0.015em] text-[#0D1410] mb-2">
                                        {item.title}
                                    </h3>
                                    <p className="text-sm text-ink-muted leading-relaxed">{item.desc}</p>
                                </div>
                            </StaggerItem>
                        ))}
                    </StaggerContainer>
                </div>
            </section>

            {/* Current Opportunities */}
            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-[#FAFBF8] border-y border-line">
                <div className="max-w-7xl mx-auto space-y-12">
                    <div>
                        <SectionHeader
                            eyebrow="Open Roles"
                            title="Current opportunities."
                            description={
                                hasOpenRoles
                                    ? 'Review our active engineering and design openings below and apply directly to join our delivery team.'
                                    : 'Full-time hiring is currently closed across all departments. Check back during upcoming hiring cycles or view our structured Internship Program schedule.'
                            }
                            className="mb-10 sm:mb-12"
                        />

                        {hasOpenRoles ? (
                            <div className="space-y-4">
                                {openRoles.map((role) => (
                                    <Link
                                        key={role.slug}
                                        href={`/careers/${role.slug}`}
                                        className="group block bg-white border border-line rounded-[24px] p-6 sm:p-7 hover:border-forest/25 hover:shadow-card transition-all"
                                    >
                                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                                            <div>
                                                <div className="flex flex-wrap items-center gap-2 mb-2.5">
                                                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E3EEDB] text-forest text-[11px] font-semibold uppercase tracking-wider">
                                                        <span className="w-1.5 h-1.5 rounded-full bg-forest" aria-hidden="true" />
                                                        Open
                                                    </span>
                                                    <TechBadge variant="light">{role.department}</TechBadge>
                                                </div>
                                                <h3 className="font-heading text-lg sm:text-xl font-medium tracking-[-0.02em] text-[#0D1410] group-hover:text-sage transition-colors">
                                                    {role.title}
                                                </h3>
                                                <div className="mt-2 flex flex-wrap items-center gap-4 text-xs text-ink-muted">
                                                    <span className="inline-flex items-center gap-1.5">
                                                        <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                                                        {role.location}
                                                    </span>
                                                    <span className="inline-flex items-center gap-1.5">
                                                        <Briefcase className="w-3.5 h-3.5" aria-hidden="true" />
                                                        {role.level}
                                                    </span>
                                                </div>
                                            </div>
                                            <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-forest group-hover:text-sage transition-colors shrink-0">
                                                <span>View Details &amp; Apply</span>
                                                <ArrowRight
                                                    className="w-4 h-4 transition-transform group-hover:translate-x-1"
                                                    aria-hidden="true"
                                                />
                                            </span>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        ) : (
                            <div className="bg-white border border-line rounded-[26px] p-7 sm:p-10 shadow-soft flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                                <div className="flex items-start gap-4 max-w-2xl">
                                    <span className="w-12 h-12 rounded-2xl bg-[#F4F6F3] border border-line text-ink-muted flex items-center justify-center shrink-0">
                                        <Clock className="w-5 h-5" aria-hidden="true" />
                                    </span>
                                    <div>
                                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F4F6F3] border border-line text-[11px] font-semibold uppercase tracking-wider text-ink-muted mb-2.5">
                                            <span className="w-1.5 h-1.5 rounded-full bg-ink-muted" aria-hidden="true" />
                                            All Full-Time Roles Currently Closed
                                        </span>
                                        <h3 className="font-heading text-xl sm:text-2xl font-medium tracking-[-0.02em] text-[#0D1410]">
                                            No open full-time positions at this time.
                                        </h3>
                                        <p className="text-sm text-ink-muted leading-relaxed mt-2">
                                            We are not accepting full-time job applications right now while our engineering squads focus on active client deliveries. When new roles open, full position details and direct application links will appear on this page.
                                        </p>
                                    </div>
                                </div>
                                <div className="flex flex-wrap items-center gap-3 shrink-0">
                                    <Button href="/internship" variant="primary" size="sm" arrow>
                                        Internship Schedule
                                    </Button>
                                    <Button href="/culture" variant="secondary" size="sm">
                                        Engineering Culture
                                    </Button>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Closed Role Archive (Non-Clickable — Details Locked) */}
                    {closedRoles.length > 0 && (
                        <div>
                            <SectionHeader
                                eyebrow="Role Archive"
                                title="Closed positions."
                                description="The positions below are currently closed and not accepting applications. Details and application pages reopen automatically when hiring resumes."
                                className="mb-8 sm:mb-10"
                            />
                            <div className="space-y-4">
                                {closedRoles.map((role) => (
                                    <div
                                        key={role.slug}
                                        className="bg-white/80 border border-line rounded-[24px] p-6 sm:p-7 select-none"
                                    >
                                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                                            <div>
                                                <div className="flex flex-wrap items-center gap-2 mb-2.5">
                                                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F4F6F3] border border-line text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                                                        Closed
                                                    </span>
                                                    <TechBadge variant="light">{role.department}</TechBadge>
                                                </div>
                                                <h3 className="font-heading text-lg sm:text-xl font-medium tracking-[-0.02em] text-[#4A554E]">
                                                    {role.title}
                                                </h3>
                                                <div className="mt-2 flex flex-wrap items-center gap-4 text-xs text-ink-muted">
                                                    <span className="inline-flex items-center gap-1.5">
                                                        <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                                                        {role.location}
                                                    </span>
                                                    <span className="inline-flex items-center gap-1.5">
                                                        <Briefcase className="w-3.5 h-3.5" aria-hidden="true" />
                                                        {role.level}
                                                    </span>
                                                </div>
                                            </div>
                                            <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#F4F6F3] border border-line text-xs font-semibold text-ink-muted shrink-0">
                                                <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                                                <span>Applications Closed</span>
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Direct Recruiting Email Box — ONLY shown when at least one role is open */}
                    {hasOpenRoles && (
                        <div className="bg-white border border-line rounded-[24px] p-7 sm:p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 shadow-soft">
                            <div className="flex items-start gap-3.5">
                                <div className="w-11 h-11 rounded-full bg-[#E5EFE0] text-forest flex items-center justify-center shrink-0">
                                    <Mail className="w-5 h-5" aria-hidden="true" />
                                </div>
                                <div>
                                    <h3 className="font-heading text-lg font-medium text-[#0D1410]">
                                        Direct Recruiting Email
                                    </h3>
                                    <p className="text-sm text-ink-muted mt-0.5">
                                        Send your resume, GitHub or portfolio links, and a short note to{' '}
                                        <a
                                            href={`mailto:${SITE_CONFIG.contact.careersEmail}`}
                                            className="font-semibold text-forest underline decoration-lime-brand decoration-2 underline-offset-2"
                                        >
                                            {SITE_CONFIG.contact.careersEmail}
                                        </a>
                                        .
                                    </p>
                                </div>
                            </div>
                            <Button href="/internship" variant="lime" size="sm" arrow>
                                Internship Tracks
                            </Button>
                        </div>
                    )}
                </div>
            </section>

            <CtaSection
                eyebrow="Work With Us"
                title="Looking to Hire Codiora Tech for Your Next Project?"
                description="Tell us about your software, AI, or cloud goals and our engineers will follow up directly."
                primaryLabel="Get a Free Consultation"
                primaryHref="/contact"
            />
        </>
    );
}
