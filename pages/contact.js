import { useState, useRef, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { useRouter } from 'next/router';
import emailjs from '@emailjs/browser';
import {
    AlertCircle,
    CheckCircle2,
    Loader2,
    Mail,
    MapPin,
    MessageSquare,
    Phone,
    Send,
    ShieldCheck,
} from 'lucide-react';
import SEO from '@/components/SEO';
import PageHeader from '@/components/ui/PageHeader';
import Button from '@/components/ui/Button';
import StaticWorldMap from '@/components/StaticWorldMap';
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
    '$5,000 – $15,000',
    '$15,000 – $35,000',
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

export default function Contact() {
    const router = useRouter();
    const formRef = useRef(null);
    const mountTimestampRef = useRef(Date.now());

    const [status, setStatus] = useState('idle'); // idle | submitting | success | error
    const [errorMessage, setErrorMessage] = useState('');
    const [selectedProjectType, setSelectedProjectType] = useState('');
    const [isDesktop3DAllowed, setIsDesktop3DAllowed] = useState(false);

    useEffect(() => {
        if (typeof window === 'undefined') return;
        const isDesktop = window.innerWidth >= 1024;
        const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
        const saveData = Boolean(navigator.connection?.saveData);

        if (isDesktop && !prefersReducedMotion && !saveData) {
            if ('requestIdleCallback' in window) {
                const idleId = window.requestIdleCallback(() => setIsDesktop3DAllowed(true), { timeout: 2200 });
                return () => window.cancelIdleCallback(idleId);
            }
            const timer = setTimeout(() => setIsDesktop3DAllowed(true), 1200);
            return () => clearTimeout(timer);
        }
    }, []);

    useEffect(() => {
        if (router.isReady && router.query.service) {
            const raw = decodeURIComponent(String(router.query.service)).trim();
            const mapped = SERVICE_QUERY_MAP[raw.toLowerCase()];
            if (mapped) {
                setSelectedProjectType(mapped);
            } else if (PROJECT_TYPES.includes(raw)) {
                setSelectedProjectType(raw);
            }
        }
    }, [router.isReady, router.query.service]);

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
        const honeypot = String(formData.get('website_check') || '').trim();

        // 1. Spam protection: honeypot field
        if (honeypot.length > 0) {
            setStatus('error');
            setErrorMessage('Unable to submit inquiry. Please email us directly at contact@codioratech.com.');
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
            setErrorMessage('Please share a bit more detail about your project (at least 15 characters).');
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
                description="Contact Codiora Tech in Dhaka, Bangladesh to discuss custom software development, AI engineering, business automation, or cloud engineering projects."
                canonicalPath="/contact"
                breadcrumbs={[{ label: 'Contact', href: '/contact' }]}
            />

            <PageHeader
                eyebrow="Contact"
                title="Let's discuss what you want to build."
                description="Tell us about your software product, AI initiative, or operational workflow. Our engineering team reviews every inquiry directly and responds with clear next steps."
                breadcrumbs={[{ label: 'Contact', href: '/contact' }]}
            />

            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-canvas">
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
                    {/* Left Column: Project Inquiry Form */}
                    <div className="lg:col-span-7 bg-white border border-line rounded-3xl p-7 sm:p-10 shadow-card">
                        {status === 'success' ? (
                            <div
                                role="status"
                                aria-live="polite"
                                className="py-10 text-center max-w-md mx-auto"
                            >
                                <div className="w-16 h-16 rounded-full bg-lime-soft border border-lime-border text-forest flex items-center justify-center mx-auto mb-6">
                                    <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
                                </div>
                                <h2 className="font-heading text-2xl sm:text-3xl font-bold text-forest mb-3">
                                    Inquiry Received
                                </h2>
                                <p className="text-sm sm:text-base text-ink-muted leading-relaxed mb-8">
                                    Thank you for reaching out to Codiora Tech. An engineer from our team will review your message and follow up via email.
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
                                <div className="pb-4 border-b border-line">
                                    <h2 className="font-heading text-2xl font-bold text-forest">
                                        Project Inquiry Form
                                    </h2>
                                    <p className="text-sm text-ink-muted mt-1">
                                        Fields marked with <span className="text-forest font-semibold">*</span> are required.
                                    </p>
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
                                            className="w-full bg-canvas border border-line rounded-2xl px-4 py-3.5 text-sm text-forest placeholder:text-ink-muted/70 focus:bg-white focus:border-forest outline-none transition-colors"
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
                                            className="w-full bg-canvas border border-line rounded-2xl px-4 py-3.5 text-sm text-forest placeholder:text-ink-muted/70 focus:bg-white focus:border-forest outline-none transition-colors"
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                    <div>
                                        <label
                                            htmlFor="contact_company"
                                            className="block text-xs font-semibold uppercase tracking-[0.1em] text-forest mb-2"
                                        >
                                            Company Name <span className="text-ink-muted font-normal normal-case">(optional)</span>
                                        </label>
                                        <input
                                            id="contact_company"
                                            name="company"
                                            type="text"
                                            autoComplete="organization"
                                            placeholder="Your organization"
                                            className="w-full bg-canvas border border-line rounded-2xl px-4 py-3.5 text-sm text-forest placeholder:text-ink-muted/70 focus:bg-white focus:border-forest outline-none transition-colors"
                                        />
                                    </div>

                                    <div>
                                        <label
                                            htmlFor="contact_phone"
                                            className="block text-xs font-semibold uppercase tracking-[0.1em] text-forest mb-2"
                                        >
                                            Phone / WhatsApp <span className="text-ink-muted font-normal normal-case">(optional)</span>
                                        </label>
                                        <input
                                            id="contact_phone"
                                            name="phone"
                                            type="tel"
                                            autoComplete="tel"
                                            placeholder="+880 ..."
                                            className="w-full bg-canvas border border-line rounded-2xl px-4 py-3.5 text-sm text-forest placeholder:text-ink-muted/70 focus:bg-white focus:border-forest outline-none transition-colors"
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
                                            className="w-full bg-canvas border border-line rounded-2xl px-4 py-3.5 text-sm text-forest focus:bg-white focus:border-forest outline-none transition-colors cursor-pointer"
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
                                            Estimated Budget <span className="text-ink-muted font-normal normal-case">(optional)</span>
                                        </label>
                                        <select
                                            id="contact_budget"
                                            name="budget"
                                            defaultValue=""
                                            className="w-full bg-canvas border border-line rounded-2xl px-4 py-3.5 text-sm text-forest focus:bg-white focus:border-forest outline-none transition-colors cursor-pointer"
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
                                        className="w-full bg-canvas border border-line rounded-2xl px-4 py-3.5 text-sm text-forest placeholder:text-ink-muted/70 focus:bg-white focus:border-forest outline-none transition-colors resize-y"
                                    />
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
                                        <span>NDA available prior to sharing sensitive specifications.</span>
                                    </p>

                                    <button
                                        type="submit"
                                        disabled={status === 'submitting'}
                                        className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-forest hover:bg-forest-muted text-white font-semibold text-sm transition-colors disabled:opacity-60 shrink-0"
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

                    {/* Right Column: Contact Details, Process Expectations & Globe/Map */}
                    <div className="lg:col-span-5 space-y-6">
                        {/* Direct Contact Details */}
                        <div className="bg-white border border-line rounded-3xl p-7 shadow-soft space-y-5">
                            <h2 className="font-heading text-xl font-bold text-forest">
                                Direct Channels
                            </h2>

                            <div className="space-y-4">
                                <a
                                    href={`mailto:${SITE_CONFIG.contact.email}`}
                                    className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-canvas border border-line hover:border-forest/25 transition-colors"
                                >
                                    <div className="w-10 h-10 rounded-xl bg-white border border-line text-forest flex items-center justify-center shrink-0">
                                        <Mail className="w-4 h-4" aria-hidden="true" />
                                    </div>
                                    <div className="min-w-0">
                                        <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                                            Email
                                        </p>
                                        <p className="text-sm font-semibold text-forest truncate">
                                            {SITE_CONFIG.contact.email}
                                        </p>
                                    </div>
                                </a>

                                <a
                                    href={SITE_CONFIG.contact.phoneHref}
                                    className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-canvas border border-line hover:border-forest/25 transition-colors"
                                >
                                    <div className="w-10 h-10 rounded-xl bg-white border border-line text-forest flex items-center justify-center shrink-0">
                                        <Phone className="w-4 h-4" aria-hidden="true" />
                                    </div>
                                    <div>
                                        <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                                            Phone
                                        </p>
                                        <p className="text-sm font-semibold text-forest">
                                            {SITE_CONFIG.contact.phoneDisplay}
                                        </p>
                                    </div>
                                </a>

                                <a
                                    href={SITE_CONFIG.contact.whatsappHref}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-canvas border border-line hover:border-forest/25 transition-colors"
                                >
                                    <div className="w-10 h-10 rounded-xl bg-white border border-line text-forest flex items-center justify-center shrink-0">
                                        <MessageSquare className="w-4 h-4" aria-hidden="true" />
                                    </div>
                                    <div>
                                        <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                                            WhatsApp
                                        </p>
                                        <p className="text-sm font-semibold text-forest">
                                            {SITE_CONFIG.contact.whatsappDisplay}
                                        </p>
                                    </div>
                                </a>

                                <div className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-canvas border border-line">
                                    <div className="w-10 h-10 rounded-xl bg-white border border-line text-forest flex items-center justify-center shrink-0">
                                        <MapPin className="w-4 h-4" aria-hidden="true" />
                                    </div>
                                    <div>
                                        <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                                            Location
                                        </p>
                                        <p className="text-sm font-semibold text-forest">
                                            {SITE_CONFIG.location.fullAddress}
                                        </p>
                                        <p className="text-xs text-ink-muted mt-0.5">
                                            {SITE_CONFIG.location.timezone}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* What Happens Next */}
                        <div className="bg-sage-subtle border border-sage-light rounded-3xl p-7">
                            <h2 className="font-heading text-lg font-bold text-forest mb-4">
                                What to expect after you reach out
                            </h2>
                            <ol className="space-y-3 text-sm text-ink-secondary">
                                <li className="flex items-start gap-3">
                                    <span className="font-heading text-xs font-bold text-forest bg-white border border-line w-6 h-6 rounded-full inline-flex items-center justify-center shrink-0 mt-0.5">
                                        1
                                    </span>
                                    <span>We review your requirements directly with our engineering team.</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <span className="font-heading text-xs font-bold text-forest bg-white border border-line w-6 h-6 rounded-full inline-flex items-center justify-center shrink-0 mt-0.5">
                                        2
                                    </span>
                                    <span>We schedule a focused discovery call or reply with clarifying technical questions.</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <span className="font-heading text-xs font-bold text-forest bg-white border border-line w-6 h-6 rounded-full inline-flex items-center justify-center shrink-0 mt-0.5">
                                        3
                                    </span>
                                    <span>You receive a clear scope summary, architectural approach, and milestone estimate.</span>
                                </li>
                            </ol>
                        </div>

                        {/* Interactive Location Visual (Desktop Globe3D / Lightweight Static Map Fallback) */}
                        <div className="relative h-64 rounded-3xl overflow-hidden border border-line bg-forest shadow-soft">
                            <div className="absolute inset-0">
                                {isDesktop3DAllowed ? <Globe3D /> : <StaticWorldMap />}
                            </div>
                            <div className="absolute bottom-4 left-4 z-10 px-3.5 py-2 rounded-2xl bg-forest/85 backdrop-blur-md border border-white/15 text-white pointer-events-none">
                                <p className="text-[11px] font-semibold text-lime-brand uppercase tracking-wider">
                                    Dhaka, Bangladesh
                                </p>
                                <p className="text-xs text-white/80">Collaborating with teams globally</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
