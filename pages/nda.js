import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
    ArrowRight,
    CheckCircle2,
    ChevronDown,
    Cpu,
    FileCheck2,
    KeyRound,
    Lock,
    Mail,
    Scale,
    ShieldCheck,
} from 'lucide-react';
import SEO from '@/components/SEO';
import PageHeader from '@/components/ui/PageHeader';
import SectionHeader from '@/components/ui/SectionHeader';
import Button from '@/components/ui/Button';
import CtaSection from '@/components/ui/CtaSection';
import { StaggerContainer, StaggerItem } from '@/components/ui/MotionPrimitives';
import { SITE_CONFIG } from '@/lib/siteConfig';

const NDA_HIGHLIGHTS = [
    {
        icon: ShieldCheck,
        value: 'Mutual',
        label: 'Two-Way Protection Before Discovery',
    },
    {
        icon: KeyRound,
        value: '100%',
        label: 'Client Source Code & IP Ownership',
    },
    {
        icon: Cpu,
        value: 'Zero',
        label: 'Client Data Used for AI Training',
    },
    {
        icon: FileCheck2,
        value: '1 Day',
        label: 'Standard NDA Review & Signing',
    },
];

const NDA_SECTIONS = [
    {
        id: 'purpose',
        number: '01',
        title: 'Purpose & Mutual Confidentiality Scope',
        summary:
            'Every software architecture review, AI prototype, or technical consultation can be protected by a binding Non-Disclosure Agreement before any proprietary information is shared.',
        points: [
            'Available as a Mutual NDA (protecting both your business and Codiora Tech) or a client-provided One-Way NDA.',
            'Executed prior to receiving source code repositories, product specifications, customer datasets, or pitch decks.',
            'Covers all spoken, written, digital, and repository communications exchanged during discovery, development, and support.',
        ],
    },
    {
        id: 'covered-information',
        number: '02',
        title: 'What Confidential Information Covers',
        summary:
            'Our confidentiality commitment protects every technical, operational, and commercial asset you share throughout the engagement lifecycle.',
        points: [
            'Source code, software architecture blueprints, API specifications, database schemas, and infrastructure configs.',
            'Proprietary AI prompts, retrieval corpora, evaluation datasets, fine-tuning records, and workflow logic.',
            'Business plans, roadmaps, pricing structures, customer lists, internal operational metrics, and trade secrets.',
            'Credentials, API tokens, staging URLs, and third-party vendor account details granted for engineering work.',
        ],
    },
    {
        id: 'exclusions',
        number: '03',
        title: 'Standard Legal Exclusions',
        summary:
            'Following standard international commercial NDA practice, confidentiality obligations do not restrict information that falls into clear legal exclusions.',
        points: [
            'Information that is or becomes publicly available through no breach or fault of the receiving party.',
            'Information already rightfully known or independently developed without referencing your confidential materials.',
            'Information rightfully received from a third party without confidentiality restrictions.',
            'Disclosures strictly required by law or court order, provided prompt advance notice is given where legally permitted.',
        ],
    },
    {
        id: 'ai-data-privacy',
        number: '04',
        title: 'AI Engineering, LLM & Dataset Privacy',
        summary:
            'Because Codiora Tech builds applied AI and automation systems, we enforce strict technical boundaries around how proprietary data interacts with language models.',
        points: [
            'We never feed client source code, confidential documents, or private datasets into public consumer AI tools that train on user inputs.',
            'Production LLM and RAG integrations use dedicated API keys under enterprise or zero-data-retention configurations whenever supported by the chosen provider.',
            'Sensitive personally identifiable information (PII) and credentials are scrubbed or isolated from prompt logs and evaluation fixtures.',
            'Clients retain full control over their vector databases, embeddings, document indexes, and prompt templates.',
        ],
    },
    {
        id: 'ip-ownership',
        number: '05',
        title: 'Intellectual Property & Source Code Ownership',
        summary:
            'Confidentiality goes hand in hand with clear ownership. You own what you commission.',
        points: [
            'All custom source code, UI components, API backends, documentation, and cloud scripts created for your project belong 100% to your organization under the signed engagement agreement.',
            'We build on open-source industry frameworks so your team never faces hidden proprietary lock-in.',
            'Your project name, visuals, or case study details are never published in our portfolio without explicit written permission.',
        ],
    },
    {
        id: 'security-access',
        number: '06',
        title: 'Internal Access Controls & Security Hygiene',
        summary:
            'Confidential materials are safeguarded operationally as well as legally across our engineering workflows.',
        points: [
            'Strict least-privilege, need-to-know access restricted solely to engineers actively assigned to your repository.',
            'Environment secrets, API keys, and cloud credentials are stored strictly in encrypted secret managers or isolated environment configurations, never hardcoded in Git.',
            'Separate development, staging, and production environments prevent accidental exposure of live customer records.',
            'Immediate credential rotation and repository access revocation upon project handover or request.',
        ],
    },
    {
        id: 'team-obligations',
        number: '07',
        title: 'Team Members & Authorized Personnel',
        summary:
            'Confidentiality extends uniformly across every individual who touches your project.',
        points: [
            'Every Codiora Tech engineer, designer, or authorized specialist assigned to an NDA engagement is bound by written confidentiality and IP assignment obligations.',
            'No confidential client materials are shared with outside third parties or unauthorized subcontractors without prior written client approval.',
        ],
    },
    {
        id: 'term-return',
        number: '08',
        title: 'Duration, Survival & Return or Destruction of Data',
        summary:
            'Your confidential materials remain protected even after discovery ends or a project concludes.',
        points: [
            'Standard confidentiality survival periods run 2 to 5 years post-engagement (or indefinitely for qualifying trade secrets), customizable in the signed agreement.',
            'Upon completion or written request, Codiora Tech promptly returns or permanently deletes all local repositories, temporary exports, staging dumps, and access keys.',
            'Written confirmation of deletion and access removal can be issued on request at handover.',
        ],
    },
];

const EXECUTION_STEPS = [
    {
        step: '01',
        title: 'Request Your NDA',
        desc: 'Check the Mutual NDA option on our Contact form or email contact@codioratech.com with your legal entity name and signer details.',
    },
    {
        step: '02',
        title: 'Review or Share Template',
        desc: 'Use Codiora Tech standard Mutual NDA or send your own legal counsel agreement for rapid review.',
    },
    {
        step: '03',
        title: 'Countersign & Start Discovery',
        desc: 'We execute digitally within one business day so you can share specs, repositories, and datasets with full confidence.',
    },
];

const NDA_FAQS = [
    {
        q: 'Can we sign an NDA before our very first discovery call?',
        a: 'Yes. Simply check the Mutual NDA box on our Contact page or email contact@codioratech.com. We can review and countersign before we discuss sensitive product architecture or view repositories.',
    },
    {
        q: 'Will Codiora Tech sign our company standard NDA template?',
        a: 'Yes. We regularly review and sign client-provided Mutual and One-Way NDAs as long as terms align with standard commercial confidentiality practices.',
    },
    {
        q: 'Do you list NDA-protected projects in your public portfolio?',
        a: 'Never without explicit written consent. Confidential client builds remain strictly private unless you specifically approve a public case study.',
    },
    {
        q: 'How do you protect proprietary data when building AI or RAG features?',
        a: 'We isolate client datasets in dedicated API and database environments, avoid training public models on client inputs, and keep prompt logs clean of secrets and unnecessary personal data.',
    },
];

export default function NdaPolicy() {
    const [openFaq, setOpenFaq] = useState(0);

    const ndaMailto = `mailto:${SITE_CONFIG.contact.email}?subject=${encodeURIComponent(
        'Mutual NDA Request - Codiora Tech'
    )}&body=${encodeURIComponent(
        'Hello Codiora Tech team,\n\nI would like to execute a Mutual NDA before sharing our project details.\n\nCompany / Legal Name:\nAuthorized Signer Name & Title:\nBrief Non-Confidential Topic:\n'
    )}`;

    return (
        <>
            <SEO
                title="NDA & Confidentiality Policy (A to Z) | Codiora Tech"
                description="Read Codiora Tech's complete A to Z Non-Disclosure Agreement (NDA), IP ownership, AI data privacy, and confidentiality practices for software and AI projects."
                canonicalPath="/nda"
                breadcrumbs={[{ label: 'NDA & Confidentiality', href: '/nda' }]}
                schemaData={{ faqItems: NDA_FAQS }}
            />

            <PageHeader
                eyebrow="Confidentiality & Legal"
                title="Mutual NDA & Confidentiality Framework (A to Z)."
                description="Your product ideas, source code, business data, and AI pipelines deserve clear legal and technical protection from the very first conversation. Here is everything you need to know about how Codiora Tech handles NDAs and confidentiality."
                breadcrumbs={[{ label: 'NDA & Confidentiality', href: '/nda' }]}
                actions={
                    <>
                        <Button href="/contact?nda=true" variant="primary" size="md" arrow>
                            Start Inquiry With NDA
                        </Button>
                        <Button href={ndaMailto} variant="secondary" size="md" external>
                            <span className="inline-flex items-center gap-2">
                                <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                                <span>Request Mutual NDA via Email</span>
                            </span>
                        </Button>
                    </>
                }
            />

            {/* 4 Key NDA Trust Highlights */}
            <section className="bg-white border-b border-line py-8 sm:py-10 px-5 sm:px-6 lg:px-8">
                <StaggerContainer
                    stagger={0.08}
                    className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 lg:divide-x divide-line"
                >
                    {NDA_HIGHLIGHTS.map((item, idx) => {
                        const Icon = item.icon;
                        return (
                            <StaggerItem
                                key={item.label}
                                y={14}
                                className={idx > 0 ? 'lg:pl-8' : ''}
                            >
                                <div className="flex items-center gap-3 mb-2">
                                    <span className="w-9 h-9 rounded-full bg-[#E5EFE0] text-forest flex items-center justify-center shrink-0">
                                        <Icon className="w-4 h-4" aria-hidden="true" />
                                    </span>
                                    <span className="font-heading text-2xl sm:text-3xl font-medium tracking-[-0.03em] text-[#0D1410]">
                                        {item.value}
                                    </span>
                                </div>
                                <p className="text-xs sm:text-sm text-ink-muted">{item.label}</p>
                            </StaggerItem>
                        );
                    })}
                </StaggerContainer>
            </section>

            {/* Full A-to-Z NDA Clauses With Sticky Table of Contents */}
            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-[#FAFBF8]">
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
                    {/* Sticky Contents Sidebar */}
                    <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
                        <div className="bg-white border border-line rounded-[24px] p-6 shadow-soft">
                            <h2 className="font-heading text-xs font-bold uppercase tracking-[0.14em] text-sage mb-4">
                                Complete NDA Index
                            </h2>
                            <nav aria-label="NDA policy sections">
                                <ol className="space-y-2.5">
                                    {NDA_SECTIONS.map((sec) => (
                                        <li key={sec.id}>
                                            <a
                                                href={`#${sec.id}`}
                                                className="flex items-start gap-2.5 text-xs sm:text-sm text-ink-muted hover:text-forest transition-colors leading-snug"
                                            >
                                                <span className="font-heading font-bold text-sage shrink-0">
                                                    {sec.number}
                                                </span>
                                                <span>{sec.title}</span>
                                            </a>
                                        </li>
                                    ))}
                                </ol>
                            </nav>
                        </div>

                        <div className="bg-[#17221B] text-white rounded-[24px] p-6 shadow-card space-y-4">
                            <div className="w-10 h-10 rounded-xl bg-white/10 text-lime-brand flex items-center justify-center">
                                <Lock className="w-5 h-5" aria-hidden="true" />
                            </div>
                            <h3 className="font-heading text-lg font-medium text-white">
                                Need a signed NDA today?
                            </h3>
                            <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
                                Send your company name and signer details or attach your own NDA template directly to{' '}
                                <span className="text-lime-brand font-semibold">
                                    {SITE_CONFIG.contact.email}
                                </span>
                                .
                            </p>
                            <Link
                                href="/contact?nda=true"
                                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-white hover:bg-[#D5E8C7] text-forest text-xs font-semibold transition-colors"
                            >
                                <span>Open Contact Form (NDA Checked)</span>
                                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                            </Link>
                        </div>
                    </aside>

                    {/* Main A-to-Z Clause Cards */}
                    <div className="lg:col-span-8 space-y-6">
                        {NDA_SECTIONS.map((sec) => (
                            <article
                                key={sec.id}
                                id={sec.id}
                                className="scroll-mt-28 bg-white border border-line rounded-[26px] p-7 sm:p-9 shadow-soft"
                            >
                                <div className="flex items-center gap-3 mb-3">
                                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#E3EEDB] text-forest font-heading text-xs font-bold shrink-0">
                                        {sec.number}
                                    </span>
                                    <h2 className="font-heading text-xl sm:text-2xl font-medium tracking-[-0.02em] text-[#0D1410]">
                                        {sec.title}
                                    </h2>
                                </div>

                                <p className="text-sm sm:text-base text-ink-secondary leading-relaxed mb-5">
                                    {sec.summary}
                                </p>

                                <ul className="space-y-3 bg-[#F9FAF8] border border-line rounded-2xl p-5">
                                    {sec.points.map((point) => (
                                        <li
                                            key={point}
                                            className="flex items-start gap-2.5 text-sm text-forest leading-relaxed"
                                        >
                                            <CheckCircle2
                                                className="w-4 h-4 text-sage shrink-0 mt-0.5"
                                                aria-hidden="true"
                                            />
                                            <span>{point}</span>
                                        </li>
                                    ))}
                                </ul>
                            </article>
                        ))}

                        {/* Governing Legal Note */}
                        <div className="rounded-[24px] bg-[#EEF4E9] border border-[#D4E3CC] p-6 sm:p-8 flex items-start gap-4">
                            <Scale className="w-5 h-5 text-forest shrink-0 mt-0.5" aria-hidden="true" />
                            <div className="text-xs sm:text-sm text-ink-secondary leading-relaxed space-y-2">
                                <p className="font-heading font-semibold text-forest">
                                    Important Legal Clarification
                                </p>
                                <p>
                                    This page outlines {SITE_CONFIG.name}&apos;s standard confidentiality and NDA practices for transparency before engagement. Formal legal enforceability for a specific project is governed by the written Mutual or One-Way Non-Disclosure Agreement signed by authorized representatives of both parties.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 3-Step Execution Flow */}
            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-white border-t border-line">
                <div className="max-w-7xl mx-auto">
                    <SectionHeader
                        eyebrow="Execution Flow"
                        title="How we execute a Mutual NDA in three simple steps."
                        description="No legal bottlenecks. We keep confidentiality quick, clear, and signed before discovery starts."
                        className="mb-12"
                    />

                    <StaggerContainer stagger={0.1} className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {EXECUTION_STEPS.map((item) => (
                            <StaggerItem key={item.step} y={18}>
                                <div className="h-full bg-[#F9FAF8] border border-line rounded-[24px] p-7">
                                    <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-forest text-lime-brand font-heading text-xs font-bold mb-5">
                                        {item.step}
                                    </span>
                                    <h3 className="font-heading text-xl font-medium text-[#0D1410] mb-2.5">
                                        {item.title}
                                    </h3>
                                    <p className="text-sm text-ink-muted leading-relaxed">
                                        {item.desc}
                                    </p>
                                </div>
                            </StaggerItem>
                        ))}
                    </StaggerContainer>
                </div>
            </section>

            {/* NDA FAQs */}
            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-[#FAFBF8] border-t border-line">
                <div className="max-w-4xl mx-auto">
                    <SectionHeader
                        eyebrow="NDA Questions"
                        title="Frequently asked questions about our NDA process."
                        description="Clear answers on templates, portfolio privacy, and AI dataset confidentiality."
                        className="mb-10 sm:mb-12"
                    />

                    <div className="divide-y divide-line border-t border-b border-line bg-white rounded-[24px] px-6 sm:px-8 shadow-soft">
                        {NDA_FAQS.map((item, idx) => {
                            const isOpen = openFaq === idx;
                            return (
                                <div key={item.q}>
                                    <button
                                        type="button"
                                        aria-expanded={isOpen}
                                        onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                                        className="w-full py-5 sm:py-6 flex items-center justify-between gap-4 text-left group"
                                    >
                                        <span className="font-heading text-base sm:text-lg font-medium text-[#0D1410] group-hover:text-sage transition-colors">
                                            {item.q}
                                        </span>
                                        <ChevronDown
                                            className={`w-4 h-4 text-[#0D1410] shrink-0 transition-transform duration-200 ${
                                                isOpen ? 'rotate-180' : ''
                                            }`}
                                            aria-hidden="true"
                                        />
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
                                                <p className="pb-6 text-sm sm:text-[15px] text-ink-muted leading-relaxed">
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
                eyebrow="Protected Discovery"
                title="Ready to Discuss Your Project Under Mutual NDA?"
                description="Start your inquiry with our NDA option pre-selected so your product specifications, architecture, and business goals stay protected from day one."
                primaryLabel="Start Protected Inquiry"
                primaryHref="/contact?nda=true"
            />
        </>
    );
}
