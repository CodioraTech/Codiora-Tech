/**
 * Single source of truth for verified Codiora Tech brand, navigation,
 * contact, and organization metadata.
 */

export const SITE_CONFIG = {
    name: 'Codiora Tech',
    legalName: 'Codiora Tech',
    domain: 'https://codioratech.com',
    tagline: 'Software Development & AI Engineering',
    description:
        'Codiora Tech is a software development and AI engineering company in Dhaka, Bangladesh building custom software platforms, AI-powered applications, business automation, and scalable cloud systems.',
    logoPath: '/images/logo/logo-light-bg.svg?v=2',
    logoDarkPath: '/images/logo/logo-dark-bg.svg?v=2',
    logoUrl: 'https://codioratech.com/images/logo/profile-dark.png',
    ogImage: '/images/logo/profile-dark.png',
    location: {
        short: 'Dhaka, Bangladesh',
        street: 'Gulshan Lake Drive Road',
        city: 'Dhaka',
        postalCode: '1212',
        country: 'Bangladesh',
        countryCode: 'BD',
        fullAddress: 'Gulshan Lake Drive Road, Dhaka 1212, Bangladesh',
        timezone: 'GMT+6 (Dhaka)',
        geo: {
            latitude: 23.8103,
            longitude: 90.4125,
        },
    },
    contact: {
        email: 'contact@codioratech.com',
        careersEmail: 'career@codioratech.com',
        partnersEmail: 'partners@codioratech.com',
        phoneDisplay: '+880 9611 317 892',
        phoneHref: 'tel:+8809611317892',
        whatsappDisplay: '+880 1772-445954',
        whatsappHref: 'https://wa.me/8801772445954',
    },
    socials: [
        {
            name: 'LinkedIn',
            href: 'https://www.linkedin.com/company/codioratech',
            handle: '@codioratech',
        },
        {
            name: 'X',
            href: 'https://x.com/codioratech',
            handle: '@codioratech',
        },
        {
            name: 'Facebook',
            href: 'https://www.facebook.com/codioratech',
            handle: 'codioratech',
        },
        {
            name: 'Crunchbase',
            href: 'https://www.crunchbase.com/organization/codiora-tech',
            handle: 'codiora-tech',
        },
        {
            name: 'WhatsApp',
            href: 'https://wa.me/8801772445954',
            handle: '+880 1772-445954',
        },
    ],
    founder: {
        name: 'Asif Mahamud Shaon',
        role: 'Founder & CEO',
        photo: '/images/founder/founder.webp',
        photoFallback: '/images/founder/founder.png',
        quote:
            'We started Codiora Tech with one practical goal: to engineer reliable software and intelligent systems that help businesses operate clearly, solve real technical problems, and scale sustainably.',
    },
};

export const CORE_SERVICE_NAV = [
    {
        number: '01',
        name: 'Software Development',
        shortDesc: 'Custom web platforms, SaaS systems, APIs, and enterprise backends.',
        href: '/services/software-development',
    },
    {
        number: '02',
        name: 'AI Engineering',
        shortDesc: 'LLM integration, RAG pipelines, intelligent assistants, and ML systems.',
        href: '/services/ai-engineering',
    },
    {
        number: '03',
        name: 'AI Automation',
        shortDesc: 'Intelligent agents, workflow automation, and operational data pipelines.',
        href: '/services/ai-automation',
    },
    {
        number: '04',
        name: 'Cloud Engineering',
        shortDesc: 'Cloud architecture, containerization, CI/CD, security, and scalability.',
        href: '/services/cloud-engineering',
    },
];

export const PRIMARY_NAV = [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/services', hasDropdown: true },
    { label: 'Case Studies', href: '/portfolio' },
    { label: 'About', href: '/about' },
    { label: 'Insights', href: '/blog' },
    { label: 'Contact', href: '/contact' },
];

export const FOOTER_COLUMNS = {
    services: [
        { label: 'Software Development', href: '/services/software-development' },
        { label: 'AI Engineering', href: '/services/ai-engineering' },
        { label: 'AI & Business Automation', href: '/services/ai-automation' },
        { label: 'Cloud Engineering', href: '/services/cloud-engineering' },
        { label: 'All Capabilities', href: '/services' },
    ],
    company: [
        { label: 'About Us', href: '/about' },
        { label: 'Development Process', href: '/process' },
        { label: 'Why Codiora Tech', href: '/why-us' },
        { label: 'Insights', href: '/blog' },
        { label: 'Careers', href: '/careers' },
        { label: 'FAQ', href: '/faq' },
    ],
    projects: [
        { label: 'All Case Studies', href: '/portfolio' },
        { label: 'MediBot AI', href: '/portfolio/medibot-ai' },
        { label: 'Explorer Nature', href: '/portfolio/explorer-nature' },
        { label: 'NeonMarket', href: '/portfolio/neonmarket' },
        { label: 'AutoSupport', href: '/portfolio/autosupport' },
        { label: 'SmartSync', href: '/portfolio/smartsync' },
    ],
    legal: [
        { label: 'Privacy Policy', href: '/privacy-policy' },
        { label: 'Terms of Service', href: '/terms-conditions' },
        { label: 'Refund Policy', href: '/refund-policy' },
        { label: 'Sitemap', href: '/sitemap' },
    ],
};
