import Link from 'next/link';
import { Compass, Home, Mail } from 'lucide-react';
import SEO from '@/components/SEO';
import Button from '@/components/ui/Button';

const QUICK_ROUTES = [
    { label: 'Services', href: '/services' },
    { label: 'Case Studies', href: '/case-studies' },
    { label: 'Development Process', href: '/process' },
    { label: 'About Us', href: '/about' },
    { label: 'Insights', href: '/blog' },
    { label: 'Careers', href: '/careers' },
    { label: 'Contact', href: '/contact' },
];

export default function Custom404() {
    return (
        <>
            <SEO
                title="404 Page Not Found | Codiora Tech"
                description="The page you requested could not be found on Codiora Tech. Explore our software development, AI engineering, portfolio, and insights pages."
                canonicalPath="/404"
                noindex={true}
            />

            <section className="min-h-[82vh] bg-white flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-28 pb-20">
                <div className="max-w-3xl w-full rounded-[32px] bg-gradient-to-br from-[#EEF4E9] via-[#F7FAF4] to-[#E2EDD9] border border-[#D8E5CE] p-8 sm:p-14 text-center shadow-card relative overflow-hidden">
                    <div
                        className="absolute -bottom-24 -right-24 w-72 h-72 rounded-full bg-[#CDE6B5]/45 blur-3xl pointer-events-none"
                        aria-hidden="true"
                    />

                    <div className="relative z-10">
                        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-line font-heading text-xs font-semibold text-sage uppercase tracking-[0.14em] mb-6 shadow-sm">
                            <Compass className="w-3.5 h-3.5 text-forest" aria-hidden="true" />
                            <span>404 · Page Not Found</span>
                        </span>

                        <p
                            aria-hidden="true"
                            className="font-heading text-7xl sm:text-8xl lg:text-[7rem] font-medium tracking-[-0.05em] leading-none text-forest/15 select-none mb-2"
                        >
                            404
                        </p>

                        <h1 className="font-heading text-3xl sm:text-4xl lg:text-[2.75rem] font-medium tracking-[-0.03em] leading-[1.12] text-[#0D1410] mb-4">
                            We could not find that page.
                        </h1>

                        <p className="text-sm sm:text-base text-ink-muted leading-relaxed max-w-lg mx-auto mb-9">
                            The link you followed may have been moved, renamed, or does not exist on this site. You can return home or jump directly to any section below.
                        </p>

                        <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
                            <Button href="/" variant="primary" size="md">
                                <span className="inline-flex items-center gap-2">
                                    <Home className="w-4 h-4 shrink-0" aria-hidden="true" />
                                    <span>Back to Home</span>
                                </span>
                            </Button>
                            <Button href="/contact" variant="secondary" size="md">
                                <span className="inline-flex items-center gap-2">
                                    <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                                    <span>Contact Us</span>
                                </span>
                            </Button>
                        </div>

                        <div className="pt-7 border-t border-[#D3E0C9]">
                            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-sage mb-4">
                                Explore Codiora Tech
                            </p>
                            <div className="flex flex-wrap justify-center gap-2">
                                {QUICK_ROUTES.map((route) => (
                                    <Link
                                        key={route.href}
                                        href={route.href}
                                        className="px-4 py-2 rounded-full bg-white hover:bg-forest hover:text-white border border-line hover:border-forest text-xs font-medium text-forest transition-colors shadow-sm"
                                    >
                                        {route.label}
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
