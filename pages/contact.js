import { useState, useRef, useEffect } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { useRouter } from 'next/router';
import emailjs from '@emailjs/browser';
import {
    AlertCircle,
    ArrowRight,
    Check,
    CheckCircle2,
    Clock,
    Copy,
    FileCheck2,
    Loader2,
    Lock,
    Mail,
    MapPin,
    MessageSquare,
    Phone,
    Send,
    ShieldCheck,
} from 'lucide-react';
import SEO from '@/components/SEO';
import Button from '@/components/ui/Button';
import StaticWorldMap from '@/components/StaticWorldMap';
import { ScrollReveal } from '@/components/ui/MotionPrimitives';
import { SITE_CONFIG } from '@/lib/siteConfig';

const Globe3D = dynamic(() => import('@/components/Globe3D'), {
    ssr: false,
    loading: () => <StaticWorldMap />,
});

const PROJECT_TYPES = [
    'Software Development',
    'AI Engineering',
    'AI Automation',
    'Cloud Engineering',
    'Other',
];

const BUDGET_RANGES = [
    'Under $5,000',
    '$5,000 to $15,000',
    '$15,000 to $35,000',
    '$35,000+',
    'To be discussed during scoping',
];

const SERVICE_QUERY_MAP = {
    'software development': 'Software Development',
    'enterprise apps': 'Software Development',
    'full-stack enterprise applications': 'Software Development',
    'web architecture': 'Software Development',
    'web development': 'Software Development',
    'ai engineering': 'AI Engineering',
    'ai automation': 'AI Automation',
    'ai & business automation': 'AI Automation',
    'ai automation & intelligent agents': 'AI Automation',
    'data automation': 'AI Automation',
    'cloud engineering': 'Cloud Engineering',
    'devops & cloud': 'Cloud Engineering',
};

const HERO_PROMISES = [
    {
        icon: ShieldCheck,
        label: 'Mutual NDA Available Before Scoping',
    },
    {
        icon: Clock,
        label: 'Reviewed Directly by Engineers',
    },
    {
        icon: Lock,
        label: '100% Client Source Code & IP Ownership',
    },
];

export default function Contact() {
    const router = useRouter();
    const formRef = useRef(null);
    const mountTimestampRef = useRef(Date.now());

    const [status, setStatus] = useState('idle'); // idle | submitting | success | error
    const [errorMessage, setErrorMessage] = useState('');
    const [selectedProjectType, setSelectedProjectType] = useState('');
    const [requestNda, setRequestNda] = useState(false);
    const [copiedEmail, setCopiedEmail] = useState(false);
    const [isDesktop3DAllowed, setIsDesktop3DAllowed] = useState(false);

    useEffect(() => {
        if (typeof window === 'undefined') return;
        const isDesktop = window.innerWidth >= 1024;
        const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
        const saveData = Boolean(navigator.connection?.saveData);

        if (isDesktop && !prefersReducedMotion && !saveData) {
            if ('requestIdleCallback' in window) {
                const idleId = window.requestIdleCallback(() => setIsDesktop3DAllowed(true), {
                    timeout: 2200,
                });
                return () => window.cancelIdleCallback(idleId);
            }
            const timer = setTimeout(() => setIsDesktop3DAllowed(true), 1200);
            return () => clearTimeout(timer);
        }
    }, []);

    useEffect(() => {
        if (!router.isReady) return;
        if (router.query.service) {
            const raw = decodeURIComponent(String(router.query.service)).trim();
            const mapped = SERVICE_QUERY_MAP[raw.toLowerCase()];
            if (mapped) {
                setSelectedProjectType(mapped);
            } else if (PROJECT_TYPES.includes(raw)) {
                setSelectedProjectType(raw);
            }
        }
        if (router.query.nda === 'true' || router.query.nda === '1') {
            setRequestNda(true);
        }
    }, [router.isReady, router.query.service, router.query.nda]);

    const handleCopyEmail = () => {
        if (typeof navigator !== 'undefined' && navigator.clipboard) {
            navigator.clipboard.writeText(SITE_CONFIG.contact.email);
            setCopiedEmail(true);
            setTimeout(() => setCopiedEmail(false), 2500);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!formRef.current || status === 'submitting') return;

        const formData = new FormData(formRef.current);
        const fullName = String(formData.get('full_name') || '').trim();
        const email = String(formData.get('email') || '').trim();
        const company = String(formData.get('company') || '').trim();
        const phone = String(formData.get('phone') || '').trim();
        const projectType = String(formData.get('project_type') || '').trim();
        const budget = String(formData.get('budget') || '').trim();
        const message = String(formData.get('message') || '').trim();
        const ndaRequested = formData.get('nda_requested') === 'on' || requestNda;
        const honeypot = String(formData.get('website_check') || '').trim();

        // 1. Spam protection: honeypot field
        if (honeypot.length > 0) {
            setStatus('error');
            setErrorMessage(
                'Unable to submit inquiry. Please email us directly at contact@codioratech.com.'
            );
            return;
        }

        // 2. Spam protection: automated instant-submit check (< 1.5s)
        if (Date.now() - mountTimestampRef.current < 1500) {
            setStatus('error');
            setErrorMessage('Please review your project details before submitting.');
            return;
        }

        // 3. Field validation
        if (fullName.length < 2) {
            setStatus('error');
            setErrorMessage('Please enter your full name (at least 2 characters).');
            return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            setStatus('error');
            setErrorMessage('Please enter a valid work email address.');
            return;
        }

        if (!projectType) {
            setStatus('error');
            setErrorMessage('Please select a project type.');
            return;
        }

        if (message.length < 15) {
            setStatus('error');
            setErrorMessage(
                'Please share a bit more detail about your project (at least 15 characters).'
            );
            return;
        }

        if (message.length > 4000) {
            setStatus('error');
            setErrorMessage('Project details must be under 4,000 characters.');
            return;
        }

        // 4. Environment-driven EmailJS public configuration (no hardcoded credentials)
        const PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;
        const SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
        const TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;

        if (!PUBLIC_KEY || !SERVICE_ID || !TEMPLATE_ID) {
            setStatus('error');
            setErrorMessage(
                `Online inquiry delivery is temporarily unavailable. Please email us directly at ${SITE_CONFIG.contact.email}.`
            );
            return;
        }

        setStatus('submitting');
        setErrorMessage('');

        const formattedMessage = [
            company ? `Company: ${company}` : null,
            budget ? `Estimated Budget: ${budget}` : null,
            phone ? `Phone: ${phone}` : null,
            ndaRequested
                ? 'Mutual NDA Requested: Yes (Please provide Codiora Tech Mutual NDA prior to technical discovery)'
                : 'Mutual NDA Requested: Not requested at initial stage',
            '',
            message,
        ]
            .filter((line) => line !== null)
            .join('\n')
            .trim();

        const templateParams = {
            full_name: fullName,
            from_name: fullName,
            name: fullName,
            user_name: fullName,
            email,
            from_email: email,
            user_email: email,
            company: company || 'Not specified',
            phone: phone || 'Not provided',
            phone_number: phone || 'Not provided',
            project_type: projectType,
            service: projectType,
            budget: budget || 'Not specified',
            nda_requested: ndaRequested ? 'Yes' : 'No',
            message: formattedMessage,
            project_details: formattedMessage,
            details: formattedMessage,
        };

        try {
            await emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams, {
                publicKey: PUBLIC_KEY,
            });
            setStatus('success');
            formRef.current.reset();
            setSelectedProjectType('');
            setRequestNda(false);
        } catch (err) {
            console.error('EmailJS submission error:', err);
            setStatus('error');
            setErrorMessage(
                `We could not send your inquiry right now. Please try again or email ${SITE_CONFIG.contact.email} directly.`
            );
        }
    };

    return (
        <>
            <SEO
                title="Contact Us | Start a Project | Codiora Tech"
                description="Contact Codiora Tech in Dhaka, Bangladesh to discuss custom software development, AI engineering, business automation, cloud systems, or Mutual NDA scoping."
                canonicalPath="/contact"
                breadcrumbs={[{ label: 'Contact', href: '/contact' }]}
            />

            {/* ============================================================
                1. DISTINCT DARK-FOREST ARCHITECTURAL CONTACT HERO
            ============================================================ */}
            <section className="bg-white pt-24 sm:pt-28 pb-6 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    <div className="relative overflow-hidden rounded-[28px] sm:rounded-[34px] bg-[#17221B] text-white px-6 py-11 sm:px-11 sm:py-14 lg:px-14 lg:py-16 shadow-elevated">
                        {/* Subtle ambient sage-lime glow */}
                        <div
                            className="absolute -top-28 -right-24 w-96 h-96 rounded-full bg-[#B8E986]/12 blur-3xl pointer-events-none"
                            aria-hidden="true"
                        />
                        <div
                            className="absolute -bottom-28 left-1/3 w-80 h-80 rounded-full bg-[#7E9279]/15 blur-3xl pointer-events-none"
                            aria-hidden="true"
                        />

                        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                            {/* Left Hero Column */}
                            <ScrollReveal y={18} duration={0.55} className="lg:col-span-7">
                                <nav aria-label="Breadcrumb" className="mb-6 text-xs font-medium text-white/70">
                                    <ol className="flex items-center gap-2">
                                        <li>
                                            <Link href="/" className="hover:text-white transition-colors">
                                                Home
                                            </Link>
                                        </li>
                                        <li aria-hidden="true" className="text-white/40">
                                            /
                                        </li>
                                        <li className="text-lime-brand font-semibold" aria-current="page">
                                            Contact
                                        </li>
                                    </ol>
                                </nav>

                                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-semibold uppercase tracking-[0.14em] text-lime-brand mb-5">
                                    <span className="w-1.5 h-1.5 rounded-full bg-lime-brand" aria-hidden="true" />
                                    Start a Conversation
                                </span>

                                <h1 className="font-heading text-3xl sm:text-5xl lg:text-[3.5rem] font-medium tracking-[-0.03em] leading-[1.08] text-white">
                                    Let&apos;s build something dependable together.
                                </h1>

                                <p className="mt-5 text-sm sm:text-base lg:text-lg text-white/80 leading-relaxed max-w-2xl">
                                    Share your product goals, AI initiative, or technical roadmap. Every inquiry goes straight to our engineering leadership in Dhaka for a clear, honest response.
                                </p>

                                <div className="mt-8 pt-7 border-t border-white/15 grid grid-cols-1 sm:grid-cols-3 gap-4">
                                    {HERO_PROMISES.map((item) => {
                                        const Icon = item.icon;
                                        return (
                                            <div key={item.label} className="flex items-center gap-2.5 text-xs sm:text-[13px] text-white/90">
                                                <span className="w-8 h-8 rounded-full bg-white/10 text-lime-brand flex items-center justify-center shrink-0">
                                                    <Icon className="w-4 h-4" aria-hidden="true" />
                                                </span>
                                                <span className="leading-snug font-medium">{item.label}</span>
                                            </div>
                                        );
                                    })}
                                </div>
                            </ScrollReveal>

                            {/* Right Frosted Quick-Connect Panel */}
                            <ScrollReveal y={22} delay={0.08} className="lg:col-span-5">
                                <div className="rounded-[24px] bg-white/[0.06] border border-white/15 backdrop-blur-md p-6 sm:p-7 space-y-4">
                                    <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/10">
                                        <span className="text-xs font-semibold uppercase tracking-[0.14em] text-lime-brand">
                                            Direct Channels
                                        </span>
                                        <span className="text-xs text-white/70">
                                            {SITE_CONFIG.location.timezone}
                                        </span>
                                    </div>

                                    <div className="flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-white/[0.05] border border-white/10">
                                        <a
                                            href={`mailto:${SITE_CONFIG.contact.email}`}
                                            className="flex items-center gap-3 min-w-0 group"
                                        >
                                            <span className="w-9 h-9 rounded-xl bg-lime-brand/15 text-lime-brand flex items-center justify-center shrink-0">
                                                <Mail className="w-4 h-4" aria-hidden="true" />
                                            </span>
                                            <div className="min-w-0">
                                                <p className="text-[11px] text-white/65">Work Email</p>
                                                <p className="text-sm font-semibold text-white group-hover:text-lime-brand transition-colors truncate">
                                                    {SITE_CONFIG.contact.email}
                                                </p>
                                            </div>
                                        </a>
                                        <button
                                            type="button"
                                            onClick={handleCopyEmail}
                                            aria-label="Copy Codiora Tech contact email"
                                            className="px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-xs font-semibold text-white inline-flex items-center gap-1.5 transition-colors shrink-0"
                                        >
                                            {copiedEmail ? (
                                                <>
                                                    <Check className="w-3.5 h-3.5 text-lime-brand" aria-hidden="true" />
                                                    <span>Copied</span>
                                                </>
                                            ) : (
                                                <>
                                                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                                                    <span>Copy</span>
                                                </>
                                            )}
                                        </button>
                                    </div>

                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                        <a
                                            href={SITE_CONFIG.contact.phoneHref}
                                            className="flex items-center gap-3 p-3.5 rounded-2xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 transition-colors"
                                        >
                                            <span className="w-9 h-9 rounded-xl bg-white/10 text-lime-brand flex items-center justify-center shrink-0">
                                                <Phone className="w-4 h-4" aria-hidden="true" />
                                            </span>
                                            <div className="min-w-0">
                                                <p className="text-[11px] text-white/65">Phone</p>
                                                <p className="text-xs font-semibold text-white truncate">
                                                    {SITE_CONFIG.contact.phoneDisplay}
                                                </p>
                                            </div>
                                        </a>

                                        <a
                                            href={SITE_CONFIG.contact.whatsappHref}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-center gap-3 p-3.5 rounded-2xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 transition-colors"
                                        >
                                            <span className="w-9 h-9 rounded-xl bg-white/10 text-lime-brand flex items-center justify-center shrink-0">
                                                <MessageSquare className="w-4 h-4" aria-hidden="true" />
                                            </span>
                                            <div className="min-w-0">
                                                <p className="text-[11px] text-white/65">WhatsApp</p>
                                                <p className="text-xs font-semibold text-white truncate">
                                                    {SITE_CONFIG.contact.whatsappDisplay}
                                                </p>
                                            </div>
                                        </a>
                                    </div>

                                    <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-white/[0.04] border border-white/10">
                                        <span className="w-9 h-9 rounded-xl bg-white/10 text-lime-brand flex items-center justify-center shrink-0">
                                            <MapPin className="w-4 h-4" aria-hidden="true" />
                                        </span>
                                        <div>
                                            <p className="text-[11px] text-white/65">Office</p>
                                            <p className="text-xs sm:text-sm font-medium text-white/95 leading-snug">
                                                {SITE_CONFIG.location.fullAddress}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </ScrollReveal>
                        </div>
                    </div>
                </div>
            </section>

            {/* ============================================================
                2. MAIN CONTACT WORKSPACE: INQUIRY FORM + NDA & NEXT STEPS
            ============================================================ */}
            <section className="py-12 sm:py-20 px-4 sm:px-6 lg:px-8 bg-white">
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
                    {/* Left Column: Upgraded Project Brief Form */}
                    <div className="lg:col-span-7 bg-[#F9FAF8] border border-line rounded-[28px] p-6 sm:p-10 shadow-soft">
                        {status === 'success' ? (
                            <div
                                role="status"
                                aria-live="polite"
                                className="py-12 text-center max-w-md mx-auto"
                            >
                                <div className="w-16 h-16 rounded-full bg-[#E3EEDB] border border-[#CFE0C5] text-forest flex items-center justify-center mx-auto mb-6">
                                    <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
                                </div>
                                <h2 className="font-heading text-2xl sm:text-3xl font-medium text-[#0D1410] mb-3">
                                    Inquiry Received
                                </h2>
                                <p className="text-sm sm:text-base text-ink-muted leading-relaxed mb-8">
                                    Thank you for reaching out to Codiora Tech. An engineer from our team will review your project brief and follow up via email.
                                </p>
                                <Button
                                    type="button"
                                    variant="secondary"
                                    size="md"
                                    onClick={() => setStatus('idle')}
                                >
                                    Send Another Inquiry
                                </Button>
                            </div>
                        ) : (
                            <form ref={formRef} onSubmit={handleSubmit} noValidate className="space-y-6">
                                <div className="pb-5 border-b border-line flex flex-wrap items-end justify-between gap-3">
                                    <div>
                                        <span className="text-xs font-semibold uppercase tracking-[0.14em] text-sage">
                                            Project Brief
                                        </span>
                                        <h2 className="font-heading text-2xl sm:text-[1.75rem] font-medium tracking-[-0.02em] text-[#0D1410] mt-1">
                                            Tell us about your project
                                        </h2>
                                    </div>
                                    <p className="text-xs text-ink-muted">
                                        Fields marked <span className="text-forest font-semibold">*</span> are required.
                                    </p>
                                </div>

                                {/* Interactive Quick-Select Pills Synced With Project Type Select */}
                                <div>
                                    <p className="text-xs font-semibold uppercase tracking-[0.1em] text-forest mb-2.5">
                                        Quick Select Focus
                                    </p>
                                    <div className="flex flex-wrap gap-2">
                                        {PROJECT_TYPES.map((type) => {
                                            const active = selectedProjectType === type;
                                            return (
                                                <button
                                                    key={type}
                                                    type="button"
                                                    onClick={() => setSelectedProjectType(type)}
                                                    aria-pressed={active}
                                                    className={`px-3.5 py-2 rounded-full text-xs font-semibold border transition-all ${
                                                        active
                                                            ? 'bg-forest text-white border-forest shadow-sm'
                                                            : 'bg-white text-ink-muted border-line hover:border-forest/30 hover:text-forest'
                                                    }`}
                                                >
                                                    {type}
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                    <div>
                                        <label
                                            htmlFor="contact_full_name"
                                            className="block text-xs font-semibold uppercase tracking-[0.1em] text-forest mb-2"
                                        >
                                            Full Name <span aria-hidden="true">*</span>
                                        </label>
                                        <input
                                            id="contact_full_name"
                                            name="full_name"
                                            type="text"
                                            required
                                            autoComplete="name"
                                            placeholder="Your full name"
                                            className="w-full bg-white border border-line rounded-2xl px-4 py-3.5 text-sm text-forest placeholder:text-ink-muted/70 focus:border-forest outline-none transition-colors"
                                        />
                                    </div>

                                    <div>
                                        <label
                                            htmlFor="contact_email"
                                            className="block text-xs font-semibold uppercase tracking-[0.1em] text-forest mb-2"
                                        >
                                            Work Email <span aria-hidden="true">*</span>
                                        </label>
                                        <input
                                            id="contact_email"
                                            name="email"
                                            type="email"
                                            required
                                            autoComplete="email"
                                            placeholder="name@company.com"
                                            className="w-full bg-white border border-line rounded-2xl px-4 py-3.5 text-sm text-forest placeholder:text-ink-muted/70 focus:border-forest outline-none transition-colors"
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                    <div>
                                        <label
                                            htmlFor="contact_company"
                                            className="block text-xs font-semibold uppercase tracking-[0.1em] text-forest mb-2"
                                        >
                                            Company Name{' '}
                                            <span className="text-ink-muted font-normal normal-case">
                                                (optional)
                                            </span>
                                        </label>
                                        <input
                                            id="contact_company"
                                            name="company"
                                            type="text"
                                            autoComplete="organization"
                                            placeholder="Your organization"
                                            className="w-full bg-white border border-line rounded-2xl px-4 py-3.5 text-sm text-forest placeholder:text-ink-muted/70 focus:border-forest outline-none transition-colors"
                                        />
                                    </div>

                                    <div>
                                        <label
                                            htmlFor="contact_phone"
                                            className="block text-xs font-semibold uppercase tracking-[0.1em] text-forest mb-2"
                                        >
                                            Phone / WhatsApp{' '}
                                            <span className="text-ink-muted font-normal normal-case">
                                                (optional)
                                            </span>
                                        </label>
                                        <input
                                            id="contact_phone"
                                            name="phone"
                                            type="tel"
                                            autoComplete="tel"
                                            placeholder="+880 ..."
                                            className="w-full bg-white border border-line rounded-2xl px-4 py-3.5 text-sm text-forest placeholder:text-ink-muted/70 focus:border-forest outline-none transition-colors"
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                    <div>
                                        <label
                                            htmlFor="contact_project_type"
                                            className="block text-xs font-semibold uppercase tracking-[0.1em] text-forest mb-2"
                                        >
                                            Project Type <span aria-hidden="true">*</span>
                                        </label>
                                        <select
                                            id="contact_project_type"
                                            name="project_type"
                                            required
                                            value={selectedProjectType}
                                            onChange={(e) => setSelectedProjectType(e.target.value)}
                                            className="w-full bg-white border border-line rounded-2xl px-4 py-3.5 text-sm text-forest focus:border-forest outline-none transition-colors cursor-pointer"
                                        >
                                            <option value="">Select project type</option>
                                            {PROJECT_TYPES.map((type) => (
                                                <option key={type} value={type}>
                                                    {type}
                                                </option>
                                            ))}
                                        </select>
                                    </div>

                                    <div>
                                        <label
                                            htmlFor="contact_budget"
                                            className="block text-xs font-semibold uppercase tracking-[0.1em] text-forest mb-2"
                                        >
                                            Estimated Budget{' '}
                                            <span className="text-ink-muted font-normal normal-case">
                                                (optional)
                                            </span>
                                        </label>
                                        <select
                                            id="contact_budget"
                                            name="budget"
                                            defaultValue=""
                                            className="w-full bg-white border border-line rounded-2xl px-4 py-3.5 text-sm text-forest focus:border-forest outline-none transition-colors cursor-pointer"
                                        >
                                            <option value="">Select budget range</option>
                                            {BUDGET_RANGES.map((range) => (
                                                <option key={range} value={range}>
                                                    {range}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                </div>

                                <div>
                                    <label
                                        htmlFor="contact_message"
                                        className="block text-xs font-semibold uppercase tracking-[0.1em] text-forest mb-2"
                                    >
                                        Project Details <span aria-hidden="true">*</span>
                                    </label>
                                    <textarea
                                        id="contact_message"
                                        name="message"
                                        required
                                        rows={5}
                                        placeholder="Share your goals, key features, existing stack (if any), and preferred timeline..."
                                        className="w-full bg-white border border-line rounded-2xl px-4 py-3.5 text-sm text-forest placeholder:text-ink-muted/70 focus:border-forest outline-none transition-colors resize-y"
                                    />
                                </div>

                                {/* Interactive Mutual NDA Request Option */}
                                <div className="rounded-2xl bg-[#EEF4E9] border border-[#D4E3CC] p-4 sm:p-5">
                                    <label
                                        htmlFor="contact_nda_request"
                                        className="flex items-start gap-3 cursor-pointer"
                                    >
                                        <input
                                            id="contact_nda_request"
                                            name="nda_requested"
                                            type="checkbox"
                                            checked={requestNda}
                                            onChange={(e) => setRequestNda(e.target.checked)}
                                            className="mt-1 h-4 w-4 rounded border-forest/40 text-forest focus:ring-forest accent-[#17221B] shrink-0"
                                        />
                                        <span className="text-xs sm:text-sm text-forest leading-relaxed">
                                            <strong className="font-semibold block">
                                                Request a Mutual NDA before sharing sensitive specifications
                                            </strong>
                                            <span className="text-ink-muted">
                                                Check this box and we will send our standard Mutual Non-Disclosure Agreement (or countersign yours) before technical review.{' '}
                                                <Link
                                                    href="/nda"
                                                    className="font-semibold text-forest underline underline-offset-2 hover:text-sage transition-colors"
                                                >
                                                    Read full NDA policy (A to Z)
                                                </Link>
                                                .
                                            </span>
                                        </span>
                                    </label>
                                </div>

                                {/* Honeypot field for spam mitigation */}
                                <div className="sr-only" aria-hidden="true">
                                    <label htmlFor="website_check">Leave this field blank</label>
                                    <input
                                        id="website_check"
                                        name="website_check"
                                        type="text"
                                        tabIndex={-1}
                                        autoComplete="off"
                                    />
                                </div>

                                {status === 'error' && errorMessage && (
                                    <div
                                        role="alert"
                                        className="flex items-start gap-2.5 p-4 rounded-2xl bg-red-50 border border-red-200 text-red-800 text-sm"
                                    >
                                        <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                                        <span>{errorMessage}</span>
                                    </div>
                                )}

                                <div className="pt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                                    <p className="text-xs text-ink-muted inline-flex items-center gap-1.5">
                                        <ShieldCheck className="w-4 h-4 text-sage shrink-0" aria-hidden="true" />
                                        <span>Protected inquiry · Zero unsolicited sales lists.</span>
                                    </p>

                                    <button
                                        type="submit"
                                        disabled={status === 'submitting'}
                                        className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-forest hover:bg-sage text-white font-semibold text-sm transition-colors disabled:opacity-60 shrink-0 shadow-soft"
                                    >
                                        {status === 'submitting' ? (
                                            <>
                                                <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                                                <span>Sending Inquiry...</span>
                                            </>
                                        ) : (
                                            <>
                                                <span>Send Project Inquiry</span>
                                                <Send className="w-4 h-4" aria-hidden="true" />
                                            </>
                                        )}
                                    </button>
                                </div>
                            </form>
                        )}
                    </div>

                    {/* Right Column: NDA Protection Card, Onboarding Steps & Location Visual */}
                    <div className="lg:col-span-5 space-y-6">
                        {/* Dedicated NDA & Confidentiality Protection Card */}
                        <div className="rounded-[28px] bg-gradient-to-br from-[#EEF4E9] via-[#F6F9F3] to-[#E2EDD9] border border-[#D4E3CC] p-7 shadow-soft space-y-5">
                            <div className="flex items-start gap-3.5">
                                <div className="w-11 h-11 rounded-2xl bg-forest text-lime-brand flex items-center justify-center shrink-0">
                                    <FileCheck2 className="w-5 h-5" aria-hidden="true" />
                                </div>
                                <div>
                                    <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-sage">
                                        Confidentiality Guarantee
                                    </span>
                                    <h2 className="font-heading text-xl font-medium text-[#0D1410] mt-0.5">
                                        Mutual NDA Protection
                                    </h2>
                                </div>
                            </div>

                            <p className="text-sm text-ink-secondary leading-relaxed">
                                Protecting your product concept, source code, and proprietary datasets comes first. We sign Mutual NDAs prior to reviewing repositories, business logic, or AI training documents.
                            </p>

                            <ul className="space-y-2.5 text-xs sm:text-sm text-forest">
                                <li className="flex items-start gap-2.5">
                                    <CheckCircle2 className="w-4 h-4 text-sage shrink-0 mt-0.5" aria-hidden="true" />
                                    <span>Mutual protection for specs, source code, and business models</span>
                                </li>
                                <li className="flex items-start gap-2.5">
                                    <CheckCircle2 className="w-4 h-4 text-sage shrink-0 mt-0.5" aria-hidden="true" />
                                    <span>Zero client data ever used to train public AI models</span>
                                </li>
                                <li className="flex items-start gap-2.5">
                                    <CheckCircle2 className="w-4 h-4 text-sage shrink-0 mt-0.5" aria-hidden="true" />
                                    <span>Standard Codiora NDA or your legal team&apos;s template accepted</span>
                                </li>
                            </ul>

                            <div className="pt-2 flex flex-wrap items-center gap-3">
                                <Link
                                    href="/nda"
                                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-forest hover:bg-sage text-white text-xs font-semibold transition-colors"
                                >
                                    <span>Full NDA Policy (A to Z)</span>
                                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                                </Link>
                                <a
                                    href={`mailto:${SITE_CONFIG.contact.email}?subject=${encodeURIComponent(
                                        'Mutual NDA Request - Codiora Tech'
                                    )}`}
                                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white hover:bg-[#F9FAF8] border border-line text-xs font-semibold text-forest transition-colors"
                                >
                                    <span>Email NDA Desk</span>
                                </a>
                            </div>
                        </div>

                        {/* 3-Step Onboarding Rhythm */}
                        <div className="bg-white border border-line rounded-[28px] p-7 shadow-soft">
                            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-sage">
                                Next Steps
                            </span>
                            <h2 className="font-heading text-xl font-medium text-[#0D1410] mt-1 mb-5">
                                What happens after you reach out
                            </h2>
                            <ol className="space-y-4 text-sm text-ink-secondary">
                                <li className="flex items-start gap-3.5">
                                    <span className="font-heading text-xs font-bold text-forest bg-[#E3EEDB] w-7 h-7 rounded-full inline-flex items-center justify-center shrink-0 mt-0.5">
                                        01
                                    </span>
                                    <div>
                                        <p className="font-semibold text-[#0D1410]">Direct Engineering Review</p>
                                        <p className="text-xs sm:text-sm text-ink-muted mt-0.5 leading-relaxed">
                                            Our architects review your goals and, if checked, prepare your Mutual NDA immediately.
                                        </p>
                                    </div>
                                </li>
                                <li className="flex items-start gap-3.5">
                                    <span className="font-heading text-xs font-bold text-forest bg-[#E3EEDB] w-7 h-7 rounded-full inline-flex items-center justify-center shrink-0 mt-0.5">
                                        02
                                    </span>
                                    <div>
                                        <p className="font-semibold text-[#0D1410]">Focused Discovery Call</p>
                                        <p className="text-xs sm:text-sm text-ink-muted mt-0.5 leading-relaxed">
                                            We align on architecture, integrations, timelines, and risks with zero sales fluff.
                                        </p>
                                    </div>
                                </li>
                                <li className="flex items-start gap-3.5">
                                    <span className="font-heading text-xs font-bold text-forest bg-[#E3EEDB] w-7 h-7 rounded-full inline-flex items-center justify-center shrink-0 mt-0.5">
                                        03
                                    </span>
                                    <div>
                                        <p className="font-semibold text-[#0D1410]">Clear Technical Proposal</p>
                                        <p className="text-xs sm:text-sm text-ink-muted mt-0.5 leading-relaxed">
                                            You receive a milestone roadmap, recommended stack, and transparent delivery scope.
                                        </p>
                                    </div>
                                </li>
                            </ol>
                        </div>

                        {/* Interactive Location Visual (Desktop Globe3D / Lightweight Static Map Fallback) */}
                        <div className="relative h-60 rounded-[28px] overflow-hidden border border-line bg-forest shadow-soft">
                            <div className="absolute inset-0">
                                {isDesktop3DAllowed ? <Globe3D /> : <StaticWorldMap />}
                            </div>
                            <div className="absolute bottom-4 left-4 z-10 px-4 py-2.5 rounded-2xl bg-forest/90 backdrop-blur-md border border-white/15 text-white pointer-events-none">
                                <p className="text-[11px] font-semibold text-lime-brand uppercase tracking-wider">
                                    Dhaka, Bangladesh
                                </p>
                                <p className="text-xs text-white/85">Collaborating with teams globally</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
