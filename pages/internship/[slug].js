import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Calendar, Check, CheckCircle2, Copy, Mail } from 'lucide-react';
import SEO from '@/components/SEO';
import PageHeader from '@/components/ui/PageHeader';
import TechBadge from '@/components/ui/TechBadge';
import Button from '@/components/ui/Button';
import { COHORT_INTAKES, INTERNSHIP_TRACKS } from '../internship';
import { SITE_CONFIG } from '@/lib/siteConfig';

export async function getStaticPaths() {
    const paths = INTERNSHIP_TRACKS.map((track) => ({
        params: { slug: track.slug },
    }));
    return { paths, fallback: false };
}

export async function getStaticProps({ params }) {
    const track = INTERNSHIP_TRACKS.find((t) => t.slug === params.slug) || null;
    if (!track) {
        return { notFound: true };
    }
    return {
        props: {
            track,
            slug: params.slug,
        },
    };
}

export default function InternshipDetail({ track, slug }) {
    const [copied, setCopied] = useState(false);

    if (!track) return null;

    const breadcrumbs = [
        { label: 'Internship', href: '/internship' },
        { label: track.title, href: `/internship/${slug}` },
    ];

    const mailtoHref = `mailto:${SITE_CONFIG.contact.careersEmail}?subject=${encodeURIComponent(
        `Internship Application: ${track.title} - Codiora Tech`
    )}`;

    const handleCopy = () => {
        if (typeof navigator !== 'undefined' && navigator.clipboard) {
            navigator.clipboard.writeText(SITE_CONFIG.contact.careersEmail);
            setCopied(true);
            setTimeout(() => setCopied(false), 2500);
        }
    };

    return (
        <>
            <SEO
                title={`${track.title} Internship | Codiora Tech`}
                description={track.summary}
                canonicalPath={`/internship/${slug}`}
                breadcrumbs={breadcrumbs}
            />

            <PageHeader
                eyebrow="Engineering Incubator Track"
                title={track.title}
                description={track.summary}
                breadcrumbs={breadcrumbs}
                meta={
                    <>
                        <TechBadge variant="lime">{track.duration} · Paid Stipend</TechBadge>
                        <TechBadge variant="white">{track.location}</TechBadge>
                        <TechBadge variant="white">3 Annual Intakes</TechBadge>
                    </>
                }
                actions={
                    <Link
                        href="/internship"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-ink-muted hover:text-forest transition-colors"
                    >
                        <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                        <span>All Internship Tracks</span>
                    </Link>
                }
            />

            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-[#FAFBF8]">
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                    <div className="lg:col-span-8 space-y-7">
                        {track.skills && track.skills.length > 0 && (
                            <div className="bg-white border border-line rounded-[24px] p-7 sm:p-9 shadow-soft">
                                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-sage">
                                    Core Stack
                                </span>
                                <h2 className="font-heading text-xl sm:text-2xl font-medium text-[#0D1410] mt-1.5 mb-5">
                                    Technologies you will build with
                                </h2>
                                <div className="flex flex-wrap gap-2">
                                    {track.skills.map((skill) => (
                                        <TechBadge key={skill} variant="light">
                                            {skill}
                                        </TechBadge>
                                    ))}
                                </div>
                            </div>
                        )}

                        <div className="bg-white border border-line rounded-[24px] p-7 sm:p-9 shadow-soft">
                            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-sage">
                                Curriculum &amp; Practice
                            </span>
                            <h2 className="font-heading text-xl sm:text-2xl font-medium text-[#0D1410] mt-1.5 mb-5">
                                What you will work on
                            </h2>
                            <ul className="space-y-3.5">
                                {track.learnings.map((item) => (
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

                        <div className="bg-white border border-line rounded-[24px] p-7 sm:p-9 shadow-soft">
                            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-sage">
                                Prerequisites
                            </span>
                            <h2 className="font-heading text-xl sm:text-2xl font-medium text-[#0D1410] mt-1.5 mb-5">
                                What we look for
                            </h2>
                            <ul className="space-y-3.5">
                                {track.requirements.map((item) => (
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
                    </div>

                    <aside className="lg:col-span-4 lg:sticky lg:top-28 bg-white border border-line rounded-[24px] p-7 shadow-card space-y-5">
                        <div>
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E3EEDB] text-forest text-[11px] font-semibold uppercase tracking-wider mb-3">
                                <span className="w-1.5 h-1.5 rounded-full bg-forest" aria-hidden="true" />
                                Always Open
                            </span>
                            <h2 className="font-heading text-xl font-medium text-[#0D1410]">
                                Apply for {track.title}
                            </h2>
                            <p className="text-sm text-ink-muted leading-relaxed mt-2">
                                Send your resume, GitHub or project links, and a brief note on what you want to build to{' '}
                                <span className="font-semibold text-forest">
                                    {SITE_CONFIG.contact.careersEmail}
                                </span>
                                .
                            </p>
                        </div>

                        <div className="space-y-2 pt-3 border-t border-line">
                            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-sage">
                                Annual Cohorts
                            </p>
                            {COHORT_INTAKES.map((intake) => (
                                <div
                                    key={intake.id}
                                    className="flex items-center justify-between text-xs px-3.5 py-2 rounded-xl bg-[#F9FAF8] border border-line/80"
                                >
                                    <span className="inline-flex items-center gap-1.5 text-ink-secondary">
                                        <Calendar className="w-3.5 h-3.5 text-sage" aria-hidden="true" />
                                        {intake.cohort}
                                    </span>
                                    <span className="font-semibold text-forest">{intake.month}</span>
                                </div>
                            ))}
                        </div>

                        <div className="space-y-3 pt-2">
                            <Button href={mailtoHref} variant="primary" size="md" external arrow className="w-full">
                                <span className="inline-flex items-center gap-2">
                                    <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                                    <span>Apply via Email</span>
                                </span>
                            </Button>
                            <button
                                type="button"
                                onClick={handleCopy}
                                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-[#F9FAF8] border border-line hover:border-forest/30 text-xs font-semibold text-forest transition-colors"
                            >
                                {copied ? (
                                    <Check className="w-3.5 h-3.5 text-sage" aria-hidden="true" />
                                ) : (
                                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                                )}
                                <span>
                                    {copied ? 'Email Copied' : `Copy ${SITE_CONFIG.contact.careersEmail}`}
                                </span>
                            </button>
                        </div>
                    </aside>
                </div>
            </section>
        </>
    );
}
