import SEO from '@/components/SEO';
import PageHeader from '@/components/ui/PageHeader';
import WhyCodiora from '@/components/WhyCodiora';
import CtaSection from '@/components/ui/CtaSection';
import Button from '@/components/ui/Button';

export default function WhyUsPage() {
    return (
        <>
            <SEO
                title="Why Codiora Tech | Engineering-First Partner"
                description="Discover why startups and growing businesses partner with Codiora Tech for maintainable software, practical AI engineering, and transparent delivery."
                canonicalPath="/why-us"
                breadcrumbs={[{ label: 'Why Codiora Tech', href: '/why-us' }]}
            />

            <PageHeader
                eyebrow="Why Codiora Tech"
                title="Thoughtful engineering without agency noise."
                description="We combine full-stack software development, practical AI integration, and cloud infrastructure discipline with direct, honest communication."
                breadcrumbs={[{ label: 'Why Codiora Tech', href: '/why-us' }]}
                actions={
                    <>
                        <Button href="/contact" variant="primary" size="md" arrow>
                            Start a Conversation
                        </Button>
                        <Button href="/process" variant="secondary" size="md">
                            See Our Process
                        </Button>
                    </>
                }
            />

            <WhyCodiora />

            <CtaSection
                title="Ready to work with a focused engineering team?"
                description="Share what you are building and let's discuss how we can help."
                primaryLabel="Let's Talk"
                primaryHref="/contact"
                secondaryLabel="Explore Services"
                secondaryHref="/services"
            />
        </>
    );
}
