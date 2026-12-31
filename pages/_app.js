import '@/styles/globals.css';
import Layout from '@/components/Layout';
import Head from 'next/head';
import Script from 'next/script';
import { ThemeProvider } from '@/context/ThemeContext';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { LazyMotion, MotionConfig, domAnimation } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Manrope, Inter } from 'next/font/google';
import CookieConsent from '@/components/CookieConsent';
import ErrorBoundary from '@/components/ErrorBoundary';
import { initErrorMonitoring } from '@/lib/errorMonitoring';
import { SITE_CONFIG } from '@/lib/siteConfig';

const manrope = Manrope({
    weight: ['500', '600', '700', '800'],
    subsets: ['latin'],
    display: 'swap',
    variable: '--font-manrope',
});

const inter = Inter({
    weight: ['400', '500', '600', '700'],
    subsets: ['latin'],
    display: 'swap',
    variable: '--font-inter',
});

const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.domain,
    logo: SITE_CONFIG.logoUrl,
    description: SITE_CONFIG.description,
    email: SITE_CONFIG.contact.email,
    telephone: '+8809611317892',
    address: {
        '@type': 'PostalAddress',
        streetAddress: SITE_CONFIG.location.street,
        addressLocality: SITE_CONFIG.location.city,
        postalCode: SITE_CONFIG.location.postalCode,
        addressCountry: SITE_CONFIG.location.countryCode,
    },
    contactPoint: [
        {
            '@type': 'ContactPoint',
            telephone: '+8809611317892',
            email: SITE_CONFIG.contact.email,
            contactType: 'customer service',
            availableLanguage: ['English', 'Bengali'],
        },
    ],
    sameAs: [
        'https://www.linkedin.com/company/codioratech',
        'https://x.com/codioratech',
        'https://www.facebook.com/codioratech',
    ],
};

const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.domain,
};

export default function App({ Component, pageProps }) {
    const [mounted, setMounted] = useState(false);
    const [hasConsent, setHasConsent] = useState(false);

    useEffect(() => {
        setMounted(true);
        initErrorMonitoring();
        if (typeof window !== 'undefined') {
            const syncConsent = () => {
                setHasConsent(localStorage.getItem('codiora_cookie_consent') === 'accepted');
            };
            syncConsent();
            window.addEventListener('cookie_consent_updated', syncConsent);
            return () => window.removeEventListener('cookie_consent_updated', syncConsent);
        }
    }, []);

    return (
        <ThemeProvider>
            {/* Google Tag Manager — strictly gated on explicit user cookie consent */}
            {hasConsent && (
                <Script
                    id="gtm-script"
                    strategy="afterInteractive"
                    dangerouslySetInnerHTML={{
                        __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-5WK3CP5W');`,
                    }}
                />
            )}

            <div className={`${manrope.variable} ${inter.variable} font-sans text-forest bg-canvas`}>
                <MotionConfig reducedMotion="user">
                    <Layout>
                        <Head>
                            <meta name="viewport" content="width=device-width, initial-scale=1" />
                            <script
                                type="application/ld+json"
                                dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema).replace(/</g, '\\u003c') }}
                            />
                            <script
                                type="application/ld+json"
                                dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema).replace(/</g, '\\u003c') }}
                            />
                        </Head>
                        <ErrorBoundary>
                            <LazyMotion features={domAnimation} strict={false}>
                                <Component {...pageProps} />
                            </LazyMotion>
                        </ErrorBoundary>
                        {mounted && <SpeedInsights />}
                        <CookieConsent />
                    </Layout>
                </MotionConfig>
            </div>
        </ThemeProvider>
    );
}
