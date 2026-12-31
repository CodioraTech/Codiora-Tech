import Link from 'next/link';
import BrandLogo from '@/components/ui/BrandLogo';
import { FOOTER_COLUMNS, SITE_CONFIG } from '@/lib/siteConfig';

const SERVICE_LINKS = [
    { label: 'Software Development', href: '/services/software-development' },
    { label: 'AI Engineering', href: '/services/ai-engineering' },
    { label: 'AI & Business Automation', href: '/services/ai-automation' },
    { label: 'Cloud & DevOps', href: '/services/cloud-engineering' },
    { label: 'Enterprise Applications', href: '/services/enterprise-apps' },
    { label: 'Web Architecture', href: '/services/web-architecture' },
    { label: 'Mobile Innovation', href: '/services/mobile-innovation' },
    { label: 'Product Design & UI/UX', href: '/services/immersive-ui-ux' },
    { label: 'Data Extraction & Automation', href: '/services/web-scraping' },
    { label: 'Technical SEO & Growth', href: '/services/growth-marketing' },
];

const HOW_LINKS = [
    { label: 'Portfolio', href: '/portfolio' },
    { label: 'Partners', href: '/partners' },
    { label: 'Process', href: '/process' },
    { label: 'Platform', href: '/platform' },
    { label: 'Expertise', href: '/expertise' },
    { label: 'Our Standards', href: '/standards' },
    { label: 'NDA', href: '/nda' },
];

const COMPANY_LINKS = [
    { label: 'About Us', href: '/about' },
    { label: 'Why Codiora Tech', href: '/why-us' },
    { label: 'History', href: '/history' },
    { label: 'Team', href: '/team' },
    { label: 'Culture', href: '/culture' },
    { label: 'Careers', href: '/careers' },
    { label: 'Testimonials', href: '/testimonials' },
];

const MORE_LINKS = [
    { label: 'Contact Us', href: '/contact' },
    { label: 'Become Partner', href: '/partner-program' },
    { label: 'Insights', href: '/blog' },
    { label: 'CodeCamp', href: '/codecamp' },
    { label: 'Internship', href: '/internship' },
    { label: 'FAQ', href: '/faq' },
];

const FOOTER_SOCIALS = [
    {
        name: 'LinkedIn',
        href: 'https://www.linkedin.com/company/codioratech',
        hoverClass: 'hover:bg-[#0A66C2] hover:border-[#0A66C2] hover:text-white',
        icon: (
            <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
            </svg>
        ),
    },
    {
        name: 'X',
        href: 'https://x.com/codioratech',
        hoverClass: 'hover:bg-[#0D1410] hover:border-[#0D1410] hover:text-white',
        icon: (
            <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current" aria-hidden="true">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
        ),
    },
    {
        name: 'Facebook',
        href: 'https://www.facebook.com/codioratech',
        hoverClass: 'hover:bg-[#1877F2] hover:border-[#1877F2] hover:text-white',
        icon: (
            <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
                <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95z" />
            </svg>
        ),
    },
];

/**
 * Floating rounded white editorial footer card with complete 4-column
 * navigation resting over a visible oversized `Codiora Tech` brand watermark.
 */
export default function Footer() {
    return (
        <footer className="relative bg-white pt-4 sm:pt-6 pb-0 overflow-hidden">
            {/* Floating Rounded White Footer Card */}
            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="bg-white rounded-[28px] sm:rounded-[32px] border border-line shadow-[0_24px_60px_-28px_rgba(23,34,27,0.14)] px-6 sm:px-10 lg:px-12 pt-11 sm:pt-14 pb-8 sm:pb-10">
                    {/* Top Row: Brand Left + Complete 4 Structured Link Columns Right */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 pb-10 sm:pb-12 border-b border-line">
                        {/* Brand Identity & Brand Social Logos With Hover Color Transition */}
                        <div className="lg:col-span-3 space-y-5">
                            <BrandLogo variant="light" size="md" />

                            <p className="text-sm text-ink-muted leading-relaxed max-w-xs">
                                Codiora Tech empowers businesses to turn complex ideas into dependable software, applied AI systems, and scalable cloud platforms.
                            </p>

                            <div className="flex items-center gap-2.5 pt-1">
                                {FOOTER_SOCIALS.map((social) => (
                                    <a
                                        key={social.name}
                                        href={social.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={`Codiora Tech on ${social.name}`}
                                        title={social.name}
                                        className={`w-10 h-10 rounded-full bg-[#F5F7F4] border border-line text-forest flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5 shadow-sm ${social.hoverClass}`}
                                    >
                                        {social.icon}
                                    </a>
                                ))}
                            </div>
                        </div>

                        {/* Complete 4 Structured Link Columns */}
                        <div className="lg:col-span-9 grid grid-cols-2 sm:grid-cols-4 gap-x-6 gap-y-8 lg:pl-6">
                            <div>
                                <h2 className="font-heading text-xs font-semibold uppercase tracking-[0.12em] text-[#0D1410] pb-3 mb-4 border-b border-line/80">
                                    What
                                </h2>
                                <ul className="space-y-2.5">
                                    {SERVICE_LINKS.map((link) => (
                                        <li key={link.href}>
                                            <Link
                                                href={link.href}
                                                className="text-xs sm:text-[13.5px] text-ink-muted hover:text-forest transition-colors leading-snug block"
                                            >
                                                {link.label}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div>
                                <h2 className="font-heading text-xs font-semibold uppercase tracking-[0.12em] text-[#0D1410] pb-3 mb-4 border-b border-line/80">
                                    How
                                </h2>
                                <ul className="space-y-2.5">
                                    {HOW_LINKS.map((link) => (
                                        <li key={link.href}>
                                            <Link
                                                href={link.href}
                                                className="text-xs sm:text-[13.5px] text-ink-muted hover:text-forest transition-colors leading-snug block"
                                            >
                                                {link.label}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div>
                                <h2 className="font-heading text-xs font-semibold uppercase tracking-[0.12em] text-[#0D1410] pb-3 mb-4 border-b border-line/80">
                                    Who
                                </h2>
                                <ul className="space-y-2.5">
                                    {COMPANY_LINKS.map((link) => (
                                        <li key={link.href}>
                                            <Link
                                                href={link.href}
                                                className="text-xs sm:text-[13.5px] text-ink-muted hover:text-forest transition-colors leading-snug block"
                                            >
                                                {link.label}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div>
                                <h2 className="font-heading text-xs font-semibold uppercase tracking-[0.12em] text-[#0D1410] pb-3 mb-4 border-b border-line/80">
                                    More
                                </h2>
                                <ul className="space-y-2.5">
                                    {MORE_LINKS.map((link) => (
                                        <li key={link.href}>
                                            <Link
                                                href={link.href}
                                                className="text-xs sm:text-[13.5px] text-ink-muted hover:text-forest transition-colors leading-snug block"
                                            >
                                                {link.label}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* Bottom Utility Row */}
                    <div className="pt-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-ink-muted">
                        <p>&copy; 2027 {SITE_CONFIG.name}. All rights reserved.</p>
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
