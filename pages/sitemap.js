import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import SEO from '@/components/SEO';
import PageHeader from '@/components/ui/PageHeader';
import SectionHeader from '@/components/ui/SectionHeader';
import CtaSection from '@/components/ui/CtaSection';
import { StaggerContainer, StaggerItem } from '@/components/ui/MotionPrimitives';
import { portfolioProjects } from '@/lib/portfolio';
import { insightsList } from '@/lib/insights';
import { INTERNSHIP_TRACKS } from './internship';

const SITEMAP_SECTIONS = [
    {
        number: '01',
        title: 'Primary Pages',
        links: [
            { label: 'Home', href: '/' },
            { label: 'Services Overview', href: '/services' },
            { label: 'Case Studies', href: '/case-studies' },
            { label: 'About Codiora Tech', href: '/about' },
            { label: 'Development Process', href: '/process' },
            { label: 'Insights', href: '/blog' },
            { label: 'Contact', href: '/contact' },
        ],
    },
    {
        number: '02',
        title: 'Core & Specialized Services',
        links: [
            { label: '01. Product & Software Engineering', href: '/services/product-software-engineering' },
            { label: '02. AI & Machine Learning', href: '/services/ai-machine-learning' },
            { label: '03. Business Process Automation', href: '/services/business-process-automation' },
            { label: '04. Data & Cloud Infrastructure', href: '/services/data-cloud-infrastructure' },
            { label: 'Web & SaaS Development', href: '/services/web-saas-development' },
            { label: 'Mobile App Development', href: '/services/mobile-app-development' },
            { label: 'AI Integration', href: '/services/ai-integration' },
            { label: 'AI Agents', href: '/services/ai-agents' },
            { label: 'Business Automation', href: '/services/business-automation' },
            { label: 'Data Engineering', href: '/services/data-engineering' },
            { label: 'Cloud & DevOps', href: '/services/cloud-devops' },
            { label: 'API & System Integration', href: '/services/api-system-integration' },
        ],
    },
    {
        number: '03',
        title: 'Company & Resources',
        links: [
            { label: 'Why Codiora Tech', href: '/why-us' },
            { label: 'Our Standards', href: '/standards' },
            { label: 'NDA', href: '/nda' },
            { label: 'Engagement Models', href: '/pricing' },
            { label: 'Technology Expertise', href: '/expertise' },
            { label: 'Platform Architecture', href: '/platform' },
            { label: 'Technical Skills', href: '/skills' },
            { label: 'Team & Disciplines', href: '/team' },
            { label: 'Leadership', href: '/leadership' },
            { label: 'Our Story', href: '/history' },
            { label: 'Culture', href: '/culture' },
            { label: 'Testimonials', href: '/testimonials' },
            { label: 'Careers', href: '/careers' },
            { label: 'Internship Program', href: '/internship' },
            { label: 'CodeCamp', href: '/codecamp' },
            { label: 'Partners', href: '/partners' },
            { label: 'Partner Program', href: '/partner-program' },
            { label: 'FAQ', href: '/faq' },
        ],
    },
    {
        number: '04',
        title: 'Legal & Policies',
        links: [
            { label: 'NDA', href: '/nda' },
            { label: 'Privacy Policy', href: '/privacy-policy' },
            { label: 'Terms of Service', href: '/terms-conditions' },
            { label: 'Refund Policy', href: '/refund-policy' },
            { label: 'XML Sitemap', href: '/sitemap.xml' },
        ],
    },
];

export default function Sitemap() {
    return (
        <>
            <SEO
                title="Sitemap | Codiora Tech"
                description="Complete directory of pages, services, portfolio projects, insights, internship tracks, and legal policies on Codiora Tech."
                canonicalPath="/sitemap"
                breadcrumbs={[{ label: 'Sitemap', href: '/sitemap' }]}
            />

            <PageHeader
                eyebrow="Directory"
                title="Website Sitemap"
                description="Navigate directly to any service, portfolio case study, engineering article, company page, or policy across codioratech.com."
                breadcrumbs={[{ label: 'Sitemap', href: '/sitemap' }]}
                compact
            />

            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-[#FAFBF8]">
                <div className="max-w-7xl mx-auto space-y-14">
                    <div>
                        <SectionHeader
                            eyebrow="Site Index"
                            title="Core navigation & policies."
                            description="Structured directory of primary pages, service practices, company resources, and legal documentation."
                            className="mb-10 sm:mb-12"
                        />

                        <StaggerContainer
                            stagger={0.07}
                            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
                        >
                            {SITEMAP_SECTIONS.map((section) => (
                                <StaggerItem key={section.title} y={18}>
                                    <div className="h-full bg-white border border-line rounded-[24px] p-6 sm:p-7 shadow-soft">
                                        <div className="flex items-center justify-between gap-2 pb-4 mb-4 border-b border-line">
                                            <h3 className="font-heading text-lg font-medium tracking-[-0.02em] text-[#0D1410]">
                                                {section.title}
                                            </h3>
                                            <span className="font-heading text-xs font-bold text-sage">
                                                {section.number}
                                            </span>
                                        </div>
                                        <ul className="space-y-2.5">
                                            {section.links.map((link) => (
                                                <li key={`${section.title}-${link.href}`}>
                                                    <Link
                                                        href={link.href}
                                                        className="group inline-flex items-center gap-1.5 text-sm text-ink-muted hover:text-forest transition-colors"
                                                    >
                                                        <span>{link.label}</span>
                                                        <ArrowUpRight
                                                            className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 text-sage transition-all shrink-0"
                                                            aria-hidden="true"
                                                        />
                                                    </Link>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </StaggerItem>
                            ))}
                        </StaggerContainer>
                    </div>

                    {/* Dynamic Content Collections */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                        <div className="lg:col-span-6 bg-white border border-line rounded-[24px] p-6 sm:p-8 shadow-soft">
                            <div className="flex items-center justify-between gap-2 pb-4 mb-5 border-b border-line">
                                <h3 className="font-heading text-lg font-medium tracking-[-0.02em] text-[#0D1410]">
                                    Case Studies
                                </h3>
                                <span className="px-2.5 py-0.5 rounded-full bg-[#EEF4E9] text-forest text-xs font-semibold">
                                    {portfolioProjects.length}
                                </span>
                            </div>
                            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2.5">
                                {portfolioProjects.map((project) => (
                                    <li key={project.slug}>
                                        <Link
                                            href={`/case-studies/${project.slug}`}
                                            className="group inline-flex items-center gap-1.5 text-sm text-ink-muted hover:text-forest transition-colors"
                                        >
                                            <span>{project.title}</span>
                                            <ArrowUpRight
                                                className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 text-sage transition-opacity shrink-0"
                                                aria-hidden="true"
                                            />
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="lg:col-span-3 bg-white border border-line rounded-[24px] p-6 sm:p-7 shadow-soft">
                            <div className="flex items-center justify-between gap-2 pb-4 mb-5 border-b border-line">
                                <h3 className="font-heading text-lg font-medium tracking-[-0.02em] text-[#0D1410]">
                                    Insights
                                </h3>
                                <span className="px-2.5 py-0.5 rounded-full bg-[#EEF4E9] text-forest text-xs font-semibold">
                                    {insightsList.length}
                                </span>
                            </div>
                            <ul className="space-y-3">
                                {insightsList.map((article) => (
                                    <li key={article.slug}>
                                        <Link
                                            href={`/blog/${article.slug}`}
                                            className="text-sm text-ink-muted hover:text-forest transition-colors leading-snug block"
                                        >
                                            {article.title}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="lg:col-span-3 bg-white border border-line rounded-[24px] p-6 sm:p-7 shadow-soft">
                            <div className="flex items-center justify-between gap-2 pb-4 mb-5 border-b border-line">
                                <h3 className="font-heading text-lg font-medium tracking-[-0.02em] text-[#0D1410]">
                                    Internship Tracks
                                </h3>
                                <span className="px-2.5 py-0.5 rounded-full bg-[#EEF4E9] text-forest text-xs font-semibold">
                                    {INTERNSHIP_TRACKS.length}
                                </span>
                            </div>
                            <ul className="space-y-3">
                                {INTERNSHIP_TRACKS.map((track) => (
                                    <li key={track.slug}>
                                        <Link
                                            href={`/internship/${track.slug}`}
                                            className="text-sm text-ink-muted hover:text-forest transition-colors block"
                                        >
                                            {track.title}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            <CtaSection />
        </>
    );
}
