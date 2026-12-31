import Link from 'next/link';
import { ArrowRight, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import BrandLogo from '@/components/ui/BrandLogo';
import { FOOTER_COLUMNS, SITE_CONFIG } from '@/lib/siteConfig';

const RESOURCE_LINKS = [
    { label: 'Our Work', href: '/portfolio' },
    { label: 'Insights', href: '/blog' },
    { label: 'Development Process', href: '/process' },
    { label: 'NDA & Confidentiality', href: '/nda' },
    { label: 'FAQ', href: '/faq' },
];

const COMPANY_LINKS = [
    { label: 'About Us', href: '/about' },
    { label: 'Why Codiora Tech', href: '/why-us' },
    { label: 'Careers', href: '/careers' },
    { label: 'Internship', href: '/internship' },
    { label: 'Contact', href: '/contact' },
];

/**
 * Floating rounded white editorial footer card resting over a subtle oversized
 * `codiora` brand watermark, inspired by the user's Graphy reference adapted
 * to Codiora Tech's clean light-sage & dark-forest palette.
 */
export default function Footer() {
    const year = new Date().getFullYear();

    return (
        <footer className="relative bg-white pt-4 sm:pt-6 pb-0 overflow-hidden">
            {/* Floating Rounded White Footer Card */}
            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="bg-white rounded-[28px] sm:rounded-[32px] border border-line shadow-[0_24px_60px_-28px_rgba(23,34,27,0.14)] px-6 sm:px-10 lg:px-14 pt-11 sm:pt-14 pb-8 sm:pb-10">
                    {/* Top Row: Brand Left + 3 Structured Link Columns Right */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 pb-10 sm:pb-12 border-b border-line">
                        {/* Brand Identity, Contact & Socials */}
                        <div className="lg:col-span-5 space-y-5">
                            <BrandLogo variant="light" size="md" />

                            <p className="text-sm text-ink-muted leading-relaxed max-w-sm">
                                Codiora Tech empowers businesses to turn complex ideas into dependable software, applied AI systems, and scalable cloud platforms.
                            </p>

                            <div className="space-y-2 text-xs text-ink-muted">
                                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
                                    <a
                                        href={`mailto:${SITE_CONFIG.contact.email}`}
                                        className="inline-flex items-center gap-1.5 hover:text-forest transition-colors"
                                    >
                                        <Mail className="w-3.5 h-3.5 text-sage shrink-0" aria-hidden="true" />
                                        <span>{SITE_CONFIG.contact.email}</span>
                                    </a>
                                    <a
                                        href={SITE_CONFIG.contact.phoneHref}
                                        className="inline-flex items-center gap-1.5 hover:text-forest transition-colors"
                                    >
                                        <Phone className="w-3.5 h-3.5 text-sage shrink-0" aria-hidden="true" />
                                        <span>{SITE_CONFIG.contact.phoneDisplay}</span>
                                    </a>
                                </div>
                                <p className="inline-flex items-center gap-1.5">
                                    <MapPin className="w-3.5 h-3.5 text-sage shrink-0" aria-hidden="true" />
                                    <span>{SITE_CONFIG.location.fullAddress}</span>
                                </p>
                            </div>

                            <div className="flex flex-wrap items-center gap-2 pt-1">
                                {SITE_CONFIG.socials.map((social) => (
                                    <a
                                        key={social.name}
                                        href={social.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={`Codiora Tech on ${social.name}`}
                                        className="px-3.5 py-1.5 rounded-full bg-[#F5F7F4] hover:bg-forest hover:text-white border border-line hover:border-forest text-xs font-medium text-forest transition-colors"
                                    >
                                        {social.name}
                                    </a>
                                ))}
                            </div>
                        </div>

                        {/* 3 Clean Link Columns Matching Reference (2-col wrap on small mobile, 3-col on sm+) */}
                        <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-8 lg:pl-8">
                            <div>
                                <h2 className="font-heading text-xs font-semibold text-[#0D1410] mb-4">
                                    Services
                                </h2>
                                <ul className="space-y-2.5">
                                    {FOOTER_COLUMNS.services.map((link) => (
                                        <li key={link.href}>
                                            <Link
                                                href={link.href}
                                                className="text-xs sm:text-sm text-ink-muted hover:text-forest transition-colors"
                                            >
                                                {link.label}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div>
                                <h2 className="font-heading text-xs font-semibold text-[#0D1410] mb-4">
                                    Resources
                                </h2>
                                <ul className="space-y-2.5">
                                    {RESOURCE_LINKS.map((link) => (
                                        <li key={link.href}>
                                            <Link
                                                href={link.href}
                                                className="text-xs sm:text-sm text-ink-muted hover:text-forest transition-colors"
                                            >
                                                {link.label}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="col-span-2 sm:col-span-1">
                                <h2 className="font-heading text-xs font-semibold text-[#0D1410] mb-4">
                                    Company
                                </h2>
                                <ul className="space-y-2.5">
                                    {COMPANY_LINKS.map((link) => (
                                        <li key={link.href}>
                                            <Link
                                                href={link.href}
                                                className="text-xs sm:text-sm text-ink-muted hover:text-forest transition-colors"
                                            >
                                                {link.label}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* Dedicated NDA & Confidentiality Section Inside Footer Card */}
                    <div className="my-7 rounded-2xl bg-[#F5F9F2] border border-[#D8E5CE] px-5 py-4 sm:px-6 sm:py-5 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                        <div className="flex items-start sm:items-center gap-3.5">
                            <span className="w-10 h-10 rounded-xl bg-forest text-lime-brand flex items-center justify-center shrink-0">
                                <ShieldCheck className="w-5 h-5" aria-hidden="true" />
                            </span>
                            <div>
                                <p className="font-heading text-sm font-semibold text-[#0D1410]">
                                    Protected by Mutual NDA (A to Z Confidentiality)
                                </p>
                                <p className="text-xs text-ink-muted leading-relaxed mt-0.5">
                                    Every inquiry, codebase, and AI dataset can be covered under a signed Mutual NDA before discovery, with 100% client IP ownership.
                                </p>
                            </div>
                        </div>
                        <Link
                            href="/nda"
                            className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-white hover:bg-forest hover:text-white border border-line hover:border-forest text-xs font-semibold text-forest transition-colors shrink-0 self-start md:self-center shadow-sm"
                        >
                            <span>Read Full NDA Guide</span>
                            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </Link>
                    </div>

                    {/* Bottom Utility Row Matching Reference */}
                    <div className="pt-2 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-ink-muted">
                        <p>&copy; {year} {SITE_CONFIG.name}. All rights reserved.</p>
                        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                            {FOOTER_COLUMNS.legal.map((item) => (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className="underline decoration-line underline-offset-4 hover:text-forest hover:decoration-forest transition-colors"
                                >
                                    {item.label}
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Oversized Visible Architectural Brand Watermark Underneath Card */}
            <div
                aria-hidden="true"
                className="relative z-0 -mt-2 sm:-mt-4 pt-2 sm:pt-3 pb-4 sm:pb-7 overflow-hidden select-none pointer-events-none"
            >
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <span className="block font-heading font-bold tracking-[-0.045em] leading-[0.9] whitespace-nowrap text-[13vw] sm:text-[12vw] lg:text-[9.2rem] xl:text-[10.8rem] bg-gradient-to-b from-[#17221B]/[0.24] via-[#17221B]/[0.14] to-[#17221B]/[0.04] bg-clip-text text-transparent">
                        Codiora Tech
                    </span>
                </div>
            </div>
        </footer>
    );
}
