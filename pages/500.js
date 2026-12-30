import Link from 'next/link';
import { Home, RefreshCw } from 'lucide-react';
import SEO from '@/components/SEO';
import Button from '@/components/ui/Button';

export default function Custom500() {
    return (
        <>
            <SEO
                title="Something Went Wrong | Codiora Tech"
                description="An unexpected error occurred while loading this page on Codiora Tech."
                canonicalPath="/500"
                noindex={true}
            />

            <section className="min-h-[80vh] bg-white flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-28 pb-20">
                <div className="max-w-2xl w-full rounded-[32px] bg-[#F9FAF8] border border-line p-8 sm:p-14 text-center shadow-card">
                    <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#E3EEDB] font-heading text-xs font-semibold text-forest uppercase tracking-[0.14em] mb-6">
                        Temporary Issue
                    </span>
                    <h1 className="font-heading text-3xl sm:text-4xl font-medium tracking-[-0.03em] text-[#0D1410] mb-4">
                        Something went wrong on our end.
                    </h1>
                    <p className="text-sm sm:text-base text-ink-muted leading-relaxed max-w-md mx-auto mb-8">
                        Please try refreshing the page or head back to the homepage. If the issue persists, reach out to our team directly.
                    </p>
                    <div className="flex flex-wrap justify-center gap-3">
                        <Button href="/" variant="primary" size="md">
                            <span className="inline-flex items-center gap-2">
                                <Home className="w-4 h-4 shrink-0" aria-hidden="true" />
                                <span>Back to Home</span>
                            </span>
                        </Button>
                        <Link
                            href="/contact"
                            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white border border-line hover:border-forest/30 text-sm font-semibold text-forest transition-colors"
                        >
                            <RefreshCw className="w-4 h-4 shrink-0" aria-hidden="true" />
                            <span>Contact Support</span>
                        </Link>
                    </div>
                </div>
            </section>
        </>
    );
}
