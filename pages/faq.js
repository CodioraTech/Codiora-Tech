import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import SEO from '@/components/SEO';
import PageHeader from '@/components/ui/PageHeader';
import CtaSection from '@/components/ui/CtaSection';

const FAQ_DATA = {
    General: [
        {
            q: 'What does Codiora Tech specialize in?',
            a: 'Codiora Tech is a software development and AI engineering company focused on custom web applications, SaaS platforms, LLM/RAG integration, AI business automation, and cloud engineering.',
        },
        {
            q: 'Where is Codiora Tech located, and do you work internationally?',
            a: 'We are based in Dhaka, Bangladesh (GMT+6) and collaborate with both local and international clients using overlapping call windows, written specs, and shared staging previews.',
        },
        {
            q: 'How do we start a project inquiry?',
            a: 'Submit your goals through our Contact page or email contact@codioratech.com. Our engineers review every inquiry directly and follow up to schedule a focused discovery conversation.',
        },
        {
            q: 'Do you sign NDAs before reviewing confidential ideas or codebases?',
            a: 'Yes. We are happy to sign a mutual non-disclosure agreement prior to reviewing sensitive product details, business processes, or repositories.',
        },
        {
            q: 'How can engineers or designers apply to join Codiora Tech?',
            a: 'Review open roles on our Careers page and send your portfolio, GitHub, and resume to career@codioratech.com.',
        },
    ],
    Services: [
        {
            q: 'Who owns the source code and intellectual property?',
            a: 'You own the custom source code, configurations, and technical documentation produced for your project per the agreed engagement terms.',
        },
        {
            q: 'Can you improve or modernize an existing codebase?',
            a: 'Yes. We start with a technical, architecture, and security review of your current application and outline an incremental modernization plan.',
        },
        {
            q: 'Does every AI project require training a custom model from scratch?',
            a: 'No. In many business cases, integrating existing foundation models with Retrieval-Augmented Generation (RAG), structured validation, and clear guardrails is faster and far more maintainable than custom model training.',
        },
        {
            q: 'How do you structure pricing and engagement models?',
            a: 'We offer milestone-based project engagements, ongoing engineering sprint retainers, and focused technical discovery/audit engagements tailored to your scope.',
        },
        {
            q: 'Do you provide post-launch support and maintenance?',
            a: 'Yes. We support post-launch stabilization, dependency and security updates, monitoring, and ongoing feature iterations as needed.',
        },
    ],
    Technical: [
        {
            q: 'What core technologies do you build with?',
            a: 'Our primary stack includes React, Next.js, TypeScript, Tailwind CSS, Node.js, NestJS, Express.js, Python, FastAPI, PostgreSQL, MongoDB, MySQL, Redis, Docker, AWS, and Vercel.',
        },
        {
            q: 'How do you safeguard AI features against inaccurate outputs or abuse?',
            a: 'We combine strict input validation, rate limiting (such as Upstash Redis), document grounding via RAG, structured schemas, prompt-injection defenses, and human-in-the-loop review paths where appropriate.',
        },
        {
            q: 'Where are applications deployed and hosted?',
            a: 'We deploy to your preferred cloud infrastructure, commonly Vercel for Next.js frontends and AWS or containerized Docker hosts for backend services and databases.',
        },
        {
            q: 'How do you handle security and accessibility?',
            a: 'We build with semantic HTML, keyboard accessibility, WCAG-conscious contrast, strict HTTP security headers, server-side validation, and environment-based secret management.',
        },
    ],
};

const CATEGORIES = Object.keys(FAQ_DATA);

export default function FAQ() {
    const [activeCategory, setActiveCategory] = useState('General');
    const [openKey, setOpenKey] = useState('General-0');

    const allFaqs = CATEGORIES.flatMap((cat) => FAQ_DATA[cat]);

    return (
        <>
            <SEO
                title="Frequently Asked Questions | Codiora Tech"
                description="Answers to common questions about Codiora Tech's software development, AI engineering, automation, cloud engineering, security, and delivery process."
                canonicalPath="/faq"
                breadcrumbs={[{ label: 'FAQ', href: '/faq' }]}
                schemaData={{ faqItems: allFaqs }}
            />

            <PageHeader
                eyebrow="FAQ"
                title="Frequently Asked Questions"
                description="Straightforward answers on how we scope projects, engineer software and AI systems, protect intellectual property, and work with teams."
                breadcrumbs={[{ label: 'FAQ', href: '/faq' }]}
            />

            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-canvas">
                <div className="max-w-4xl mx-auto">
                    {/* Category Tabs */}
                    <div
                        role="tablist"
                        aria-label="FAQ categories"
                        className="flex flex-wrap gap-2.5 mb-10"
                    >
                        {CATEGORIES.map((category) => {
                            const active = activeCategory === category;
                            return (
                                <button
                                    key={category}
                                    type="button"
                                    role="tab"
                                    aria-selected={active}
                                    onClick={() => {
                                        setActiveCategory(category);
                                        setOpenKey(`${category}-0`);
                                    }}
                                    className={`px-5 py-2.5 rounded-full text-sm font-semibold border transition-all ${
                                        active
                                            ? 'bg-forest text-white border-forest shadow-soft'
                                            : 'bg-white text-ink-muted border-line hover:border-forest/30 hover:text-forest'
                                    }`}
                                >
                                    {category}
                                </button>
                            );
                        })}
                    </div>

                    {/* Accordion */}
                    <div className="divide-y divide-line border border-line bg-white rounded-3xl px-6 sm:px-8 shadow-soft">
                        {FAQ_DATA[activeCategory].map((item, idx) => {
                            const key = `${activeCategory}-${idx}`;
                            const isOpen = openKey === key;
                            return (
                                <div key={key}>
                                    <button
                                        type="button"
                                        aria-expanded={isOpen}
                                        onClick={() => setOpenKey(isOpen ? '' : key)}
                                        className="w-full py-5 flex items-center justify-between gap-4 text-left"
                                    >
                                        <span className="font-heading text-base sm:text-lg font-bold text-forest">
                                            {item.q}
                                        </span>
                                        <span
                                            className={`w-8 h-8 rounded-full border flex items-center justify-center shrink-0 transition-all ${
                                                isOpen
                                                    ? 'bg-forest border-forest text-lime-brand rotate-180'
                                                    : 'bg-canvas border-line text-forest'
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
                                                <p className="pb-5 text-sm sm:text-[15px] text-ink-muted leading-relaxed pr-8">
                                                    {item.a}
                                                </p>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            <CtaSection
                title="Still have a specific question?"
                description="Send us a message with your technical or project question and we will get back to you directly."
                primaryLabel="Contact Us"
                primaryHref="/contact"
                secondaryLabel="View Services"
                secondaryHref="/services"
            />
        </>
    );
}
