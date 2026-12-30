import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Check, CheckCircle2, Copy, Mail } from 'lucide-react';
import SEO from '@/components/SEO';
import PageHeader from '@/components/ui/PageHeader';
import TechBadge from '@/components/ui/TechBadge';
import Button from '@/components/ui/Button';
import { INTERNSHIP_TRACKS } from '../internship';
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
                eyebrow="Internship Track"
                title={track.title}
                description={track.summary}
                breadcrumbs={breadcrumbs}
                meta={
                    <>
                        <TechBadge variant="lime">{track.duration}</TechBadge>
                        <TechBadge variant="white">{track.location}</TechBadge>
                    </>
                }
                actions={
                    <Link
                        href="/internship"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-ink-muted hover:text-forest"
                    >
                        <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                        <span>All Internship Tracks</span>
                    </Link>
                }
            />

            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-canvas">
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                    <div className="lg:col-span-8 space-y-8">
                        <div className="bg-white border border-line rounded-3xl p-7 sm:p-9 shadow-soft">
                            <h2 className="font-heading text-2xl font-bold text-forest mb-5">
                                What you will practice
                            </h2>
                            <ul className="space-y-3.5">
                                {track.learnings.map((item) => (
                                    <li
                                        key={item}
                                        className="flex items-start gap-3 text-sm sm:text-base text-ink-secondary"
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
                                What we look for
                            </h2>
                            <ul className="space-y-3.5">
                                {track.requirements.map((item) => (
                                    <li
                                        key={item}
                                        className="flex items-start gap-3 text-sm sm:text-base text-ink-secondary"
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

                    <aside className="lg:col-span-4 bg-white border border-line rounded-3xl p-7 shadow-card space-y-5">
                        <h2 className="font-heading text-xl font-bold text-forest">
                            Apply for this track
                        </h2>
                        <p className="text-sm text-ink-muted leading-relaxed">
                            Send your resume, GitHub or project links, and a short note about what you want to learn to{' '}
                            <span className="font-semibold text-forest">
                                {SITE_CONFIG.contact.careersEmail}
                            </span>
                            .
                        </p>
                        <Button href={mailtoHref} variant="primary" size="md" external arrow className="w-full">
                            Apply via Email
                        </Button>
                        <button
                            type="button"
                            onClick={handleCopy}
                            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-canvas border border-line hover:border-forest/30 text-xs font-semibold text-forest"
                        >
                            {copied ? <Check className="w-3.5 h-3.5 text-sage" /> : <Copy className="w-3.5 h-3.5" />}
                            <span>{copied ? 'Email Copied' : `Copy ${SITE_CONFIG.contact.careersEmail}`}</span>
                        </button>
                    </aside>
                </div>
            </section>
        </>
    );
}
