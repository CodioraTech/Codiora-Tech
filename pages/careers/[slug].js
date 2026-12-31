import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Briefcase, Check, CheckCircle2, Copy, Mail, MapPin } from 'lucide-react';
import SEO from '@/components/SEO';
import PageHeader from '@/components/ui/PageHeader';
import TechBadge from '@/components/ui/TechBadge';
import Button from '@/components/ui/Button';
import { getAllCareerSlugs, getCareerBySlug } from '@/lib/careers';
import { SITE_CONFIG } from '@/lib/siteConfig';

export async function getStaticPaths() {
    const paths = getAllCareerSlugs().map((slug) => ({
        params: { slug },
    }));
    return { paths, fallback: false };
}

export async function getStaticProps({ params }) {
    const role = getCareerBySlug(params.slug);
    if (!role) {
        return { notFound: true };
    }
    return {
        props: {
            role,
            slug: params.slug,
        },
    };
}

export default function CareerDetail({ role, slug }) {
    const [copied, setCopied] = useState(false);

    if (!role) return null;

    const isOpen = role.status === 'open';
    const mailtoHref = `mailto:${SITE_CONFIG.contact.careersEmail}?subject=${encodeURIComponent(
        `Application: ${role.title} - Codiora Tech`
    )}`;

    const handleCopy = () => {
        if (typeof navigator !== 'undefined' && navigator.clipboard) {
            navigator.clipboard.writeText(SITE_CONFIG.contact.careersEmail);
            setCopied(true);
            setTimeout(() => setCopied(false), 2500);
        }
    };

    const breadcrumbs = [
        { label: 'Careers', href: '/careers' },
        { label: role.title, href: `/careers/${role.slug}` },
    ];

    return (
        <>
            <SEO
                title={`${role.title} | Careers | Codiora Tech`}
                description={role.description}
                canonicalPath={`/careers/${role.slug}`}
                breadcrumbs={breadcrumbs}
            />

            <PageHeader
                eyebrow={role.department}
                title={role.title}
                description={role.description}
                breadcrumbs={breadcrumbs}
                meta={
                    <>
                        <TechBadge variant={isOpen ? 'lime' : 'light'}>
                            {isOpen ? 'Actively Hiring' : 'Closed'}
                        </TechBadge>
                        <TechBadge variant="white">{role.level}</TechBadge>
                        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted">
                            <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                            {role.location}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted">
                            <Briefcase className="w-3.5 h-3.5" aria-hidden="true" />
                            {role.employmentType}
                        </span>
                    </>
                }
                actions={
                    <Link
                        href="/careers"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-ink-muted hover:text-forest transition-colors"
                    >
                        <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                        <span>Back to all roles</span>
                    </Link>
                }
            />

            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-canvas">
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                    {/* Role Details */}
                    <div className="lg:col-span-8 space-y-8">
                        <div className="bg-white border border-line rounded-3xl p-7 sm:p-9 shadow-soft">
                            <h2 className="font-heading text-2xl font-bold text-forest mb-5">
                                Responsibilities
                            </h2>
                            <ul className="space-y-3.5">
                                {role.responsibilities.map((item) => (
                                    <li
                                        key={item}
                                        className="flex items-start gap-3 text-sm sm:text-base text-ink-secondary leading-relaxed"
                                    >
                                        <CheckCircle2
                                            className="w-4 h-4 text-sage shrink-0 mt-1"
                                            aria-hidden="true"
                                        />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="bg-white border border-line rounded-3xl p-7 sm:p-9 shadow-soft">
                            <h2 className="font-heading text-2xl font-bold text-forest mb-5">
                                Qualifications
                            </h2>
                            <ul className="space-y-3.5">
                                {role.requirements.map((item) => (
                                    <li
                                        key={item}
                                        className="flex items-start gap-3 text-sm sm:text-base text-ink-secondary leading-relaxed"
                                    >
                                        <span
                                            className="w-2 h-2 rounded-full bg-forest mt-2 shrink-0"
                                            aria-hidden="true"
                                        />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {role.bonusSkills && role.bonusSkills.length > 0 && (
                            <div className="bg-white border border-line rounded-3xl p-7 sm:p-9 shadow-soft">
                                <h2 className="font-heading text-xl font-bold text-forest mb-4">
                                    Helpful Bonus Experience
                                </h2>
                                <ul className="space-y-2.5">
                                    {role.bonusSkills.map((item) => (
                                        <li
                                            key={item}
                                            className="flex items-start gap-3 text-sm text-ink-muted leading-relaxed"
                                        >
                                            <span
                                                className="w-1.5 h-1.5 rounded-full bg-sage mt-2 shrink-0"
                                                aria-hidden="true"
                                            />
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </div>

                    {/* Application Card */}
                    <aside className="lg:col-span-4 lg:sticky lg:top-28 bg-white border border-line rounded-3xl p-7 shadow-card space-y-6">
                        <div>
                            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-sage">
                                How to Apply
                            </span>
                            <h2 className="font-heading text-xl font-medium text-[#0D1410] mt-1.5">
                                {isOpen ? 'Apply via Email' : 'Position Currently Closed'}
                            </h2>
                            <p className="text-sm text-ink-muted mt-2 leading-relaxed">
                                {isOpen
                                    ? 'Send your resume, GitHub or portfolio links, and a brief note explaining relevant work you have built.'
                                    : 'This position is currently closed. You may still send your resume and portfolio to stay on file for future hiring cycles.'}
                            </p>
                        </div>

                        <ol className="space-y-2.5 text-xs text-ink-secondary bg-canvas border border-line rounded-2xl p-4">
                            <li>1. Attach your CV / Resume (PDF).</li>
                            <li>2. Include live portfolio, GitHub, or case study links.</li>
                            <li>3. Add a brief paragraph on what you enjoy building.</li>
                        </ol>

                        <div className="space-y-3">
                            <Button href={mailtoHref} variant="primary" size="md" external arrow className="w-full">
                                {isOpen ? `Apply for ${role.title.split(' ')[0]} Role` : 'Send Profile for Future Openings'}
                            </Button>

                            <div className="flex items-center justify-between gap-2 p-3.5 rounded-2xl bg-canvas border border-line text-xs">
                                <span className="inline-flex items-center gap-2 font-semibold text-forest truncate">
                                    <Mail className="w-3.5 h-3.5 text-sage shrink-0" aria-hidden="true" />
                                    <span className="truncate">{SITE_CONFIG.contact.careersEmail}</span>
                                </span>
                                <button
                                    type="button"
                                    onClick={handleCopy}
                                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white border border-line hover:border-forest/30 font-semibold text-forest shrink-0"
                                >
                                    {copied ? (
                                        <>
                                            <Check className="w-3 h-3 text-sage" aria-hidden="true" />
                                            <span>Copied</span>
                                        </>
                                    ) : (
                                        <>
                                            <Copy className="w-3 h-3" aria-hidden="true" />
                                            <span>Copy</span>
                                        </>
                                    )}
                                </button>
                            </div>
                        </div>
                    </aside>
                </div>
            </section>
        </>
    );
}
