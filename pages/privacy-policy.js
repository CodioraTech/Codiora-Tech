import { useState } from 'react';
import SEO from '@/components/SEO';
import PageHeader from '@/components/ui/PageHeader';
import { SITE_CONFIG } from '@/lib/siteConfig';

export default function PrivacyPolicy() {
    const [resetConfirmed, setResetConfirmed] = useState(false);

    const handleResetCookies = () => {
        if (typeof window !== 'undefined') {
            localStorage.removeItem('codiora_cookie_consent');
            window.dispatchEvent(new Event('cookie_consent_updated'));
            setResetConfirmed(true);
            setTimeout(() => window.location.reload(), 500);
        }
    };

    return (
        <>
            <SEO
                title="Privacy Policy | Codiora Tech"
                description="Read how Codiora Tech collects, uses, and protects personal data, inquiry submissions, and cookie preferences."
                canonicalPath="/privacy-policy"
                breadcrumbs={[{ label: 'Privacy Policy', href: '/privacy-policy' }]}
            />

            <PageHeader
                eyebrow="Legal"
                title="Privacy Policy"
                description="How Codiora Tech handles information submitted through our website, AI assistant, and project inquiries."
                breadcrumbs={[{ label: 'Privacy Policy', href: '/privacy-policy' }]}
                compact
            />

            <section className="py-14 sm:py-20 px-5 sm:px-6 lg:px-8 bg-canvas">
                <div className="max-w-4xl mx-auto space-y-8">
                    <div className="bg-white border border-line rounded-3xl p-7 sm:p-10 shadow-soft space-y-8 text-sm sm:text-base text-ink-secondary leading-relaxed">
                        <div>
                            <h2 className="font-heading text-xl font-bold text-forest mb-3">
                                1. Overview
                            </h2>
                            <p>
                                {SITE_CONFIG.name} (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;) respects your privacy and is committed to protecting personal information shared with us through{' '}
                                <span className="font-medium text-forest">{SITE_CONFIG.domain}</span>. This policy explains what information we collect, how it is used, and the choices available to you.
                            </p>
                        </div>

                        <div>
                            <h2 className="font-heading text-xl font-bold text-forest mb-3">
                                2. Information We Collect
                            </h2>
                            <ul className="list-disc pl-5 space-y-2 text-ink-muted">
                                <li>
                                    <strong className="text-forest">Inquiry Information:</strong> Name, work email, optional company name, optional phone number, project type, estimated budget, and project details you voluntarily submit via our contact or application forms.
                                </li>
                                <li>
                                    <strong className="text-forest">AI Assistant Messages:</strong> Messages you send to our website assistant to receive information about Codiora Tech services. Do not share sensitive passwords, financial credentials, or confidential data in the public chat widget.
                                </li>
                                <li>
                                    <strong className="text-forest">Technical &amp; Analytics Data:</strong> Essential server logs (such as IP-based rate-limiting metadata for abuse prevention) and, only if you explicitly grant consent, website analytics via Google Tag Manager.
                                </li>
                            </ul>
                        </div>

                        <div>
                            <h2 className="font-heading text-xl font-bold text-forest mb-3">
                                3. How We Use Information
                            </h2>
                            <ul className="list-disc pl-5 space-y-2 text-ink-muted">
                                <li>Respond to project inquiries, technical questions, and career or partnership applications.</li>
                                <li>Protect our API endpoints against automated abuse and spam through rate limiting and validation.</li>
                                <li>Improve site performance, usability, and reliability.</li>
                            </ul>
                        </div>

                        <div>
                            <h2 className="font-heading text-xl font-bold text-forest mb-3">
                                4. Cookies &amp; Analytics Consent
                            </h2>
                            <p className="mb-4">
                                Optional analytics scripts remain disabled until you explicitly choose &ldquo;Accept All&rdquo; in our cookie consent banner. You can reset your cookie preference at any time:
                            </p>
                            <button
                                type="button"
                                onClick={handleResetCookies}
                                className="px-5 py-2.5 rounded-full bg-surface-muted hover:bg-lime-soft border border-line text-forest font-semibold text-xs transition-colors"
                            >
                                {resetConfirmed ? 'Preferences Resetting...' : 'Reset Cookie Preferences'}
                            </button>
                        </div>

                        <div>
                            <h2 className="font-heading text-xl font-bold text-forest mb-3">
                                5. Data Security &amp; Third-Party Services
                            </h2>
                            <p>
                                We apply reasonable technical safeguards including HTTPS encryption, HTTP security headers, input validation, and rate limiting. Contact form submissions may be transmitted through EmailJS, and AI assistant responses are processed via Google Gemini API and Upstash Redis rate limiting. We do not sell personal information to third parties.
                            </p>
                        </div>

                        <div>
                            <h2 className="font-heading text-xl font-bold text-forest mb-3">
                                6. Your Rights &amp; Contact
                            </h2>
                            <p>
                                You may request access to, correction of, or deletion of personal contact details you have shared with us by writing to{' '}
                                <a
                                    href={`mailto:${SITE_CONFIG.contact.email}`}
                                    className="font-semibold text-forest underline decoration-lime-brand decoration-2 underline-offset-2"
                                >
                                    {SITE_CONFIG.contact.email}
                                </a>
                                .
                            </p>
                        </div>
                    </div>

                    {/* High-contrast dark contact box */}
                    <div className="bg-forest text-white rounded-3xl p-7 sm:p-9 border border-forest-soft">
                        <h2 className="font-heading text-lg font-bold text-white mb-2">
                            Privacy Questions
                        </h2>
                        <p className="text-sm text-white/75 mb-4">
                            For privacy requests or data protection questions, contact our team directly:
                        </p>
                        <div className="text-sm text-white/90 space-y-1">
                            <p>
                                Email:{' '}
                                <a
                                    href={`mailto:${SITE_CONFIG.contact.email}`}
                                    className="text-lime-brand font-semibold hover:underline"
                                >
                                    {SITE_CONFIG.contact.email}
                                </a>
                            </p>
                            <p>Address: {SITE_CONFIG.location.fullAddress}</p>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
