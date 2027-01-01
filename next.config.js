/** @type {import('next').NextConfig} */
const nextConfig = {
    reactStrictMode: true,
    turbopack: {
        root: __dirname,
    },
    poweredByHeader: false, // Hide X-Powered-By: Next.js for security obscurity
    trailingSlash: false,
    productionBrowserSourceMaps: false,
    images: {
        formats: ['image/avif', 'image/webp'],
        minimumCacheTTL: 31536000,
    },
    async redirects() {
        return [
            {
                source: '/:path*',
                has: [
                    {
                        type: 'host',
                        value: 'www.codioratech.com',
                    },
                ],
                destination: 'https://codioratech.com/:path*',
                permanent: true,
            },
            {
                source: '/career',
                destination: '/careers',
                permanent: true,
            },
            {
                source: '/internships',
                destination: '/internship',
                permanent: true,
            },
            {
                source: '/service',
                destination: '/services',
                permanent: true,
            },
            {
                source: '/services/software-development',
                destination: '/services/product-software-engineering',
                permanent: true,
            },
            {
                source: '/services/software-development/:sub',
                destination: '/services/product-software-engineering',
                permanent: true,
            },
            {
                source: '/services/ai-engineering',
                destination: '/services/ai-machine-learning',
                permanent: true,
            },
            {
                source: '/services/ai-engineering/:sub',
                destination: '/services/ai-machine-learning',
                permanent: true,
            },
            {
                source: '/services/ai-automation',
                destination: '/services/business-process-automation',
                permanent: true,
            },
            {
                source: '/services/ai-automation/:sub',
                destination: '/services/business-process-automation',
                permanent: true,
            },
            {
                source: '/services/cloud-engineering',
                destination: '/services/data-cloud-infrastructure',
                permanent: true,
            },
            {
                source: '/services/cloud-engineering/:sub',
                destination: '/services/data-cloud-infrastructure',
                permanent: true,
            },
            {
                source: '/services/enterprise-apps',
                destination: '/services/web-saas-development',
                permanent: true,
            },
            {
                source: '/services/enterprise-apps/:sub',
                destination: '/services/web-saas-development',
                permanent: true,
            },
            {
                source: '/services/web-architecture',
                destination: '/services/web-saas-development',
                permanent: true,
            },
            {
                source: '/services/web-architecture/:sub',
                destination: '/services/web-saas-development',
                permanent: true,
            },
            {
                source: '/services/mobile-innovation',
                destination: '/services/mobile-app-development',
                permanent: true,
            },
            {
                source: '/services/mobile-innovation/:sub',
                destination: '/services/mobile-app-development',
                permanent: true,
            },
            {
                source: '/services/web-scraping',
                destination: '/services/data-engineering',
                permanent: true,
            },
            {
                source: '/services/web-scraping/:sub',
                destination: '/services/data-engineering',
                permanent: true,
            },
            {
                source: '/services/devops-cloud',
                destination: '/services/cloud-devops',
                permanent: true,
            },
            {
                source: '/services/devops-cloud/:sub',
                destination: '/services/cloud-devops',
                permanent: true,
            },
            {
                source: '/services/immersive-ui-ux',
                destination: '/services/product-software-engineering',
                permanent: true,
            },
            {
                source: '/services/immersive-ui-ux/:sub',
                destination: '/services/product-software-engineering',
                permanent: true,
            },
            {
                source: '/services/growth-marketing',
                destination: '/services/web-saas-development',
                permanent: true,
            },
            {
                source: '/services/growth-marketing/:sub',
                destination: '/services/web-saas-development',
                permanent: true,
            },
            {
                source: '/project',
                destination: '/case-studies',
                permanent: true,
            },
            {
                source: '/projects',
                destination: '/case-studies',
                permanent: true,
            },
            {
                source: '/portfolio',
                destination: '/case-studies',
                permanent: true,
            },
            {
                source: '/portfolio/:slug',
                destination: '/case-studies/:slug',
                permanent: true,
            },
            {
                source: '/insights',
                destination: '/blog',
                permanent: true,
            },
            {
                source: '/work',
                destination: '/case-studies',
                permanent: true,
            },
            {
                source: '/terms',
                destination: '/terms-conditions',
                permanent: true,
            },
            {
                source: '/privacy',
                destination: '/privacy-policy',
                permanent: true,
            },
        ];
    },
    async headers() {
        const cspHeader = `
            default-src 'self';
            script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://va.vercel-scripts.com;
            style-src 'self' 'unsafe-inline' https://fonts.googleapis.com;
            img-src 'self' data: https: blob:;
            font-src 'self' https://fonts.gstatic.com data:;
            connect-src 'self' https://www.google-analytics.com https://www.googletagmanager.com https://api.emailjs.com https://va.vercel-scripts.com;
            frame-src 'self';
            frame-ancestors 'self';
            object-src 'none';
            base-uri 'self';
            form-action 'self' https://api.emailjs.com;
        `.replace(/\s{2,}/g, ' ').trim();

        return [
            {
                source: '/:path*',
                headers: [
                    {
                        key: 'Content-Security-Policy',
                        value: cspHeader,
                    },
                    {
                        key: 'X-DNS-Prefetch-Control',
                        value: 'on',
                    },
                    {
                        key: 'Strict-Transport-Security',
                        value: 'max-age=63072000; includeSubDomains; preload',
                    },
                    {
                        key: 'X-XSS-Protection',
                        value: '0',
                    },
                    {
                        key: 'X-Frame-Options',
                        value: 'SAMEORIGIN',
                    },
                    {
                        key: 'X-Content-Type-Options',
                        value: 'nosniff',
                    },
                    {
                        key: 'Referrer-Policy',
                        value: 'strict-origin-when-cross-origin',
                    },
                    {
                        key: 'Permissions-Policy',
                        value: 'camera=(), microphone=(), geolocation=(), interest-cohort=()',
                    },
                ],
            },
            {
                source: '/images/:path*',
                headers: [
                    {
                        key: 'Cache-Control',
                        value: 'public, max-age=31536000, immutable'
                    }
                ]
            }
        ];
    },
    experimental: {
        agentUpgrade: 'security',
        optimizePackageImports: ['framer-motion', 'lucide-react']
    }
};

const withBundleAnalyzer = require('@next/bundle-analyzer')({
    enabled: process.env.ANALYZE === 'true',
});

module.exports = withBundleAnalyzer(nextConfig);

