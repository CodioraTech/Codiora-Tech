import SEO from '@/components/SEO';
import PageHeader from '@/components/ui/PageHeader';
import { SITE_CONFIG } from '@/lib/siteConfig';

export default function RefundPolicy() {
    return (
        <>
            <SEO
                title="Refund Policy | Codiora Tech"
                description="Review Codiora Tech's clear refund and cancellation principles for software development and AI engineering engagements."
                canonicalPath="/refund-policy"
                breadcrumbs={[{ label: 'Refund Policy', href: '/refund-policy' }]}
            />

            <PageHeader
                eyebrow="Legal"
                title="Refund Policy"
                description="Clear, fair principles covering project deposits, milestone approvals, and cancellations."
                breadcrumbs={[{ label: 'Refund Policy', href: '/refund-policy' }]}
                compact
            />

            <section className="py-14 sm:py-20 px-5 sm:px-6 lg:px-8 bg-canvas">
                <div className="max-w-4xl mx-auto space-y-8">
                    <div className="bg-white border border-line rounded-3xl p-7 sm:p-10 shadow-soft space-y-8 text-sm sm:text-base text-ink-secondary leading-relaxed">
                        <div>
                            <h2 className="font-heading text-xl font-bold text-forest mb-3">
                                1. General Principle
                            </h2>
                            <p>
                                Software engineering and AI consulting services involve dedicated technical time and milestone deliverables. Specific refund and cancellation terms are stated in each client&apos;s signed Statement of Work (SOW). Where not superseded by a signed contract, the guidelines below apply.
                            </p>
                        </div>

                        <div>
                            <h2 className="font-heading text-xl font-bold text-forest mb-3">
                                2. Pre-Kickoff Cancellation
                            </h2>
                            <p>
                                If a project is cancelled in writing before engineering or discovery work has commenced, unused advance deposits are eligible for refund minus any non-recoverable payment processing fees.
                            </p>
                        </div>

                        <div>
                            <h2 className="font-heading text-xl font-bold text-forest mb-3">
                                3. Milestone-Based Engagements
                            </h2>
                            <p>
                                Once a milestone has been completed and approved, fees paid for that completed phase are non-refundable. If an engagement is paused or terminated mid-project, only completed work and approved expenses up to the cancellation date are billed, and any unused prepaid balance for unstarted milestones is refunded.
                            </p>
                        </div>

                        <div>
                            <h2 className="font-heading text-xl font-bold text-forest mb-3">
                                4. Third-Party Costs
                            </h2>
                            <p>
                                Third-party cloud hosting charges, domain registrations, API credits, or external software licenses purchased directly on a client&apos;s behalf are governed by the respective vendor&apos;s billing policies and are non-refundable through Codiora Tech.
                            </p>
                        </div>

                        <div>
                            <h2 className="font-heading text-xl font-bold text-forest mb-3">
                                5. Requesting Review or Cancellation
                            </h2>
                            <p>
                                To request a cancellation review or discuss a billing concern, email{' '}
                                <a
                                    href={`mailto:${SITE_CONFIG.contact.email}`}
                                    className="font-semibold text-forest underline decoration-lime-brand decoration-2 underline-offset-2"
                                >
                                    {SITE_CONFIG.contact.email}
                                </a>{' '}
                                with your project reference and invoice details. Approved refunds are processed back to the original payment method.
                            </p>
                        </div>
                    </div>

                    {/* High-contrast dark support card (fixing old dark-on-dark bug) */}
                    <div className="bg-forest text-white rounded-3xl p-7 sm:p-9 border border-forest-soft">
                        <h2 className="font-heading text-lg font-bold text-white mb-2">
                            Billing &amp; Support
                        </h2>
                        <p className="text-sm text-white/75">
                            Reach our team at{' '}
                            <a
                                href={`mailto:${SITE_CONFIG.contact.email}`}
                                className="text-lime-brand font-semibold hover:underline"
                            >
                                {SITE_CONFIG.contact.email}
                            </a>{' '}
                            or call{' '}
                            <a href={SITE_CONFIG.contact.phoneHref} className="text-white underline">
                                {SITE_CONFIG.contact.phoneDisplay}
                            </a>
                            .
                        </p>
                    </div>
                </div>
            </section>
        </>
    );
}
