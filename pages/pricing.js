import SEO from '@/components/SEO';
import PageHeader from '@/components/ui/PageHeader';
import SectionHeader from '@/components/ui/SectionHeader';
import PricingModels from '@/components/PricingModels';
import RoiCalculator from '@/components/RoiCalculator';
import CtaSection from '@/components/ui/CtaSection';

export default function Pricing() {
    return (
        <>
            <SEO
                title="Engagement Models | Codiora Tech"
                description="Explore flexible ways to engage Codiora Tech for milestone project delivery, dedicated engineering retainers, and technical audits."
                canonicalPath="/pricing"
                breadcrumbs={[{ label: 'Engagement Models', href: '/pricing' }]}
            />

            <PageHeader
                eyebrow="Engagement Models"
                title="Clear ways to collaborate around your scope."
                description="Every software and AI engagement is scoped transparently after technical discovery—so estimates reflect real complexity rather than arbitrary packages."
                breadcrumbs={[{ label: 'Engagement Models', href: '/pricing' }]}
            />

            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-canvas">
                <div className="max-w-7xl mx-auto space-y-20">
                    <PricingModels />

                    <div>
                        <SectionHeader
                            eyebrow="Workflow Planning"
                            title="Evaluating an automation initiative?"
                            description="Model the time your team currently spends on manual tasks to help prioritize what is worth automating first."
                            className="mb-8"
                        />
                        <RoiCalculator />
                    </div>
                </div>
            </section>

            <CtaSection
                title="Want an honest estimate for your roadmap?"
                description="Share your goals or existing repository details and we will prepare a clear milestone proposal."
                primaryLabel="Request Proposal"
                primaryHref="/contact"
                secondaryLabel="Explore Process"
                secondaryHref="/process"
            />
        </>
    );
}
