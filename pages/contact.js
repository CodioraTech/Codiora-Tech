import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import emailjs from '@emailjs/browser';
import {
    AlertCircle,
    ArrowUpRight,
    CheckCircle2,
    Clock,
    Globe,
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
import SectionHeader from '@/components/ui/SectionHeader';
import Button from '@/components/ui/Button';
import { SITE_CONFIG } from '@/lib/siteConfig';

const HELP_OPTIONS = [
    'Build custom software, a web app, or a SaaS platform',
    'Build an AI-powered product, LLM app, or RAG assistant',
    'Automate business workflows, CRM/ERP ops, or AI agents',
    'Architect data pipelines, cloud infrastructure, or something else',
];

const PROJECT_TYPES = [
    'Custom Software Development',
    'Applied AI Engineering',
    'Business Automation',
    'Data & Cloud Infrastructure',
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
    'custom software development': 'Custom Software Development',
    'software development': 'Custom Software Development',
    'enterprise apps': 'Custom Software Development',
    'enterprise web & saas applications': 'Custom Software Development',
    'full-stack enterprise applications': 'Custom Software Development',
    'web architecture': 'Custom Software Development',
    'web architecture & frontend engineering': 'Custom Software Development',
    'web development': 'Custom Software Development',
    'mobile application engineering': 'Custom Software Development',
    'mobile engineering': 'Custom Software Development',
    'product design & ui/ux systems': 'Custom Software Development',
    'ui/ux systems': 'Custom Software Development',
    'technical seo & web performance': 'Custom Software Development',
    'technical seo': 'Custom Software Development',
    'applied ai engineering': 'Applied AI Engineering',
    'ai engineering': 'Applied AI Engineering',
    'business automation': 'Business Automation',
    'ai automation': 'Business Automation',
    'ai & business automation': 'Business Automation',
    'ai automation & intelligent agents': 'Business Automation',
    'enterprise data automation & integration': 'Business Automation',
    'data automation': 'Business Automation',
    'data & cloud infrastructure': 'Data & Cloud Infrastructure',
    'cloud engineering': 'Data & Cloud Infrastructure',
    'devops & cloud operations': 'Data & Cloud Infrastructure',
    'devops & cloud': 'Data & Cloud Infrastructure',
};

export default function Contact() {
    const router = useRouter();
    const formRef = useRef(null);
    const mountTimestampRef = useRef(Date.now());
    const lastSuccessAtRef = useRef(0);

    const [status, setStatus] = useState('idle'); // idle | submitting | success | error
    const [errorMessage, setErrorMessage] = useState('');
    const [selectedProjectType, setSelectedProjectType] = useState('');
    const [selectedHelpOption, setSelectedHelpOption] = useState('');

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
    }, [router.isReady, router.query.service]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!formRef.current || status === 'submitting') return;

        const formData = new FormData(formRef.current);
        const fullName = String(formData.get('full_name') || '').trim();
        const email = String(formData.get('email') || '').trim();
        const company = String(formData.get('company') || '').trim();
        const phone = String(formData.get('phone') || '').trim();
        const helpGoal = String(formData.get('how_can_we_help') || selectedHelpOption || '').trim();
        const projectType = String(formData.get('project_type') || '').trim();
        const budget = String(formData.get('budget') || '').trim();
        const message = String(formData.get('message') || '').trim();
        const honeypot = String(formData.get('website_check') || '').trim();

        // 1. Spam protection: honeypot field
        if (honeypot.length > 0) {
            setStatus('error');
            setErrorMessage(
                'Unable to submit inquiry. Please email us directly at contact@codioratech.com.'
            );
            return;
        }

        // 2. Spam protection: automated instant-submit check (< 1.5s) and post-submit cooldown (30s)
        if (Date.now() - mountTimestampRef.current < 1500) {
            setStatus('error');
            setErrorMessage('Please review your project details before submitting.');
            return;
        }
        if (lastSuccessAtRef.current && Date.now() - lastSuccessAtRef.current < 30000) {
            setStatus('error');
            setErrorMessage('Your inquiry was just received. Please wait a moment before sending another.');
            return;
        }

        // 3. Field validation
        if (fullName.length < 2 || fullName.length > 120) {
            setStatus('error');
            setErrorMessage('Please enter your full name (2 to 120 characters).');
            return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (email.length > 254 || !emailRegex.test(email)) {
            setStatus('error');
            setErrorMessage('Please enter a valid work email address.');
            return;
        }

        if (company.length > 160) {
            setStatus('error');
            setErrorMessage('Company name must be under 160 characters.');
            return;
        }

        if (phone.length > 0 && !/^[+\d\s\-()]{7,30}$/.test(phone)) {
            setStatus('error');
            setErrorMessage('Please enter a valid phone number or leave it blank.');
            return;
        }

        if (!HELP_OPTIONS.includes(helpGoal)) {
            setStatus('error');
            setErrorMessage('Please select how we can help you.');
            return;
        }

        if (!PROJECT_TYPES.includes(projectType)) {
            setStatus('error');
            setErrorMessage('Please select a valid project type.');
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
            `Primary Goal: ${helpGoal}`,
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
            how_can_we_help: helpGoal,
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
            lastSuccessAtRef.current = Date.now();
            setStatus('success');
            formRef.current.reset();
            setSelectedProjectType('');
            setSelectedHelpOption('');
        } catch (err) {
            if (process.env.NODE_ENV !== 'production') {
                console.error('EmailJS submission error:', err);
            }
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
                description="Contact Codiora Tech in Dhaka, Bangladesh to discuss custom software development, AI engineering, business automation, and cloud engineering."
                canonicalPath="/contact"
                breadcrumbs={[{ label: 'Contact', href: '/contact' }]}
            />

            <PageHeader
                eyebrow="Contact"
                title="Let's build something dependable together."
                description="Share your product goals, AI initiative, or technical roadmap. Every inquiry goes directly to our engineering team in Dhaka for a clear, practical response."
                breadcrumbs={[{ label: 'Contact', href: '/contact' }]}
            />

            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-white">
                <div className="max-w-7xl mx-auto">
                    <SectionHeader
                        eyebrow="Project Inquiry"
                        title="Tell us what you are building."
                        description="Fill out the brief below or reach out through our direct engineering channels on the right."
                        className="mb-12 sm:mb-14"
                    />

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
                        {/* Left Column: Clean Project Brief Form */}
                        <div className="lg:col-span-7">
                            <div className="bg-[#F9FAF8] border border-line rounded-[28px] p-6 sm:p-10 shadow-soft">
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
                                            Thank you for reaching out to Codiora Tech. An engineer from our team will review your message and follow up shortly.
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
                                                <span className="text-xs font-medium text-ink-muted">
                                                    Project Brief
                                                </span>
                                                <h3 className="font-heading text-2xl font-medium tracking-[-0.02em] text-[#0D1410] mt-1">
                                                    Start your inquiry
                                                </h3>
                                            </div>
                                            <p className="text-xs text-ink-muted">
                                                Fields marked <span className="text-forest font-semibold">*</span> are required.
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
                                                    Phone{' '}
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

                                        {/* How Can We Help? Selector */}
                                        <fieldset className="space-y-2.5">
                                            <legend className="block text-xs font-semibold uppercase tracking-[0.1em] text-forest">
                                                How Can We Help? <span aria-hidden="true">*</span>
                                            </legend>
                                            <p className="text-xs text-ink-muted pb-1">
                                                Choose the option that best matches your current priority.
                                            </p>
                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                                {HELP_OPTIONS.map((option) => {
                                                    const checked = selectedHelpOption === option;
                                                    return (
                                                        <label
                                                            key={option}
                                                            className={`relative flex items-start gap-3 p-3.5 rounded-2xl border cursor-pointer transition-all text-sm leading-snug ${
                                                                checked
                                                                    ? 'bg-[#EEF4E9] border-forest text-forest font-medium shadow-sm'
                                                                    : 'bg-white border-line text-ink-secondary hover:border-forest/35'
                                                            }`}
                                                        >
                                                            <input
                                                                type="radio"
                                                                name="how_can_we_help"
                                                                value={option}
                                                                checked={checked}
                                                                onChange={() => setSelectedHelpOption(option)}
                                                                className="mt-0.5 accent-[#17221B] shrink-0"
                                                                required
                                                            />
                                                            <span>{option}</span>
                                                        </label>
                                                    );
                                                })}
                                            </div>
                                        </fieldset>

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
                                                <span>Confidential inquiry · Reviewed directly by engineers.</span>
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
                        </div>

                        {/* Right Column: Direct Channels, Onboarding Steps & Useful Desk Availability Card */}
                        <div className="lg:col-span-5 space-y-6">
                            {/* Direct Channels Card (Clean, no Copy button) */}
                            <div className="bg-[#F9FAF8] border border-line rounded-[28px] p-7 shadow-soft space-y-4">
                                <div className="flex items-center justify-between gap-2 pb-3 border-b border-line">
                                    <div>
                                        <span className="text-xs font-medium text-ink-muted">
                                            Direct Channels
                                        </span>
                                        <h3 className="font-heading text-xl font-medium tracking-[-0.02em] text-[#0D1410] mt-0.5">
                                            Reach our team directly
                                        </h3>
                                    </div>
                                    <span className="text-xs font-medium text-sage">
                                        {SITE_CONFIG.location.timezone}
                                    </span>
                                </div>

                                <a
                                    href={`mailto:${SITE_CONFIG.contact.email}`}
                                    className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-white border border-line hover:border-forest/25 transition-colors group"
                                >
                                    <span className="w-10 h-10 rounded-xl bg-[#EEF4E9] text-forest flex items-center justify-center shrink-0">
                                        <Mail className="w-4 h-4" aria-hidden="true" />
                                    </span>
                                    <div className="min-w-0">
                                        <p className="text-[11px] font-medium text-ink-muted">Work Email</p>
                                        <p className="text-sm font-semibold text-forest group-hover:text-sage transition-colors truncate">
                                            {SITE_CONFIG.contact.email}
                                        </p>
                                    </div>
                                </a>

                                <a
                                    href={SITE_CONFIG.contact.phoneHref}
                                    className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-white border border-line hover:border-forest/25 transition-colors"
                                >
                                    <span className="w-10 h-10 rounded-xl bg-[#EEF4E9] text-forest flex items-center justify-center shrink-0">
                                        <Phone className="w-4 h-4" aria-hidden="true" />
                                    </span>
                                    <div>
                                        <p className="text-[11px] font-medium text-ink-muted">Phone</p>
                                        <p className="text-sm font-semibold text-forest">
                                            {SITE_CONFIG.contact.phoneDisplay}
                                        </p>
                                    </div>
                                </a>

                                <a
                                    href={SITE_CONFIG.contact.whatsappHref}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-white border border-line hover:border-forest/25 transition-colors"
                                >
                                    <span className="w-10 h-10 rounded-xl bg-[#EEF4E9] text-forest flex items-center justify-center shrink-0">
                                        <MessageSquare className="w-4 h-4" aria-hidden="true" />
                                    </span>
                                    <div>
                                        <p className="text-[11px] font-medium text-ink-muted">WhatsApp</p>
                                        <p className="text-sm font-semibold text-forest">
                                            {SITE_CONFIG.contact.whatsappDisplay}
                                        </p>
                                    </div>
                                </a>

                                <div className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-white border border-line">
                                    <span className="w-10 h-10 rounded-xl bg-[#EEF4E9] text-forest flex items-center justify-center shrink-0">
                                        <MapPin className="w-4 h-4" aria-hidden="true" />
                                    </span>
                                    <div>
                                        <p className="text-[11px] font-medium text-ink-muted">Office</p>
                                        <p className="text-sm font-semibold text-forest leading-snug">
                                            {SITE_CONFIG.location.fullAddress}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* 3-Step Onboarding Rhythm */}
                            <div className="bg-white border border-line rounded-[28px] p-7 shadow-soft">
                                <span className="text-xs font-medium text-ink-muted">
                                    Next Steps
                                </span>
                                <h3 className="font-heading text-xl font-medium tracking-[-0.02em] text-[#0D1410] mt-1 mb-5">
                                    What happens after you reach out
                                </h3>
                                <ol className="space-y-4 text-sm text-ink-secondary">
                                    <li className="flex items-start gap-3.5">
                                        <span className="font-heading text-xs font-bold text-forest bg-[#E3EEDB] w-7 h-7 rounded-full inline-flex items-center justify-center shrink-0 mt-0.5">
                                            01
                                        </span>
                                        <div>
                                            <p className="font-semibold text-[#0D1410]">Direct Engineering Review</p>
                                            <p className="text-xs sm:text-sm text-ink-muted mt-0.5 leading-relaxed">
                                                Our architects review your brief and map out the right technical approach.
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
                                                We align on architecture, integrations, timelines, and risks clearly.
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
                                                You receive a milestone roadmap, recommended stack, and transparent scope.
                                            </p>
                                        </div>
                                    </li>
                                </ol>
                            </div>

                            {/* Useful Engineering Desk & Collaboration Card (replaces Globe3D) */}
                            <div className="bg-gradient-to-br from-[#F2F7EE] via-[#F7FAF5] to-[#ECF3E7] border border-[#DCE7D4] rounded-[28px] p-7 space-y-5">
                                <div className="space-y-1">
                                    <span className="text-xs font-semibold uppercase tracking-[0.12em] text-sage">
                                        Collaboration Info
                                    </span>
                                    <h3 className="font-heading text-xl font-medium tracking-[-0.02em] text-[#0D1410]">
                                        Before our first call
                                    </h3>
                                </div>

                                <div className="space-y-3.5 text-sm">
                                    <div className="flex items-start gap-3">
                                        <span className="w-8 h-8 rounded-lg bg-white border border-[#D4E3CC] text-forest flex items-center justify-center shrink-0 mt-0.5">
                                            <Clock className="w-4 h-4" aria-hidden="true" />
                                        </span>
                                        <div>
                                            <p className="font-semibold text-[#0D1410]">Response &amp; Desk Hours</p>
                                            <p className="text-xs sm:text-sm text-[#455048] mt-0.5 leading-relaxed">
                                                Sun to Thu, 10:00 AM to 7:00 PM GMT+6. Replies within 1 business day.
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-3">
                                        <span className="w-8 h-8 rounded-lg bg-white border border-[#D4E3CC] text-forest flex items-center justify-center shrink-0 mt-0.5">
                                            <Globe className="w-4 h-4" aria-hidden="true" />
                                        </span>
                                        <div>
                                            <p className="font-semibold text-[#0D1410]">International Overlap</p>
                                            <p className="text-xs sm:text-sm text-[#455048] mt-0.5 leading-relaxed">
                                                Scheduled syncs comfortably cover UK, EU, Middle East, and US East Coast mornings.
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-3">
                                        <span className="w-8 h-8 rounded-lg bg-white border border-[#D4E3CC] text-forest flex items-center justify-center shrink-0 mt-0.5">
                                            <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                                        </span>
                                        <div>
                                            <p className="font-semibold text-[#0D1410]">Source Code Ownership</p>
                                            <p className="text-xs sm:text-sm text-[#455048] mt-0.5 leading-relaxed">
                                                Clean Git repository and cloud configuration handover with 100% client IP ownership.
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <div className="pt-4 border-t border-[#D4E3CC] flex flex-wrap gap-2">
                                    <Link
                                        href="/faq"
                                        className="inline-flex items-center gap-1 px-3.5 py-2 rounded-full bg-white hover:bg-forest hover:text-white border border-[#D4E3CC] hover:border-forest text-xs font-semibold text-forest transition-colors"
                                    >
                                        <span>Read FAQs</span>
                                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                                    </Link>
                                    <Link
                                        href="/process"
                                        className="inline-flex items-center gap-1 px-3.5 py-2 rounded-full bg-white hover:bg-forest hover:text-white border border-[#D4E3CC] hover:border-forest text-xs font-semibold text-forest transition-colors"
                                    >
                                        <span>Our Process</span>
                                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
