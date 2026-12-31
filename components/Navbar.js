import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react';
import BrandLogo from '@/components/ui/BrandLogo';
import Button from '@/components/ui/Button';
import { CORE_SERVICE_NAV, PRIMARY_NAV } from '@/lib/siteConfig';

export default function Navbar() {
    const router = useRouter();
    const [scrolled, setScrolled] = useState(false);
    const [servicesOpen, setServicesOpen] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
    const dropdownRef = useRef(null);
    const hoverOpenedAtRef = useRef(0);

    const isHeroOverlay = router.pathname === '/' && !scrolled;

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 24);
        };
        handleScroll();
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close menus on route change
    useEffect(() => {
        const handleRouteChange = () => {
            setServicesOpen(false);
            setMobileOpen(false);
            setMobileServicesOpen(false);
        };
        router.events.on('routeChangeStart', handleRouteChange);
        return () => router.events.off('routeChangeStart', handleRouteChange);
    }, [router.events]);

    // Close dropdown on outside click or Escape
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setServicesOpen(false);
            }
        };
        const handleKeyDown = (event) => {
            if (event.key === 'Escape') {
                setServicesOpen(false);
                setMobileOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        document.addEventListener('keydown', handleKeyDown);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, []);

    // Lock body scroll when mobile drawer is open
    useEffect(() => {
        if (typeof document === 'undefined') return;
        document.body.style.overflow = mobileOpen ? 'hidden' : '';
        return () => {
            document.body.style.overflow = '';
        };
    }, [mobileOpen]);

    const isActive = (href) => {
        if (href === '/') return router.pathname === '/';
        return router.pathname === href || router.pathname.startsWith(`${href}/`);
    };

    return (
        <>
            <header
                className={`fixed top-0 inset-x-0 z-50 h-20 transition-all duration-300 ${
                    isHeroOverlay
                        ? 'bg-transparent border-b border-transparent pt-2 sm:pt-3'
                        : scrolled
                        ? 'bg-white/95 backdrop-blur-md border-b border-line shadow-soft'
                        : 'bg-white/90 backdrop-blur-sm border-b border-line/60'
                }`}
            >
                <div className="max-w-7xl mx-auto h-full px-5 sm:px-8 lg:px-10 flex items-center justify-between gap-4">
                    {/* Brand Logo */}
                    <BrandLogo
                        variant={isHeroOverlay ? 'dark' : 'light'}
                        size="md"
                        priority
                        onClick={() => {
                            setServicesOpen(false);
                            setMobileOpen(false);
                        }}
                    />

                    {/* Desktop Navigation */}
                    <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-1">
                        {PRIMARY_NAV.map((item) => {
                            const active = isActive(item.href);

                            if (item.hasDropdown) {
                                return (
                                    <div
                                        key={item.label}
                                        ref={dropdownRef}
                                        className="relative"
                                        onMouseEnter={() => {
                                            hoverOpenedAtRef.current = Date.now();
                                            setServicesOpen(true);
                                        }}
                                        onMouseLeave={() => {
                                            hoverOpenedAtRef.current = 0;
                                            setServicesOpen(false);
                                        }}
                                    >
                                        <button
                                            type="button"
                                            aria-expanded={servicesOpen}
                                            aria-haspopup="menu"
                                            aria-controls="desktop-services-menu"
                                            onClick={() => {
                                                if (Date.now() - hoverOpenedAtRef.current < 350) {
                                                    hoverOpenedAtRef.current = 0;
                                                    setServicesOpen(true);
                                                    return;
                                                }
                                                setServicesOpen((prev) => !prev);
                                            }}
                                            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-[15px] transition-colors ${
                                                isHeroOverlay
                                                    ? active || servicesOpen
                                                        ? 'text-white bg-white/15 font-semibold'
                                                        : 'text-white/95 font-medium hover:text-white hover:bg-white/10'
                                                    : active || servicesOpen
                                                    ? 'text-forest bg-surface-muted font-semibold'
                                                    : 'text-ink-muted font-medium hover:text-forest hover:bg-surface-muted/70'
                                            }`}
                                        >
                                            <span>{item.label}</span>
                                            <ChevronDown
                                                className={`w-4 h-4 transition-transform duration-200 ${
                                                    servicesOpen ? 'rotate-180' : ''
                                                } ${isHeroOverlay ? 'text-white/85' : 'text-ink-muted'}`}
                                                aria-hidden="true"
                                            />
                                        </button>

                                        <AnimatePresence>
                                            {servicesOpen && (
                                                <motion.div
                                                    id="desktop-services-menu"
                                                    role="menu"
                                                    initial={{ opacity: 0, y: 8, scale: 0.98 }}
                                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                                    exit={{ opacity: 0, y: 8, scale: 0.98 }}
                                                    transition={{ duration: 0.18, ease: 'easeOut' }}
                                                    className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[520px] z-50"
                                                >
                                                    <div className="bg-white border border-line rounded-3xl shadow-elevated p-4">
                                                        <div className="grid grid-cols-2 gap-2">
                                                            {CORE_SERVICE_NAV.map((svc) => (
                                                                <Link
                                                                    key={svc.href}
                                                                    href={svc.href}
                                                                    role="menuitem"
                                                                    onClick={() => setServicesOpen(false)}
                                                                    className="group p-3.5 rounded-2xl hover:bg-canvas border border-transparent hover:border-line transition-all flex flex-col justify-between"
                                                                >
                                                                    <div>
                                                                        <div className="flex items-center justify-between mb-1.5">
                                                                            <span className="text-[11px] font-heading font-bold text-sage tracking-wider">
                                                                                {svc.number}
                                                                            </span>
                                                                            <ArrowRight
                                                                                className="w-3.5 h-3.5 text-ink-muted opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 group-hover:text-forest transition-all"
                                                                                aria-hidden="true"
                                                                            />
                                                                        </div>
                                                                        <div className="font-heading text-sm font-bold text-forest mb-1">
                                                                            {svc.name}
                                                                        </div>
                                                                        <p className="text-xs text-ink-muted leading-relaxed">
                                                                            {svc.shortDesc}
                                                                        </p>
                                                                    </div>
                                                                </Link>
                                                            ))}
                                                        </div>

                                                        <div className="mt-3 pt-3 border-t border-line px-2 flex items-center justify-between">
                                                            <Link
                                                                href="/services"
                                                                role="menuitem"
                                                                onClick={() => setServicesOpen(false)}
                                                                className="text-xs font-semibold text-forest hover:text-sage inline-flex items-center gap-1.5 transition-colors"
                                                            >
                                                                <span>View all services &amp; capabilities</span>
                                                                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                                                            </Link>
                                                            <Link
                                                                href="/process"
                                                                role="menuitem"
                                                                onClick={() => setServicesOpen(false)}
                                                                className="text-xs font-medium text-ink-muted hover:text-forest transition-colors"
                                                            >
                                                                How we work
                                                            </Link>
                                                        </div>
                                                    </div>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                );
                            }

                            return (
                                <Link
                                    key={item.label}
                                    href={item.href}
                                    aria-current={active ? 'page' : undefined}
                                    className={`px-4 py-2 rounded-full text-[15px] transition-colors ${
                                        isHeroOverlay
                                            ? active
                                                ? 'text-white bg-white/15 font-semibold'
                                                : 'text-white/95 font-medium hover:text-white hover:bg-white/10'
                                            : active
                                            ? 'text-forest bg-surface-muted font-semibold'
                                            : 'text-ink-muted font-medium hover:text-forest hover:bg-surface-muted/70'
                                    }`}
                                >
                                    {item.label}
                                </Link>
                            );
                        })}
                    </nav>

                    {/* Desktop CTA (Crisp white pill on Hero, dark forest pill on light header) */}
                    <div className="hidden lg:flex items-center gap-3 shrink-0">
                        <Button
                            href="/contact"
                            variant={isHeroOverlay ? 'white' : 'primary'}
                            size="md"
                            className="px-5 py-2.5 text-[14px]"
                        >
                            Get Started
                        </Button>
                    </div>

                    {/* Mobile Menu Pill (Truvista mobile top-right white Menu pill) */}
                    <div className="flex lg:hidden items-center gap-2">
                        <button
                            type="button"
                            onClick={() => setMobileOpen((prev) => !prev)}
                            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                            aria-expanded={mobileOpen}
                            aria-controls="mobile-navigation-drawer"
                            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold transition-colors shadow-soft ${
                                isHeroOverlay
                                    ? 'bg-white text-forest hover:bg-[#CDE6B5]'
                                    : 'bg-white border border-line text-forest hover:bg-surface-muted'
                            }`}
                        >
                            {mobileOpen ? (
                                <>
                                    <X className="w-4 h-4" aria-hidden="true" />
                                    <span>Close</span>
                                </>
                            ) : (
                                <>
                                    <Menu className="w-4 h-4" aria-hidden="true" />
                                    <span>Menu</span>
                                </>
                            )}
                        </button>
                    </div>
                </div>
            </header>

            {/* Mobile Navigation Drawer */}
            <AnimatePresence>
                {mobileOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            onClick={() => setMobileOpen(false)}
                            className="fixed inset-0 z-40 bg-forest/40 backdrop-blur-sm lg:hidden"
                            aria-hidden="true"
                        />
                        <motion.div
                            id="mobile-navigation-drawer"
                            role="dialog"
                            aria-modal="true"
                            aria-label="Mobile Navigation"
                            initial={{ x: '100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '100%' }}
                            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                            className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-sm bg-white border-l border-line shadow-elevated flex flex-col lg:hidden"
                        >
                            <div className="h-20 px-5 border-b border-line flex items-center justify-between shrink-0">
                                <BrandLogo variant="light" size="sm" onClick={() => setMobileOpen(false)} />
                                <button
                                    type="button"
                                    onClick={() => setMobileOpen(false)}
                                    aria-label="Close navigation menu"
                                    className="w-10 h-10 rounded-full bg-surface-muted border border-line flex items-center justify-center text-forest"
                                >
                                    <X className="w-5 h-5" aria-hidden="true" />
                                </button>
                            </div>

                            <div className="flex-1 overflow-y-auto px-5 py-6">
                                <nav aria-label="Mobile Primary Navigation" className="space-y-1">
                                    {PRIMARY_NAV.map((item) => {
                                        const active = isActive(item.href);

                                        if (item.hasDropdown) {
                                            return (
                                                <div key={item.label} className="rounded-2xl border border-transparent">
                                                    <button
                                                        type="button"
                                                        aria-expanded={mobileServicesOpen}
                                                        onClick={() => setMobileServicesOpen((prev) => !prev)}
                                                        className={`w-full flex items-center justify-between px-4 py-3 rounded-2xl text-base font-semibold transition-colors ${
                                                            active || mobileServicesOpen
                                                                ? 'bg-canvas text-forest'
                                                                : 'text-forest hover:bg-canvas'
                                                        }`}
                                                    >
                                                        <span>{item.label}</span>
                                                        <ChevronDown
                                                            className={`w-4 h-4 text-ink-muted transition-transform duration-200 ${
                                                                mobileServicesOpen ? 'rotate-180 text-forest' : ''
                                                            }`}
                                                            aria-hidden="true"
                                                        />
                                                    </button>

                                                    <AnimatePresence>
                                                        {mobileServicesOpen && (
                                                            <motion.div
                                                                initial={{ height: 0, opacity: 0 }}
                                                                animate={{ height: 'auto', opacity: 1 }}
                                                                exit={{ height: 0, opacity: 0 }}
                                                                transition={{ duration: 0.2 }}
                                                                className="overflow-hidden"
                                                            >
                                                                <div className="pl-4 pr-2 py-2 space-y-1">
                                                                    {CORE_SERVICE_NAV.map((svc) => (
                                                                        <Link
                                                                            key={svc.href}
                                                                            href={svc.href}
                                                                            onClick={() => setMobileOpen(false)}
                                                                            className="block px-3 py-2.5 rounded-xl text-sm font-medium text-ink-secondary hover:text-forest hover:bg-canvas transition-colors"
                                                                        >
                                                                            <span className="text-xs font-heading font-bold text-sage mr-2">
                                                                                {svc.number}
                                                                            </span>
                                                                            {svc.name}
                                                                        </Link>
                                                                    ))}
                                                                    <Link
                                                                        href="/services"
                                                                        onClick={() => setMobileOpen(false)}
                                                                        className="block px-3 py-2.5 rounded-xl text-xs font-semibold text-forest hover:bg-canvas transition-colors"
                                                                    >
                                                                        View all services →
                                                                    </Link>
                                                                </div>
                                                            </motion.div>
                                                        )}
                                                    </AnimatePresence>
                                                </div>
                                            );
                                        }

                                        return (
                                            <Link
                                                key={item.label}
                                                href={item.href}
                                                onClick={() => setMobileOpen(false)}
                                                className={`block px-4 py-3 rounded-2xl text-base font-semibold transition-colors ${
                                                    active
                                                        ? 'bg-[#E3EEDB] text-forest'
                                                        : 'text-forest hover:bg-canvas'
                                                }`}
                                            >
                                                {item.label}
                                            </Link>
                                        );
                                    })}
                                </nav>

                                <div className="mt-6 pt-6 border-t border-line">
                                    <p className="px-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-muted mb-2">
                                        Explore More
                                    </p>
                                    <div className="grid grid-cols-2 gap-1.5 px-2">
                                        {[
                                            { label: 'Process', href: '/process' },
                                            { label: 'Why Us', href: '/why-us' },
                                            { label: 'Careers', href: '/careers' },
                                            { label: 'FAQ', href: '/faq' },
                                        ].map((link) => (
                                            <Link
                                                key={link.href}
                                                href={link.href}
                                                onClick={() => setMobileOpen(false)}
                                                className="px-3 py-2 rounded-xl text-sm font-medium text-ink-muted hover:text-forest hover:bg-canvas transition-colors"
                                            >
                                                {link.label}
                                            </Link>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <div className="p-5 border-t border-line bg-canvas shrink-0">
                                <Button
                                    href="/contact"
                                    variant="lime"
                                    size="md"
                                    arrow
                                    onClick={() => setMobileOpen(false)}
                                    className="w-full"
                                >
                                    Start a Project
                                </Button>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    );
}
