import Link from 'next/link';
import { ArrowRight, Briefcase, CheckCircle2, Mail, MapPin } from 'lucide-react';
import SEO from '@/components/SEO';
import PageHeader from '@/components/ui/PageHeader';
import SectionHeader from '@/components/ui/SectionHeader';
import TechBadge from '@/components/ui/TechBadge';
import Button from '@/components/ui/Button';
import CtaSection from '@/components/ui/CtaSection';
import { careerRoles } from '@/lib/careers';
import { SITE_CONFIG } from '@/lib/siteConfig';

const WORK_ENVIRONMENT = [
    {
        title: 'Engineering Ownership',
        desc: 'Engineers participate directly in architectural design, code reviews, and technical trade-offs—not just ticket assembly.',
    },
    {
        title: 'Clear Written Collaboration',
        desc: 'Concise specs, clean pull requests, and structured asynchronous updates protect focused deep-work blocks.',
    },
    {
        title: 'Modern Applied Tech',
        desc: 'Work across full-stack TypeScript/React/Next.js, Python/Node backends, practical AI pipelines, and cloud infrastructure.',
    },
    {
        title: 'Continuous Technical Growth',
        desc: 'Learn through real production architecture reviews, security discipline, and direct mentorship across disciplines.',
    },
];

export default function Careers() {
    const openRoles = careerRoles.filter((r) => r.status === 'open');
    const talentPoolRoles = careerRoles.filter((r) => r.status !== 'open');

    return (
        <>
            <SEO
                title="Careers | Join Our Engineering Team | Codiora Tech"
                description="Explore software engineering, AI, and product design roles at Codiora Tech in Dhaka, Bangladesh and remote."
                canonicalPath="/careers"
                breadcrumbs={[{ label: 'Careers', href: '/careers' }]}
            />

            <PageHeader
                eyebrow="Careers"
                title="Build practical software and AI systems with people who care about craft."
                description="We value thoughtful problem-solving, clean code, honest communication, and curiosity over flashy titles."
                breadcrumbs={[{ label: 'Careers', href: '/careers' }]}
                actions={
                    <Button
                        href={`mailto:${SITE_CONFIG.contact.careersEmail}?subject=General%20Application%20-%20Codiora%20Tech`}
                        variant="primary"
                        size="md"
                        external
                        arrow
                    >
                        Send General Application
                    </Button>
                }
            />

            {/* How We Work */}
            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-canvas">
                <div className="max-w-7xl mx-auto">
                    <SectionHeader
                        eyebrow="Culture"
                        title="What it's like to engineer at Codiora Tech."
                        className="mb-12"
                    />
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                        {WORK_ENVIRONMENT.map((item) => (
                            <div
                                key={item.title}
                                className="bg-white border border-line rounded-3xl p-6 shadow-soft"
                            >
                                <CheckCircle2 className="w-5 h-5 text-sage mb-4" aria-hidden="true" />
                                <h3 className="font-heading text-lg font-bold text-forest mb-2">
                                    {item.title}
                                </h3>
                                <p className="text-sm text-ink-muted leading-relaxed">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Open Positions */}
            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-white border-y border-line">
                <div className="max-w-5xl mx-auto space-y-12">
                    <div>
                        <SectionHeader
                            eyebrow="Open Roles"
                            title="Current opportunities."
                            description={`Apply by viewing any role below or emailing your resume and portfolio directly to ${SITE_CONFIG.contact.careersEmail}.`}
                            className="mb-8"
                        />

                        <div className="space-y-4">
                            {openRoles.map((role) => (
                                <Link
                                    key={role.slug}
                                    href={`/careers/${role.slug}`}
                                    className="group block bg-canvas border border-line rounded-3xl p-6 sm:p-7 hover:bg-white hover:border-forest/25 hover:shadow-card transition-all"
                                >
                                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                                        <div>
                                            <div className="flex flex-wrap items-center gap-2 mb-2">
                                                <TechBadge variant="lime">Open</TechBadge>
                                                <TechBadge variant="white">{role.department}</TechBadge>
                                            </div>
                                            <h3 className="font-heading text-xl sm:text-2xl font-bold text-forest group-hover:text-sage transition-colors">
                                                {role.title}
                                            </h3>
                                            <div className="mt-2 flex flex-wrap items-center gap-4 text-xs text-ink-muted">
                                                <span className="inline-flex items-center gap-1.5">
                                                    <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                                                    {role.location}
                                                </span>
                                                <span className="inline-flex items-center gap-1.5">
                                                    <Briefcase className="w-3.5 h-3.5" aria-hidden="true" />
                                                    {role.employmentType}
                                                </span>
                                            </div>
                                        </div>
                                        <span className="inline-flex items-center gap-2 text-sm font-semibold text-forest shrink-0">
                                            <span>View Role</span>
                                            <ArrowRight
                                                className="w-4 h-4 transition-transform group-hover:translate-x-1"
                                                aria-hidden="true"
                                            />
                                        </span>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Talent Pool Roles */}
                    {talentPoolRoles.length > 0 && (
                        <div>
                            <h2 className="font-heading text-xl font-bold text-forest mb-2">
                                Future Roles &amp; Talent Pool
                            </h2>
                            <p className="text-sm text-ink-muted mb-6">
                                Not actively filling right now, but we welcome strong engineering and strategy profiles for upcoming openings.
                            </p>
                            <div className="space-y-3">
                                {talentPoolRoles.map((role) => (
                                    <Link
                                        key={role.slug}
                                        href={`/careers/${role.slug}`}
                                        className="group flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 bg-canvas border border-line rounded-2xl p-5 hover:bg-white hover:border-forest/20 transition-all"
                                    >
                                        <div>
                                            <h3 className="font-heading text-base font-bold text-forest group-hover:text-sage transition-colors">
                                                {role.title}
                                            </h3>
                                            <p className="text-xs text-ink-muted mt-0.5">
                                                {role.department} · {role.location}
                                            </p>
                                        </div>
                                        <TechBadge variant="light">Talent Pool</TechBadge>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Direct Email Box */}
                    <div className="bg-sage-subtle border border-sage-light rounded-3xl p-7 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
                        <div className="flex items-start gap-3.5">
                            <div className="w-11 h-11 rounded-2xl bg-white border border-line text-forest flex items-center justify-center shrink-0">
                                <Mail className="w-5 h-5" aria-hidden="true" />
                            </div>
                            <div>
                                <h3 className="font-heading text-lg font-bold text-forest">
                                    Direct Recruiting Email
                                </h3>
                                <p className="text-sm text-ink-muted mt-0.5">
                                    Send your resume, GitHub/portfolio links, and a short note to{' '}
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
                        <Button href="/internship" variant="secondary" size="sm" arrow>
                            Internship Tracks
                        </Button>
                    </div>
                </div>
            </section>

            <CtaSection
                eyebrow="Work With Us"
                title="Looking to hire Codiora Tech for a project instead?"
                description="Tell us about your software or AI product goals and we will follow up directly."
                primaryLabel="Start a Project"
                primaryHref="/contact"
                secondaryLabel="Explore Services"
                secondaryHref="/services"
            />
        </>
    );
}
