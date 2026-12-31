import { useMemo, useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Search, ShieldCheck, X } from 'lucide-react';
import SEO from '@/components/SEO';
import PageHeader from '@/components/ui/PageHeader';
import SectionHeader from '@/components/ui/SectionHeader';
import Button from '@/components/ui/Button';
import CtaSection from '@/components/ui/CtaSection';

const FAQ_DATA = {
    General: [
        {
            q: 'What does Codiora Tech specialize in?',
            a: 'Codiora Tech is a software development and AI engineering company focused on custom web applications, SaaS platforms, LLM and RAG integration, AI business automation, product UI/UX systems, and scalable cloud engineering.',
        },
        {
            q: 'Where is Codiora Tech located, and do you work with international clients?',
            a: 'We are headquartered in Dhaka, Bangladesh (GMT+6) and collaborate seamlessly with clients across North America, Europe, the Middle East, and Asia-Pacific using overlapping call windows, concise written specifications, and live staging links.',
        },
        {
            q: 'How do we start a project inquiry, and how quickly do you respond?',
            a: 'Submit your project brief through our Contact page or email contact@codioratech.com. Every inquiry is reviewed directly by our engineering leadership (never routed through generic sales scripts), and we typically respond within one business day.',
        },
        {
            q: 'Do you work with early-stage startups as well as established businesses?',
            a: 'Yes. We help startups design and launch lean, scalable MVPs without technical debt, and we partner with established organizations to modernize legacy platforms, automate internal workflows, and integrate applied AI safely.',
        },
        {
            q: 'How do you communicate progress during active development?',
            a: 'Every engagement runs in transparent weekly or bi-weekly milestones. You get direct access to the engineers building your product, written weekly progress recaps, shared issue boards, and live staging previews you can test at any time.',
        },
    ],
    'Services & AI': [
        {
            q: 'Why choose custom software instead of off-the-shelf SaaS tools?',
            a: 'Off-the-shelf software works well for generic needs, but growing businesses often outgrow rigid templates, pay steep per-seat fees, or stitch together fragile spreadsheets. Custom software fits your exact workflows, integrates cleanly with existing APIs, and becomes an owned asset.',
        },
        {
            q: 'Does every AI project require training a custom model from scratch?',
            a: 'No. In most business cases, integrating leading foundation models (such as Gemini, OpenAI, or open-weight models) with Retrieval-Augmented Generation (RAG), strict schema validation, and domain guardrails delivers higher accuracy faster and at a fraction of the cost of training from scratch.',
        },
        {
            q: 'How do you keep our proprietary business data private when using AI?',
            a: 'We configure enterprise API endpoints with zero-data-retention policies where available, isolate client retrieval indexes, sanitize inputs before logging, and keep all credentials server-side so proprietary documents are never used to train public models.',
        },
        {
            q: 'Can you automate workflows across our existing CRM, ERP, email, or spreadsheets?',
            a: 'Yes. Our AI and Business Automation practice connects webhooks, REST APIs, databases, document parsers, and intelligent routing agents so repetitive manual coordination happens reliably with human approval checkpoints wherever judgment matters.',
        },
        {
            q: 'Can you audit, fix, or modernize an existing codebase?',
            a: 'Yes. We begin with a structured architecture, performance, and security audit of your existing repository and provide a clear incremental modernization roadmap without forcing unnecessary ground-up rewrites.',
        },
        {
            q: 'Do you handle UI/UX design as well as software engineering?',
            a: 'Yes. We map user journeys, wireframes, responsive design systems, and WCAG-conscious interfaces before coding, or collaborate smoothly with your existing Figma files and internal product designers.',
        },
    ],
    'Pricing & Timelines': [
        {
            q: 'How do you structure pricing and engagement models?',
            a: 'We offer three clear models: fixed-scope milestone projects (best when requirements are defined), monthly engineering sprint retainers (best for evolving SaaS products), and short paid discovery or technical audit engagements.',
        },
        {
            q: 'How long does it typically take to build an MVP or custom application?',
            a: 'Timelines depend on technical scope and integrations. Focused prototypes, AI automation pipelines, or landing platforms often take 3 to 6 weeks, while full multi-tenant SaaS products typically span 8 to 16 weeks delivered in testable milestones.',
        },
        {
            q: 'How are payments structured across a project?',
            a: 'Milestone engagements typically start with a kickoff deposit followed by stage-based milestone invoices tied to verified deliverables and staging reviews. All terms, deliverables, and currencies are agreed clearly in writing before work begins.',
        },
        {
            q: 'What happens if our priorities or features change mid-project?',
            a: 'We expect real businesses to learn as they see working software. When new ideas emerge mid-sprint, we document the scope delta, timeline impact, and cost impact clearly before shifting priorities so there are never surprise invoices.',
        },
        {
            q: 'What is your cancellation or refund policy?',
            a: 'We maintain a transparent, milestone-based refund and cancellation policy covering completed work versus unused milestone deposits. Full details are published openly on our Refund Policy page.',
        },
    ],
    'Security & NDA': [
        {
            q: 'Do you sign a Mutual NDA before reviewing confidential ideas or codebases?',
            a: 'Yes. We gladly execute our standard Mutual Non-Disclosure Agreement (or countersign your legal team’s NDA) before reviewing proprietary architectures, datasets, business logic, or repositories. Read our complete A-to-Z NDA Guide at /nda.',
        },
        {
            q: 'Who owns the source code, designs, and intellectual property?',
            a: 'You retain 100% ownership of all custom source code, Figma design systems, cloud infrastructure configurations, and documentation produced for your engagement upon agreed milestone completion, with zero licensing lock-in.',
        },
        {
            q: 'How do you safeguard AI features against prompt injection, hallucinations, or abuse?',
            a: 'We combine strict server-side schema validation, Redis-backed rate limiting, request payload caps, grounded RAG retrieval with citation rules, prompt-injection boundaries, and clean human escalation fallbacks.',
        },
        {
            q: 'How do you handle API keys, credentials, and application security?',
            a: 'All private credentials live exclusively in server-side environment variables and least-privilege secret vaults. We also enforce strict Content-Security-Policy headers, HSTS, input sanitization, and role-based access checks.',
        },
        {
            q: 'What happens to our confidential materials after a project concludes?',
            a: 'Upon handover and sign-off, all source code and cloud assets live inside accounts owned by your organization, and we revoke temporary engineering access and securely purge local copies on request.',
        },
    ],
    Technical: [
        {
            q: 'What core technologies does Codiora Tech build with?',
            a: 'Our primary production stack includes React, Next.js, TypeScript, Tailwind CSS, Node.js, NestJS, Express.js, Python, FastAPI, PostgreSQL, MongoDB, MySQL, Redis, Docker, AWS, and Vercel.',
        },
        {
            q: 'Where are applications deployed and hosted?',
            a: 'We deploy directly into cloud accounts owned by your organization, commonly Vercel or AWS for web frontends, containerized Docker workloads on AWS or cloud Linux servers for backends and AI workers, and managed PostgreSQL or Redis instances.',
        },
        {
            q: 'How do you test quality, mobile responsiveness, and accessibility?',
            a: 'We combine ESLint, clean production builds, automated Playwright smoke tests across viewports from 320px mobile to 1920px desktop, keyboard navigation reviews, and Axe WCAG 2.1 AA accessibility checks.',
        },
        {
            q: 'Do you build websites and web apps with Technical SEO in mind?',
            a: 'Yes. We engineer clean semantic HTML, unique canonical URLs, Open Graph metadata, XML sitemaps, valid JSON-LD structured data, optimized WebP imagery, and strong Core Web Vitals directly into the codebase.',
        },
        {
            q: 'Do you provide post-launch support, monitoring, and maintenance?',
            a: 'Yes. Every launch includes a structured stabilization handover, and clients can opt into ongoing monthly maintenance retainers covering dependency and security patches, cloud monitoring, backups, and feature iterations.',
        },
    ],
    'Careers & Partners': [
        {
            q: 'When do Codiora Tech Engineering Internship applications open?',
            a: 'Our 16-week paid Engineering Internship Program runs three scheduled cohorts every year with automatic annual application windows (Asia/Dhaka time): January Cohort (Nov 15 to Dec 25), May Cohort (Mar 20 to Apr 25), and September Cohort (Jul 20 to Aug 25).',
        },
        {
            q: 'How can I know if full-time engineering roles are currently open?',
            a: 'Live hiring status is always reflected accurately on our Careers page (/careers). When roles are open, full job descriptions and direct application channels appear automatically; when closed, role details stay locked until hiring resumes.',
        },
        {
            q: 'Do you partner with digital agencies or consultancies for white-label delivery?',
            a: 'Yes. Through our Partner Program (/partner-program), we collaborate with design studios, marketing agencies, and advisors under mutual NDA and strict non-solicitation commitments for full-stack and AI delivery.',
        },
        {
            q: 'What is Codiora CodeCamp?',
            a: 'CodeCamp (/codecamp) is our structured full-stack and applied AI engineering education and 1-on-1 mentorship initiative built around real Git pull requests, API architecture, and production capstone workflows.',
        },
    ],
};

const CATEGORIES = ['All', ...Object.keys(FAQ_DATA)];

export default function FAQ() {
    const [activeCategory, setActiveCategory] = useState('All');
    const [searchQuery, setSearchQuery] = useState('');
    const [openKey, setOpenKey] = useState('General-0');

    const allFaqs = useMemo(
        () =>
            Object.entries(FAQ_DATA).flatMap(([category, items]) =>
                items.map((item, idx) => ({
                    ...item,
                    category,
                    key: `${category}-${idx}`,
                }))
            ),
        []
    );

    const filteredFaqs = useMemo(() => {
        const q = searchQuery.trim().toLowerCase();
        return allFaqs.filter((item) => {
            const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
            if (!matchesCategory) return false;
            if (!q) return true;
            return (
                item.q.toLowerCase().includes(q) ||
                item.a.toLowerCase().includes(q) ||
                item.category.toLowerCase().includes(q)
            );
        });
    }, [allFaqs, activeCategory, searchQuery]);

    return (
        <>
            <SEO
                title="Frequently Asked Questions | Codiora Tech"
                description="Comprehensive answers to common questions about Codiora Tech software development, AI engineering, pricing, timelines, NDA protection, security, cloud architecture, and internships."
                canonicalPath="/faq"
                breadcrumbs={[{ label: 'FAQ', href: '/faq' }]}
                schemaData={{ faqItems: allFaqs.map(({ q, a }) => ({ q, a })) }}
            />

            <PageHeader
                eyebrow="FAQ"
                title="Frequently Asked Questions"
                description="Straightforward answers on how we scope projects, price engagements, engineer software and AI systems, protect intellectual property under Mutual NDA, and collaborate with teams."
                breadcrumbs={[{ label: 'FAQ', href: '/faq' }]}
                actions={
                    <>
                        <Button href="/contact" variant="primary" size="md" arrow>
                            Ask a Specific Question
                        </Button>
                        <Button href="/nda" variant="secondary" size="md">
                            Read Full NDA Guide
                        </Button>
                    </>
                }
            />

            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-[#FAFBF8]">
                <div className="max-w-5xl mx-auto">
                    <SectionHeader
                        eyebrow="Knowledge Base"
                        title="Clear answers before we start."
                        description={`Browse ${allFaqs.length} commonly asked questions by category or filter instantly by keyword.`}
                        className="mb-10 sm:mb-12"
                    />

                    {/* Search Input */}
                    <div className="relative mb-6">
                        <Search
                            className="w-4 h-4 text-ink-muted absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                            aria-hidden="true"
                        />
                        <input
                            type="search"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Search questions (e.g. NDA, pricing, RAG, internship, source code, timeline)..."
                            aria-label="Search frequently asked questions"
                            className="w-full bg-white border border-line rounded-full pl-11 pr-11 py-3.5 text-sm text-[#0D1410] placeholder:text-ink-muted focus:border-forest outline-none shadow-soft transition-colors"
                        />
                        {searchQuery && (
                            <button
                                type="button"
                                onClick={() => setSearchQuery('')}
                                aria-label="Clear FAQ search"
                                className="absolute right-3.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-[#F4F6F3] hover:bg-[#E7ECE5] text-ink-muted hover:text-forest flex items-center justify-center transition-colors"
                            >
                                <X className="w-3.5 h-3.5" aria-hidden="true" />
                            </button>
                        )}
                    </div>

                    {/* Category Tabs */}
                    <div
                        role="tablist"
                        aria-label="FAQ categories"
                        className="flex flex-wrap gap-2 mb-10"
                    >
                        {CATEGORIES.map((category) => {
                            const active = activeCategory === category;
                            const count =
                                category === 'All'
                                    ? allFaqs.length
                                    : FAQ_DATA[category].length;
                            return (
                                <button
                                    key={category}
                                    type="button"
                                    role="tab"
                                    aria-selected={active}
                                    onClick={() => {
                                        setActiveCategory(category);
                                        if (category !== 'All') {
                                            setOpenKey(`${category}-0`);
                                        }
                                    }}
                                    className={`inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-medium border transition-all ${
                                        active
                                            ? 'bg-forest text-white border-forest shadow-soft'
                                            : 'bg-white text-ink-muted border-line hover:border-forest/30 hover:text-forest'
                                    }`}
                                >
                                    <span>{category}</span>
                                    <span
                                        className={`text-[11px] px-2 py-0.5 rounded-full ${
                                            active
                                                ? 'bg-white/15 text-lime-brand'
                                                : 'bg-[#F4F6F3] text-ink-muted'
                                        }`}
                                    >
                                        {count}
                                    </span>
                                </button>
                            );
                        })}
                    </div>

                    {/* Accordion Results */}
                    {filteredFaqs.length === 0 ? (
                        <div className="bg-white border border-line rounded-[24px] p-10 text-center shadow-soft">
                            <h3 className="font-heading text-xl font-medium text-[#0D1410] mb-2">
                                No matching questions found
                            </h3>
                            <p className="text-sm text-ink-muted mb-5">
                                Try a broader keyword or reach out directly with your specific question.
                            </p>
                            <div className="flex flex-wrap justify-center gap-3">
                                <button
                                    type="button"
                                    onClick={() => {
                                        setSearchQuery('');
                                        setActiveCategory('All');
                                    }}
                                    className="px-6 py-2.5 rounded-full bg-[#D5E8C7] hover:bg-lime-brand text-forest text-xs sm:text-sm font-semibold transition-colors"
                                >
                                    Reset Filters
                                </button>
                                <Button href="/contact" variant="primary" size="sm" arrow>
                                    Contact Us
                                </Button>
                            </div>
                        </div>
                    ) : (
                        <div className="divide-y divide-line border border-line bg-white rounded-[26px] px-6 sm:px-9 shadow-soft">
                            {filteredFaqs.map((item) => {
                                const isOpen = openKey === item.key;
                                return (
                                    <div key={item.key}>
                                        <button
                                            type="button"
                                            aria-expanded={isOpen}
                                            onClick={() => setOpenKey(isOpen ? '' : item.key)}
                                            className="w-full py-5 sm:py-6 flex items-center justify-between gap-4 text-left group"
                                        >
                                            <div className="space-y-1 pr-2">
                                                {activeCategory === 'All' && (
                                                    <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.12em] text-sage">
                                                        {item.category}
                                                    </span>
                                                )}
                                                <span className="block font-heading text-base sm:text-lg font-medium tracking-[-0.015em] text-[#0D1410] group-hover:text-sage transition-colors">
                                                    {item.q}
                                                </span>
                                            </div>
                                            <span
                                                className={`w-8 h-8 rounded-full border flex items-center justify-center shrink-0 transition-all ${
                                                    isOpen
                                                        ? 'bg-forest border-forest text-lime-brand rotate-180'
                                                        : 'bg-[#F9FAF8] border-line text-forest'
                                                }`}
                                            >
                                                <ChevronDown className="w-4 h-4" aria-hidden="true" />
                                            </span>
                                        </button>

                                        <AnimatePresence initial={false}>
                                            {isOpen && (
                                                <motion.div
                                                    initial={{ height: 0, opacity: 0 }}
                                                    animate={{ height: 'auto', opacity: 1 }}
                                                    exit={{ height: 0, opacity: 0 }}
                                                    transition={{ duration: 0.2 }}
                                                    className="overflow-hidden"
                                                >
                                                    <p className="pb-6 text-sm sm:text-[15px] text-ink-muted leading-[1.72] pr-8">
                                                        {item.a}
                                                    </p>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                );
                            })}
                        </div>
                    )}

                    {/* Helpful Policy Shortcuts */}
                    <div className="mt-10 bg-white border border-line rounded-[24px] p-6 sm:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-5 shadow-soft">
                        <div className="flex items-start gap-3.5">
                            <div className="w-11 h-11 rounded-full bg-[#E5EFE0] text-forest flex items-center justify-center shrink-0">
                                <ShieldCheck className="w-5 h-5" aria-hidden="true" />
                            </div>
                            <div>
                                <h3 className="font-heading text-lg font-medium text-[#0D1410]">
                                    Looking for formal legal or engineering policies?
                                </h3>
                                <p className="text-sm text-ink-muted mt-0.5">
                                    Review our full{' '}
                                    <Link href="/nda" className="font-semibold text-forest underline underline-offset-2">
                                        Mutual NDA Guide
                                    </Link>
                                    ,{' '}
                                    <Link href="/standards" className="font-semibold text-forest underline underline-offset-2">
                                        Engineering Standards
                                    </Link>
                                    , or{' '}
                                    <Link href="/refund-policy" className="font-semibold text-forest underline underline-offset-2">
                                        Refund Policy
                                    </Link>
                                    .
                                </p>
                            </div>
                        </div>
                        <Button href="/contact" variant="lime" size="sm" arrow>
                            Talk to an Engineer
                        </Button>
                    </div>
                </div>
            </section>

            <CtaSection
                eyebrow="Still Have Questions?"
                title="Need a Direct Technical Answer for Your Project?"
                description="Send us your architecture, scope, or AI integration question and our engineers will respond directly."
                primaryLabel="Contact Us"
                primaryHref="/contact"
            />
        </>
    );
}
