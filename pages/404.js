import Link from 'next/link';
import SEO from '@/components/SEO';
import Button from '@/components/ui/Button';

export default function Custom404() {
    return (
        <>
            <SEO
                title="Page Not Found | Codiora Tech"
                description="The page you requested could not be found on Codiora Tech."
                canonicalPath="/404"
                noindex={true}
            />

            <section className="min-h-[78vh] bg-canvas flex items-center justify-center px-5 py-28">
                <div className="max-w-xl w-full bg-white border border-line rounded-3xl p-8 sm:p-12 text-center shadow-card">
                    <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-lime-soft border border-lime-border font-heading text-xs font-bold text-forest tracking-widest uppercase mb-5">
                        Error 404
                    </span>
                    <h1 className="font-heading text-3xl sm:text-4xl font-bold text-forest mb-3">
                        Page not found
                    </h1>
                    <p className="text-sm sm:text-base text-ink-muted leading-relaxed mb-8">
                        The page you are looking for may have been moved or no longer exists. Use the links below to navigate back to Codiora Tech.
                    </p>
                    <div className="flex flex-wrap justify-center gap-3 mb-8">
                        <Button href="/" variant="primary" size="md" arrow>
                            Back to Home
                        </Button>
                        <Button href="/contact" variant="secondary" size="md">
                            Contact Us
                        </Button>
                    </div>
                    <div className="pt-6 border-t border-line flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs font-medium text-ink-muted">
                        <Link href="/services" className="hover:text-forest transition-colors">
                            Services
                        </Link>
                        <Link href="/portfolio" className="hover:text-forest transition-colors">
                            Our Work
                        </Link>
                        <Link href="/about" className="hover:text-forest transition-colors">
                            About
                        </Link>
                        <Link href="/blog" className="hover:text-forest transition-colors">
                            Insights
                        </Link>
                        <Link href="/sitemap" className="hover:text-forest transition-colors">
                            Sitemap
                        </Link>
                    </div>
                </div>
            </section>
        </>
    );
}
