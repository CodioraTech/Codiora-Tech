import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck } from 'lucide-react';

export default function CookieConsent() {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        if (typeof window !== 'undefined') {
            const consent = localStorage.getItem('codiora_cookie_consent');
            if (!consent) {
                const timer = setTimeout(() => setVisible(true), 800);
                return () => clearTimeout(timer);
            }
        }
    }, []);

    const handleAccept = () => {
        localStorage.setItem('codiora_cookie_consent', 'accepted');
        setVisible(false);
        window.dispatchEvent(new Event('cookie_consent_updated'));
    };

    const handleDecline = () => {
        localStorage.setItem('codiora_cookie_consent', 'declined');
        setVisible(false);
        window.dispatchEvent(new Event('cookie_consent_updated'));
    };

    return (
        <AnimatePresence>
            {visible && (
                <motion.div
                    role="dialog"
                    aria-live="polite"
                    aria-label="Cookie consent banner"
                    initial={{ y: 40, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 40, opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeOut' }}
                    className="fixed bottom-5 left-5 right-5 sm:left-6 sm:right-auto sm:max-w-md z-50 p-5 sm:p-6 bg-forest text-white rounded-3xl shadow-elevated border border-forest-soft"
                >
                    <div className="flex items-start gap-3.5">
                        <div className="w-10 h-10 rounded-2xl bg-white/10 text-lime-brand flex items-center justify-center shrink-0">
                            <ShieldCheck className="w-5 h-5" aria-hidden="true" />
                        </div>
                        <div className="flex-1 min-w-0">
                            <h3 className="font-heading text-sm font-bold text-white mb-1">
                                Privacy &amp; Cookie Preferences
                            </h3>
                            <p className="text-xs text-white/75 leading-relaxed mb-4">
                                We only enable optional analytics (Google Tag Manager) with your consent. Essential functionality works without tracking. Review our{' '}
                                <Link
                                    href="/privacy-policy"
                                    className="text-lime-brand underline underline-offset-2 hover:text-white"
                                >
                                    Privacy Policy
                                </Link>
                                .
                            </p>
                            <div className="flex flex-wrap items-center gap-2.5">
                                <button
                                    type="button"
                                    onClick={handleAccept}
                                    className="px-4 py-2 bg-lime-brand hover:bg-lime-hover text-forest font-semibold text-xs rounded-full transition-colors"
                                >
                                    Accept All
                                </button>
                                <button
                                    type="button"
                                    onClick={handleDecline}
                                    className="px-4 py-2 bg-white/10 hover:bg-white/15 text-white font-medium text-xs rounded-full border border-white/15 transition-colors"
                                >
                                    Essential Only
                                </button>
                            </div>
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
