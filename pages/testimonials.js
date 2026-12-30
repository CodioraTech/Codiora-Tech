import { CheckCircle2, MessageSquareQuote } from 'lucide-react';
import SEO from '@/components/SEO';
import PageHeader from '@/components/ui/PageHeader';
import Button from '@/components/ui/Button';
import CtaSection from '@/components/ui/CtaSection';
import { SITE_CONFIG } from '@/lib/siteConfig';

const CLIENT_STANDARDS = [
    {
        title: 'Verified Feedback Only',
        desc: 'We do not publish anonymous, stock-photo, or fabricated testimonials. Every client review published here will belong to a real, consenting partner.',
    },
    {
        title: 'Transparent Showcases',
        desc: 'Inspect our engineering prototypes and technical architecture showcases directly on our Work page.',
    },
    {
        title: 'Clear Delivery Accountability',
        desc: 'We measure trust through clean repositories, readable documentation, timely communication, and maintainable software.',
    },
];

export default function Testimonials() {
    return (
        <>
            <SEO
                title="Client Feedback & Standards | Codiora Tech"
                description="Codiora Tech's commitment to verified client feedback, transparent engineering showcases, and accountable software delivery."
                canonicalPath="/testimonials"
                breadcrumbs={[{ label: 'Client Feedback', href: '/testimonials' }]}
            />

            <PageHeader
                eyebrow="Client Feedback"
                title="Real trust is earned in production, not invented quotes."
                description="We publish client testimonials only with explicit verification and permission. While we gather formal public reviews, you can evaluate our engineering directly through our technical showcases and process."
                breadcrumbs={[{ label: 'Client Feedback', href: '/testimonials' }]}
                actions={
                    <>
                        <Button href="/portfolio" variant="primary" size="md" arrow>
                            Explore Our Work
                        </Button>
                        <Button
                            href={`mailto:${SITE_CONFIG.contact.email}?subject=Client%20Feedback%20for%20Codiora%20Tech`}
                            variant="secondary"
                            size="md"
                            external
                        >
                            Share Client Feedback
                        </Button>
                    </>
                }
            />

            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-canvas">
                <div className="max-w-5xl mx-auto space-y-10">
                    <div className="bg-white border border-line rounded-3xl p-8 sm:p-12 text-center shadow-soft">
                        <div className="w-12 h-12 rounded-2xl bg-lime-soft border border-lime-border text-forest flex items-center justify-center mx-auto mb-5">
                            <MessageSquareQuote className="w-6 h-6" aria-hidden="true" />
                        </div>
                        <h2 className="font-heading text-2xl sm:text-3xl font-bold text-forest mb-3">
                            Public client reviews coming soon
                        </h2>
                        <p className="text-sm sm:text-base text-ink-muted max-w-2xl mx-auto leading-relaxed">
                            We intentionally removed placeholder quotes and unverified star ratings as part of our transparency commitment. Have you worked with Codiora Tech and want to share an attributed review? Email us at{' '}
                            <a
                                href={`mailto:${SITE_CONFIG.contact.email}`}
                                className="font-semibold text-forest underline decoration-lime-brand decoration-2 underline-offset-2"
                            >
                                {SITE_CONFIG.contact.email}
                            </a>
                            .
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {CLIENT_STANDARDS.map((item) => (
                            <div
                                key={item.title}
                                className="bg-white border border-line rounded-3xl p-7 shadow-soft"
                            >
                                <CheckCircle2
                                    className="w-5 h-5 text-sage mb-4"
                                    aria-hidden="true"
                                />
                                <h3 className="font-heading text-lg font-bold text-forest mb-2">
                                    {item.title}
                                </h3>
                                <p className="text-sm text-ink-muted leading-relaxed">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <CtaSection
                title="Evaluate our engineering approach firsthand."
                description="Book a technical scoping conversation to see how we think through architecture, AI integration, and delivery."
                primaryLabel="Start a Conversation"
                primaryHref="/contact"
                secondaryLabel="Our Process"
                secondaryHref="/process"
            />
        </>
    );
}
