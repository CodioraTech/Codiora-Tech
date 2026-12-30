import Link from 'next/link';
import { Mail, MapPin, Phone } from 'lucide-react';
import BrandLogo from '@/components/ui/BrandLogo';
import { FOOTER_COLUMNS, PRIMARY_NAV, SITE_CONFIG } from '@/lib/siteConfig';

export default function Footer() {
    const year = new Date().getFullYear();

    return (
        <footer className="bg-[#101813] text-white border-t border-white/10">
            <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 pt-14 sm:pt-16 pb-10">
                {/* Main Grid: Brand Left + 4 Columns Desktop / 2x2 Grid Mobile */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-white/10">
                    {/* Brand Info + Verified Social Links */}
                    <div className="lg:col-span-3 space-y-5">
                        <BrandLogo variant="dark" size="sm" />

                        <p className="text-sm text-white/70 leading-relaxed max-w-xs">
                            Software development and AI engineering partner in Dhaka helping businesses build dependable web platforms, intelligent AI systems, and scalable cloud infrastructure.
                        </p>

                        <div className="flex flex-wrap items-center gap-2 pt-1">
                            {SITE_CONFIG.socials.map((social) => (
                                <a
                                    key={social.name}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={`Codiora Tech on ${social.name}`}
                                    className="px-3 py-1.5 rounded-full bg-white/[0.06] hover:bg-[#CDE6B5] hover:text-forest border border-white/15 hover:border-[#CDE6B5] text-xs font-medium text-white/85 transition-colors"
                                >
                                    {social.name}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* 4 Structured Columns (Exact 2x2 Mobile & 4-Col Desktop Truvista Footer) */}
                    <div className="lg:col-span-9 grid grid-cols-2 sm:grid-cols-4 gap-x-6 gap-y-9">
                        {/* Column 1: Navigation */}
                        <div>
                            <h2 className="font-heading text-xs font-semibold text-white mb-4">
                                Navigation
                            </h2>
                            <ul className="space-y-2.5">
                                {PRIMARY_NAV.map((item) => (
                                    <li key={item.href}>
                                        <Link
                                            href={item.href}
                                            className="text-xs sm:text-sm text-white/65 hover:text-white transition-colors"
                                        >
                                            {item.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Column 2: Company */}
                        <div>
                            <h2 className="font-heading text-xs font-semibold text-white mb-4">
                                Company
                            </h2>
                            <ul className="space-y-2.5">
                                {FOOTER_COLUMNS.company.map((link) => (
                                    <li key={link.href}>
                                        <Link
                                            href={link.href}
                                            className="text-xs sm:text-sm text-white/65 hover:text-white transition-colors"
                                        >
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Column 3: Services */}
                        <div>
                            <h2 className="font-heading text-xs font-semibold text-white mb-4">
                                Services
                            </h2>
                            <ul className="space-y-2.5">
                                {FOOTER_COLUMNS.services.map((link) => (
                                    <li key={link.href}>
                                        <Link
                                            href={link.href}
                                            className="text-xs sm:text-sm text-white/65 hover:text-white transition-colors"
                                        >
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Column 4: Contact Us */}
                        <div className="min-w-0">
                            <h2 className="font-heading text-xs font-semibold text-white mb-4">
                                Contact Us
                            </h2>
                            <ul className="space-y-3 text-xs sm:text-sm text-white/70">
                                <li>
                                    <a
                                        href={SITE_CONFIG.contact.phoneHref}
                                        className="inline-flex items-start gap-2 hover:text-[#CDE6B5] transition-colors"
                                    >
                                        <Phone className="w-3.5 h-3.5 text-[#CDE6B5] shrink-0 mt-0.5" aria-hidden="true" />
                                        <span className="break-words">{SITE_CONFIG.contact.phoneDisplay}</span>
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href={`mailto:${SITE_CONFIG.contact.email}`}
                                        className="inline-flex items-start gap-2 hover:text-[#CDE6B5] transition-colors max-w-full"
                                    >
                                        <Mail className="w-3.5 h-3.5 text-[#CDE6B5] shrink-0 mt-0.5" aria-hidden="true" />
                                        <span className="[overflow-wrap:anywhere]">{SITE_CONFIG.contact.email}</span>
                                    </a>
                                </li>
                                <li className="inline-flex items-start gap-2 text-white/65">
                                    <MapPin className="w-3.5 h-3.5 text-[#CDE6B5] shrink-0 mt-0.5" aria-hidden="true" />
                                    <span>{SITE_CONFIG.location.fullAddress}</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Bottom Utility Bar */}
                <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/55">
                    <p>&copy; {year} {SITE_CONFIG.name}. All rights reserved.</p>
                    <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
                        {FOOTER_COLUMNS.legal.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className="hover:text-white transition-colors"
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
