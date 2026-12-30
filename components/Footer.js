import Link from 'next/link';
import { Mail, MapPin, Phone } from 'lucide-react';
import BrandLogo from '@/components/ui/BrandLogo';
import { FOOTER_COLUMNS, SITE_CONFIG } from '@/lib/siteConfig';

export default function Footer() {
    const year = new Date().getFullYear();

    return (
        <footer className="bg-forest text-white border-t border-forest-soft">
            <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 pt-16 sm:pt-20 pb-10">
                {/* Top Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 pb-14 border-b border-white/10">
                    {/* Brand & Direct Contact */}
                    <div className="lg:col-span-4 space-y-6">
                        <BrandLogo variant="dark" size="md" />

                        <p className="text-sm text-white/75 leading-relaxed max-w-sm">
                            Software development and AI engineering partner helping businesses build dependable digital products, intelligent applications, and scalable cloud systems.
                        </p>

                        <ul className="space-y-2.5 text-sm text-white/80">
                            <li>
                                <a
                                    href={`mailto:${SITE_CONFIG.contact.email}`}
                                    className="inline-flex items-center gap-2.5 hover:text-lime-brand transition-colors"
                                >
                                    <Mail className="w-4 h-4 text-lime-brand shrink-0" aria-hidden="true" />
                                    <span>{SITE_CONFIG.contact.email}</span>
                                </a>
                            </li>
                            <li>
                                <a
                                    href={SITE_CONFIG.contact.phoneHref}
                                    className="inline-flex items-center gap-2.5 hover:text-lime-brand transition-colors"
                                >
                                    <Phone className="w-4 h-4 text-lime-brand shrink-0" aria-hidden="true" />
                                    <span>{SITE_CONFIG.contact.phoneDisplay}</span>
                                </a>
                            </li>
                            <li className="inline-flex items-start gap-2.5 text-white/70">
                                <MapPin className="w-4 h-4 text-lime-brand shrink-0 mt-0.5" aria-hidden="true" />
                                <span>{SITE_CONFIG.location.fullAddress}</span>
                            </li>
                        </ul>

                        {/* Verified Social Links */}
                        <div className="flex flex-wrap items-center gap-2.5 pt-1">
                            {SITE_CONFIG.socials.map((social) => (
                                <a
                                    key={social.name}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={`Codiora Tech on ${social.name}`}
                                    className="px-3 py-1.5 rounded-full bg-white/5 hover:bg-lime-brand hover:text-forest border border-white/15 hover:border-lime-brand text-xs font-medium text-white/85 transition-colors"
                                >
                                    {social.name}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Link Columns */}
                    <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-3 gap-8 lg:pl-8">
                        <div>
                            <h2 className="font-heading text-xs font-bold uppercase tracking-[0.16em] text-lime-brand mb-4">
                                Services
                            </h2>
                            <ul className="space-y-3">
                                {FOOTER_COLUMNS.services.map((link) => (
                                    <li key={link.href}>
                                        <Link
                                            href={link.href}
                                            className="text-sm text-white/75 hover:text-white transition-colors"
                                        >
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div>
                            <h2 className="font-heading text-xs font-bold uppercase tracking-[0.16em] text-lime-brand mb-4">
                                Company
                            </h2>
                            <ul className="space-y-3">
                                {FOOTER_COLUMNS.company.map((link) => (
                                    <li key={link.href}>
                                        <Link
                                            href={link.href}
                                            className="text-sm text-white/75 hover:text-white transition-colors"
                                        >
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="col-span-2 sm:col-span-1">
                            <h2 className="font-heading text-xs font-bold uppercase tracking-[0.16em] text-lime-brand mb-4">
                                Selected Work
                            </h2>
                            <ul className="space-y-3">
                                {FOOTER_COLUMNS.projects.map((link) => (
                                    <li key={link.href}>
                                        <Link
                                            href={link.href}
                                            className="text-sm text-white/75 hover:text-white transition-colors"
                                        >
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Bottom Utility Bar */}
                <div className="pt-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/60">
                    <p>&copy; {year} {SITE_CONFIG.name}. All rights reserved.</p>
                    <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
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
