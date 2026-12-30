import SEO from '@/components/SEO';
import PageHeader from '@/components/ui/PageHeader';
import { SITE_CONFIG } from '@/lib/siteConfig';

export default function TermsConditions() {
    return (
        <>
            <SEO
                title="Terms of Service | Codiora Tech"
                description="Terms governing the use of the Codiora Tech website and general software engineering engagement expectations."
                canonicalPath="/terms-conditions"
                breadcrumbs={[{ label: 'Terms of Service', href: '/terms-conditions' }]}
            />

            <PageHeader
                eyebrow="Legal"
                title="Terms of Service"
                description="General terms governing your access to the Codiora Tech website and inquiries submitted through our online channels."
                breadcrumbs={[{ label: 'Terms of Service', href: '/terms-conditions' }]}
                compact
            />

            <section className="py-14 sm:py-20 px-5 sm:px-6 lg:px-8 bg-canvas">
                <div className="max-w-4xl mx-auto space-y-8">
                    <div className="bg-white border border-line rounded-3xl p-7 sm:p-10 shadow-soft space-y-8 text-sm sm:text-base text-ink-secondary leading-relaxed">
                        <div>
                            <h2 className="font-heading text-xl font-bold text-forest mb-3">
                                1. Acceptance of Terms
                            </h2>
                            <p>
                                By accessing or using{' '}
                                <span className="font-medium text-forest">{SITE_CONFIG.domain}</span>, you agree to comply with these Terms of Service and applicable laws. Client project engagements are separately governed by a signed Master Services Agreement (MSA) or Statement of Work (SOW).
                            </p>
                        </div>

                        <div>
                            <h2 className="font-heading text-xl font-bold text-forest mb-3">
                                2. Intellectual Property
                            </h2>
                            <p>
                                Website branding, original copy, code, and visuals published on this site belong to {SITE_CONFIG.name} unless otherwise credited. For client software engagements, intellectual property ownership and licensing terms are defined explicitly in the applicable project contract.
                            </p>
                        </div>

                        <div>
                            <h2 className="font-heading text-xl font-bold text-forest mb-3">
                                3. Acceptable Website Use
                            </h2>
                            <p>
                                You agree not to misuse our site, attempt unauthorized access to backend APIs, circumvent rate limits, submit automated spam through inquiry forms, or interfere with normal service availability.
                            </p>
                        </div>

                        <div>
                            <h2 className="font-heading text-xl font-bold text-forest mb-3">
                                4. Project Proposals &amp; Payment Terms
                            </h2>
                            <p>
                                Information on this website is provided for general informational purposes and does not constitute a binding offer. Scope, milestones, deliverables, and payment schedules are confirmed in writing prior to project kickoff.
                            </p>
                        </div>

                        <div>
                            <h2 className="font-heading text-xl font-bold text-forest mb-3">
                                5. Limitation of Liability
                            </h2>
                            <p>
                                This website and its informational content (including responses from our AI assistant) are provided on an &ldquo;as is&rdquo; basis without warranties of any kind. To the maximum extent permitted by law, {SITE_CONFIG.name} is not liable for indirect or consequential damages arising from use of this website.
                            </p>
                        </div>

                        <div>
                            <h2 className="font-heading text-xl font-bold text-forest mb-3">
                                6. Governing Law
                            </h2>
                            <p>
                                These Terms are governed by and construed in accordance with the laws of Bangladesh, without regard to conflict-of-law principles, unless another jurisdiction is mutually agreed upon in a written client contract.
                            </p>
                        </div>

                        <div>
                            <h2 className="font-heading text-xl font-bold text-forest mb-3">
                                7. Updates to These Terms
                            </h2>
                            <p>
                                We may revise these Terms periodically as our services evolve. Continued use of the site following updates indicates acceptance of the revised Terms.
                            </p>
                        </div>
                    </div>

                    <div className="bg-forest text-white rounded-3xl p-7 sm:p-9 border border-forest-soft">
                        <h2 className="font-heading text-lg font-bold text-white mb-2">
                            Questions About These Terms
                        </h2>
                        <p className="text-sm text-white/75">
                            Contact us at{' '}
                            <a
                                href={`mailto:${SITE_CONFIG.contact.email}`}
                                className="text-lime-brand font-semibold hover:underline"
                            >
                                {SITE_CONFIG.contact.email}
                            </a>{' '}
                            or write to {SITE_CONFIG.location.fullAddress}.
                        </p>
                    </div>
                </div>
            </section>
        </>
    );
}
