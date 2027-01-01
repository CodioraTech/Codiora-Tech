import Link from 'next/link';
import BrandLogo from '@/components/ui/BrandLogo';
import { FOOTER_COLUMNS, SITE_CONFIG } from '@/lib/siteConfig';

const SERVICE_LINKS = [
    { label: 'Product & Software Engineering', href: '/services/product-software-engineering' },
    { label: 'AI & Machine Learning', href: '/services/ai-machine-learning' },
    { label: 'Business Process Automation', href: '/services/business-process-automation' },
    { label: 'Data & Cloud Infrastructure', href: '/services/data-cloud-infrastructure' },
    { label: 'Web & SaaS Development', href: '/services/web-saas-development' },
    { label: 'Mobile App Development', href: '/services/mobile-app-development' },
];

const HOW_LINKS = [
    { label: 'Case Studies', href: '/case-studies' },
    { label: 'Process', href: '/process' },
    { label: 'Platform', href: '/platform' },
    { label: 'Expertise', href: '/expertise' },
    { label: 'Our Standards', href: '/standards' },
    { label: 'NDA', href: '/nda' },
];

const COMPANY_LINKS = [
    { label: 'About Us', href: '/about' },
    { label: 'Why Codiora Tech', href: '/why-us' },
    { label: 'Partners', href: '/partners' },
    { label: 'Careers', href: '/careers' },
    { label: 'Internship', href: '/internship' },
];

const MORE_LINKS = [
    { label: 'Contact Us', href: '/contact' },
    { label: 'Insights', href: '/blog' },
    { label: 'CodeCamp', href: '/codecamp' },
    { label: 'FAQ', href: '/faq' },
];

const FOOTER_SOCIALS = [
    {
        name: 'LinkedIn',
        href: 'https://www.linkedin.com/company/codioratech',
        hoverClass: 'hover:bg-[#0A66C2] hover:border-[#0A66C2] hover:text-white',
        icon: (
            <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
            </svg>
        ),
    },
    {
        name: 'X',
        href: 'https://x.com/codioratech',
        hoverClass: 'hover:bg-[#0D1410] hover:border-[#0D1410] hover:text-white',
        icon: (
            <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] fill-current" aria-hidden="true">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
        ),
    },
    {
        name: 'Facebook',
        href: 'https://www.facebook.com/codioratech',
        hoverClass: 'hover:bg-[#1877F2] hover:border-[#1877F2] hover:text-white',
        icon: (
            <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
                <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95z" />
            </svg>
        ),
    },
    {
        name: 'Crunchbase',
        href: 'https://www.crunchbase.com/organization/codiora-tech',
        hoverClass: 'hover:bg-[#0288D1] hover:border-[#0288D1] hover:text-white',
        icon: (
            <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
                <path d="M21.6 0H2.4A2.4 2.4 0 0 0 0 2.4v19.2A2.4 2.4 0 0 0 2.4 24h19.2a2.4 2.4 0 0 0 2.4-2.4V2.4A2.4 2.4 0 0 0 21.6 0zM7.045 14.465A2.11 2.11 0 0 0 9.15 12.66h1.98a4.084 4.084 0 1 1-.006-1.32H9.146a2.11 2.11 0 1 0-2.101 3.125zm10.42-5.167a3.963 3.963 0 0 1 2.103.597 3.987 3.987 0 0 1 1.43 1.568 4.1 4.1 0 0 1 .482 1.948 4.1 4.1 0 0 1-.482 1.948 3.987 3.987 0 0 1-1.43 1.568 3.963 3.963 0 0 1-2.103.597 3.74 3.74 0 0 1-2.203-.672v.54h-1.84V7.224h1.84v2.74a3.74 3.74 0 0 1 2.203-.666zm-.258 6.462a2.126 2.126 0 0 0 1.547-.638 2.233 2.233 0 0 0 .64-1.613 2.233 2.233 0 0 0-.64-1.613 2.126 2.126 0 0 0-1.547-.638 2.154 2.154 0 0 0-1.564.638 2.205 2.205 0 0 0-.644 1.613 2.205 2.205 0 0 0 .644 1.613 2.154 2.154 0 0 0 1.564.638z" />
            </svg>
        ),
    },
];

/**
 * Architectural editorial footer featuring a floating rounded white navigation
 * card resting above a full-width background `CODIORA TECH` watermark, with the
 * hairline copyright and legal utility bar layered cleanly across the bottom.
 */
export default function Footer() {
    return (
        <footer className="relative bg-gradient-to-b from-[#F5F8F3] via-[#F2F6F0] to-[#EDF3EA] pt-10 sm:pt-14 pb-0 overflow-hidden border-t border-line/70">
            {/* Full-Width Architectural Background Watermark Behind Card Base & Bottom Bar */}
            <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-[-0.08em] z-0 flex justify-center overflow-hidden select-none pointer-events-none"
            >
                <span className="font-heading font-extrabold uppercase tracking-[-0.03em] leading-[0.82] whitespace-nowrap text-[11.2vw] sm:text-[12.6vw] xl:text-[11.6rem] text-[#17221B]/[0.075]">
                    Codiora Tech
                </span>
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Floating Rounded White Card: Brand + 4 Balanced Columns */}
                <div className="bg-white rounded-[26px] sm:rounded-[30px] border border-line/90 shadow-[0_24px_60px_-28px_rgba(23,34,27,0.12)] px-6 sm:px-10 lg:px-12 py-10 sm:py-12">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8">
                        {/* Left Brand Identity & Official Social Icons */}
                        <div className="lg:col-span-3 space-y-5">
                            <BrandLogo variant="light" size="md" />

                            <p className="text-sm text-ink-muted leading-relaxed max-w-xs">
                                Codiora Tech empowers businesses to turn complex ideas into dependable software, applied AI systems, and scalable cloud platforms.
                            </p>

                            <div className="flex flex-wrap items-center gap-3 pt-1">
                                {FOOTER_SOCIALS.map((social) => (
                                    <a
                                        key={social.name}
                                        href={social.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={`Codiora Tech on ${social.name}`}
                                        title={social.name}
                                        className={`w-11 h-11 rounded-full bg-[#F5F7F4] border border-line text-forest flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5 shadow-sm ${social.hoverClass}`}
                                    >
                                        {social.icon}
                                    </a>
                                ))}
                            </div>
                        </div>

                        {/* Right 4 Balanced Navigation Columns */}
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
                                                className="group inline-flex items-center gap-2 text-xs sm:text-[13.5px] text-ink-muted hover:text-forest transition-colors leading-snug"
                                            >
                                                <span
                                                    className="w-1.5 h-1.5 rounded-full bg-[#9BB08E] group-hover:bg-forest transition-colors shrink-0"
                                                    aria-hidden="true"
                                                />
                                                <span>{link.label}</span>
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
                                                className="group inline-flex items-center gap-2 text-xs sm:text-[13.5px] text-ink-muted hover:text-forest transition-colors leading-snug"
                                            >
                                                <span
                                                    className="w-1.5 h-1.5 rounded-full bg-[#9BB08E] group-hover:bg-forest transition-colors shrink-0"
                                                    aria-hidden="true"
                                                />
                                                <span>{link.label}</span>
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
                                                className="group inline-flex items-center gap-2 text-xs sm:text-[13.5px] text-ink-muted hover:text-forest transition-colors leading-snug"
                                            >
                                                <span
                                                    className="w-1.5 h-1.5 rounded-full bg-[#9BB08E] group-hover:bg-forest transition-colors shrink-0"
                                                    aria-hidden="true"
                                                />
                                                <span>{link.label}</span>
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
                                                className="group inline-flex items-center gap-2 text-xs sm:text-[13.5px] text-ink-muted hover:text-forest transition-colors leading-snug"
                                            >
                                                <span
                                                    className="w-1.5 h-1.5 rounded-full bg-[#9BB08E] group-hover:bg-forest transition-colors shrink-0"
                                                    aria-hidden="true"
                                                />
                                                <span>{link.label}</span>
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Copyright & Legal Strip Layered Directly Over the Watermark */}
                <div className="mt-10 sm:mt-14 border-t border-[#17221B]/12 py-6 sm:py-7 sm:pr-32 lg:pr-40 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#344038]">
                    <p>&copy; 2027 {SITE_CONFIG.name}. All rights reserved.</p>
                    <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                        {FOOTER_COLUMNS.legal.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className="hover:text-[#0D1410] transition-colors font-medium"
                            >
                                {item.label}
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
}
