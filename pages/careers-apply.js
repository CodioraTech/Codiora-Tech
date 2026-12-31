import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';
import { ArrowLeft, Check, Copy, Mail } from 'lucide-react';
import SEO from '@/components/SEO';
import PageHeader from '@/components/ui/PageHeader';
import Button from '@/components/ui/Button';
import { careerRoles } from '@/lib/careers';
import { SITE_CONFIG } from '@/lib/siteConfig';

export default function CareersApply() {
    const router = useRouter();
    const openRoles = careerRoles.filter((r) => r.status === 'open');
    const [selectedSlug, setSelectedSlug] = useState(openRoles[0]?.slug || '');
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        if (router.isReady && router.query.role && openRoles.length > 0) {
            const decoded = decodeURIComponent(String(router.query.role)).toLowerCase();
            const match = openRoles.find(
                (r) => r.title.toLowerCase() === decoded || r.slug === decoded
            );
            if (match) {
                router.replace(`/careers/${match.slug}`);
            }
        }
    }, [router, router.isReady, router.query.role, openRoles]);

    if (openRoles.length === 0) {
        return (
            <>
                <SEO
                    title="Applications Closed | Codiora Tech"
                    description="All engineering and design positions at Codiora Tech are currently closed."
                    canonicalPath="/careers-apply"
                    noindex={true}
                />
                <PageHeader
                    eyebrow="Careers"
                    title="Applications are currently closed."
                    description="We do not have open positions accepting applications right now. Please check back later or explore our engineering internship windows."
                    breadcrumbs={[
                        { label: 'Careers', href: '/careers' },
                        { label: 'Apply', href: '/careers-apply' },
                    ]}
                    compact
                />
                <section className="py-16 px-5 sm:px-6 lg:px-8 bg-canvas">
                    <div className="max-w-2xl mx-auto bg-white border border-line rounded-3xl p-8 sm:p-10 shadow-card text-center space-y-5">
                        <h2 className="font-heading text-2xl font-medium tracking-[-0.02em] text-forest">
                            No open roles at this time
                        </h2>
                        <p className="text-sm text-ink-muted leading-relaxed">
                            Our hiring inbox is closed while all positions are filled. Visit the Careers page for updates or review our scheduled annual internship cohorts.
                        </p>
                        <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                            <Button href="/careers" variant="primary" size="md">
                                Back to Careers
                            </Button>
                            <Button href="/internship" variant="secondary" size="md">
                                View Internship Windows
                            </Button>
                        </div>
                    </div>
                </section>
            </>
        );
    }

    const selectedRole = openRoles.find((r) => r.slug === selectedSlug) || openRoles[0];
    const mailtoHref = `mailto:${SITE_CONFIG.contact.careersEmail}?subject=${encodeURIComponent(
        `Application: ${selectedRole?.title || 'General Role'} - Codiora Tech`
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
                title="Apply for Careers | Codiora Tech"
                description="Apply for open software engineering, AI, and design positions at Codiora Tech."
                canonicalPath="/careers-apply"
                noindex={true}
            />

            <PageHeader
                eyebrow="Careers Application"
                title="Apply to Codiora Tech"
                description="Select a role below to review its scope and send your application directly to our recruiting inbox."
                breadcrumbs={[
                    { label: 'Careers', href: '/careers' },
                    { label: 'Apply', href: '/careers-apply' },
                ]}
                compact
            />

            <section className="py-16 px-5 sm:px-6 lg:px-8 bg-canvas">
                <div className="max-w-3xl mx-auto bg-white border border-line rounded-3xl p-7 sm:p-10 shadow-card space-y-6">
                    <div>
                        <label
                            htmlFor="career_role_select"
                            className="block text-xs font-semibold uppercase tracking-[0.12em] text-forest mb-2"
                        >
                            Select Role
                        </label>
                        <select
                            id="career_role_select"
                            value={selectedSlug}
                            onChange={(e) => setSelectedSlug(e.target.value)}
                            className="w-full bg-canvas border border-line rounded-2xl px-4 py-3.5 text-sm font-medium text-forest focus:bg-white focus:border-forest outline-none"
                        >
                            {openRoles.map((r) => (
                                <option key={r.slug} value={r.slug}>
                                    {r.title} (Open)
                                </option>
                            ))}
                        </select>
                    </div>

                    {selectedRole && (
                        <div className="p-5 rounded-2xl bg-canvas border border-line space-y-2">
                            <p className="text-xs font-semibold uppercase tracking-wider text-sage">
                                {selectedRole.department} · {selectedRole.location}
                            </p>
                            <p className="text-sm text-ink-secondary leading-relaxed">
                                {selectedRole.description}
                            </p>
                            <Link
                                href={`/careers/${selectedRole.slug}`}
                                className="inline-block text-xs font-semibold text-forest underline decoration-lime-brand decoration-2 underline-offset-2 pt-1"
                            >
                                View full role details →
                            </Link>
                        </div>
                    )}

                    <div className="space-y-2 text-sm text-ink-secondary">
                        <p className="font-semibold text-forest">Include in your email:</p>
                        <ul className="list-disc pl-5 space-y-1 text-ink-muted">
                            <li>Resume / CV (PDF or link)</li>
                            <li>GitHub profile, portfolio, or live work links</li>
                            <li>A short note about projects you have enjoyed building</li>
                        </ul>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-2">
                        <Button href={mailtoHref} variant="primary" size="md" external arrow>
                            Open Email Application
                        </Button>
                        <button
                            type="button"
                            onClick={handleCopy}
                            className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-canvas border border-line hover:border-forest/30 text-xs font-semibold text-forest"
                        >
                            {copied ? <Check className="w-4 h-4 text-sage" /> : <Copy className="w-4 h-4" />}
                            <span>{copied ? 'Copied!' : SITE_CONFIG.contact.careersEmail}</span>
                        </button>
                    </div>

                    <div className="pt-4 border-t border-line">
                        <Link
                            href="/careers"
                            className="inline-flex items-center gap-2 text-xs font-semibold text-ink-muted hover:text-forest"
                        >
                            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Back to Careers</span>
                        </Link>
                    </div>
                </div>
            </section>
        </>
    );
}
