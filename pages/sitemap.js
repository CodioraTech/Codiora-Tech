import Link from 'next/link';
import SEO from '@/components/SEO';
import PageHeader from '@/components/ui/PageHeader';
import { portfolioProjects } from '@/lib/portfolio';
import { insightsList } from '@/lib/insights';

const SITEMAP_SECTIONS = [
    {
        title: 'Primary Pages',
        links: [
            { label: 'Home', href: '/' },
            { label: 'Services Overview', href: '/services' },
            { label: 'Our Work', href: '/portfolio' },
            { label: 'About Codiora Tech', href: '/about' },
            { label: 'Development Process', href: '/process' },
            { label: 'Insights', href: '/blog' },
            { label: 'Contact', href: '/contact' },
        ],
    },
    {
        title: 'Core Services',
        links: [
            { label: '01. Software Development', href: '/services/software-development' },
            { label: '02. AI Engineering', href: '/services/ai-engineering' },
            { label: '03. AI & Business Automation', href: '/services/ai-automation' },
            { label: '04. Cloud Engineering', href: '/services/cloud-engineering' },
            { label: 'Enterprise Applications', href: '/services/enterprise-apps' },
            { label: 'Web Architecture', href: '/services/web-architecture' },
            { label: 'Data Automation Pipelines', href: '/services/web-scraping' },
            { label: 'DevOps & Cloud Operations', href: '/services/devops-cloud' },
            { label: 'Mobile Engineering', href: '/services/mobile-innovation' },
            { label: 'Product Design & UI/UX', href: '/services/immersive-ui-ux' },
            { label: 'Technical SEO & Performance', href: '/services/growth-marketing' },
        ],
    },
    {
        title: 'Company & Resources',
        links: [
            { label: 'Why Codiora Tech', href: '/why-us' },
            { label: 'Engagement Models', href: '/pricing' },
            { label: 'Technology Expertise', href: '/expertise' },
            { label: 'Platform Architecture', href: '/platform' },
            { label: 'Technical Skills', href: '/skills' },
            { label: 'Team & Disciplines', href: '/team' },
            { label: 'Leadership', href: '/leadership' },
            { label: 'Our Story', href: '/history' },
            { label: 'Culture', href: '/culture' },
            { label: 'Client Feedback', href: '/testimonials' },
            { label: 'Partners', href: '/partners' },
            { label: 'Partner Program', href: '/partner-program' },
            { label: 'Careers', href: '/careers' },
            { label: 'Internship Tracks', href: '/internship' },
            { label: 'CodeCamp', href: '/codecamp' },
            { label: 'FAQ', href: '/faq' },
        ],
    },
    {
        title: 'Legal',
        links: [
            { label: 'Privacy Policy', href: '/privacy-policy' },
            { label: 'Terms of Service', href: '/terms-conditions' },
            { label: 'Refund Policy', href: '/refund-policy' },
        ],
    },
];

export default function Sitemap() {
    return (
        <>
            <SEO
                title="Sitemap | Codiora Tech"
                description="Complete directory of pages, services, engineering showcases, insights, and legal policies on Codiora Tech."
                canonicalPath="/sitemap"
                breadcrumbs={[{ label: 'Sitemap', href: '/sitemap' }]}
            />

            <PageHeader
                eyebrow="Directory"
                title="Website Sitemap"
                description="Navigate directly to any service, showcase, article, company page, or policy across codioratech.com."
                breadcrumbs={[{ label: 'Sitemap', href: '/sitemap' }]}
                compact
            />

            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-canvas">
                <div className="max-w-7xl mx-auto space-y-12">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {SITEMAP_SECTIONS.map((section) => (
                            <div
                                key={section.title}
                                className="bg-white border border-line rounded-3xl p-7 shadow-soft"
                            >
                                <h2 className="font-heading text-lg font-bold text-forest pb-3 mb-4 border-b border-line">
                                    {section.title}
                                </h2>
                                <ul className="space-y-2.5">
                                    {section.links.map((link) => (
                                        <li key={link.href}>
                                            <Link
                                                href={link.href}
                                                className="text-sm text-ink-muted hover:text-forest transition-colors"
                                            >
                                                {link.label}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="bg-white border border-line rounded-3xl p-7 shadow-soft">
                            <h2 className="font-heading text-lg font-bold text-forest pb-3 mb-4 border-b border-line">
                                Engineering Showcases
                            </h2>
                            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                                {portfolioProjects.map((project) => (
                                    <li key={project.slug}>
                                        <Link
                                            href={`/portfolio/${project.slug}`}
                                            className="text-sm text-ink-muted hover:text-forest transition-colors"
                                        >
                                            {project.title}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="bg-white border border-line rounded-3xl p-7 shadow-soft">
                            <h2 className="font-heading text-lg font-bold text-forest pb-3 mb-4 border-b border-line">
                                Insights &amp; Articles
                            </h2>
                            <ul className="space-y-2.5">
                                {insightsList.map((article) => (
                                    <li key={article.slug}>
                                        <Link
                                            href={`/blog/${article.slug}`}
                                            className="text-sm text-ink-muted hover:text-forest transition-colors"
                                        >
                                            {article.title}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
