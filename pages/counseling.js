import { useState, useRef } from 'react';
import emailjs from '@emailjs/browser';
import { AlertCircle, CheckCircle2, Loader2, Send } from 'lucide-react';
import SEO from '@/components/SEO';
import PageHeader from '@/components/ui/PageHeader';
import Button from '@/components/ui/Button';
import { SITE_CONFIG } from '@/lib/siteConfig';

export default function Counseling() {
    const formRef = useRef(null);
    const mountTimestampRef = useRef(Date.now());
    const lastSuccessAtRef = useRef(0);
    const [status, setStatus] = useState('idle');
    const [errorMessage, setErrorMessage] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!formRef.current || status === 'submitting') return;

        const formData = new FormData(formRef.current);
        const name = String(formData.get('full_name') || '').trim();
        const email = String(formData.get('email') || '').trim();
        const track = String(formData.get('track') || '').trim();
        const goals = String(formData.get('message') || '').trim();
        const honeypot = String(formData.get('bot_check') || '').trim();

        if (honeypot) {
            setStatus('error');
            setErrorMessage(`Please email ${SITE_CONFIG.contact.email} directly.`);
            return;
        }

        if (Date.now() - mountTimestampRef.current < 1500) {
            setStatus('error');
            setErrorMessage('Please review your details before submitting.');
            return;
        }
        if (lastSuccessAtRef.current && Date.now() - lastSuccessAtRef.current < 30000) {
            setStatus('error');
            setErrorMessage('Your request was just received. Please wait a moment before sending another.');
            return;
        }

        if (
            name.length < 2 ||
            name.length > 120 ||
            email.length > 254 ||
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
            goals.length < 10 ||
            goals.length > 4000
        ) {
            setStatus('error');
            setErrorMessage('Please enter a valid name, email address, and goals (10 to 4,000 characters).');
            return;
        }

        const PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;
        const SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
        const TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;

        if (!PUBLIC_KEY || !SERVICE_ID || !TEMPLATE_ID) {
            setStatus('error');
            setErrorMessage(`Online scheduling is currently unavailable. Please email ${SITE_CONFIG.contact.email}.`);
            return;
        }

        setStatus('submitting');
        setErrorMessage('');

        try {
            await emailjs.send(
                SERVICE_ID,
                TEMPLATE_ID,
                {
                    full_name: name,
                    from_name: name,
                    email,
                    from_email: email,
                    project_type: `Mentorship / CodeCamp: ${track || 'General Guidance'}`,
                    message: `Track Interest: ${track || 'General Guidance'}\n\n${goals}`,
                },
                { publicKey: PUBLIC_KEY }
            );
            lastSuccessAtRef.current = Date.now();
            setStatus('success');
            formRef.current.reset();
        } catch (err) {
            if (process.env.NODE_ENV !== 'production') {
                console.error('Counseling EmailJS error:', err);
            }
            setStatus('error');
            setErrorMessage(`Unable to send your request right now. Please email ${SITE_CONFIG.contact.email} directly.`);
        }
    };

    return (
        <>
            <SEO
                title="Engineering Learning Guidance | Codiora Tech"
                description="Request career or full stack and AI learning guidance with the Codiora Tech engineering team."
                canonicalPath="/counseling"
                noindex={true}
            />

            <PageHeader
                eyebrow="Guidance"
                title="Request Engineering & Learning Guidance"
                description="Share your current background and goals to inquire about CodeCamp cohorts or mentorship."
                breadcrumbs={[
                    { label: 'CodeCamp', href: '/codecamp' },
                    { label: 'Guidance', href: '/counseling' },
                ]}
                compact
            />

            <section className="py-16 sm:py-20 px-5 sm:px-6 lg:px-8 bg-[#FAFBF8]">
                <div className="max-w-3xl mx-auto bg-white border border-line rounded-[26px] p-7 sm:p-10 shadow-card">
                    {status === 'success' ? (
                        <div role="status" className="py-10 text-center space-y-4">
                            <div className="w-14 h-14 rounded-full bg-lime-soft border border-lime-border text-forest flex items-center justify-center mx-auto">
                                <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
                            </div>
                            <h2 className="font-heading text-2xl font-medium tracking-[-0.02em] text-[#0D1410]">
                                Request Received
                            </h2>
                            <p className="text-sm text-ink-muted max-w-md mx-auto">
                                Thank you for reaching out. We will review your note and reply via email with available options.
                            </p>
                            <Button type="button" variant="secondary" size="sm" onClick={() => setStatus('idle')}>
                                Send Another Request
                            </Button>
                        </div>
                    ) : (
                        <form ref={formRef} onSubmit={handleSubmit} noValidate className="space-y-5">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                <div>
                                    <label htmlFor="counsel_name" className="block text-xs font-semibold uppercase tracking-wider text-forest mb-2">
                                        Full Name *
                                    </label>
                                    <input
                                        id="counsel_name"
                                        name="full_name"
                                        type="text"
                                        required
                                        placeholder="Your full name"
                                        className="w-full bg-canvas border border-line rounded-2xl px-4 py-3.5 text-sm text-forest focus:bg-white focus:border-forest outline-none"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="counsel_email" className="block text-xs font-semibold uppercase tracking-wider text-forest mb-2">
                                        Email Address *
                                    </label>
                                    <input
                                        id="counsel_email"
                                        name="email"
                                        type="email"
                                        required
                                        placeholder="you@email.com"
                                        className="w-full bg-canvas border border-line rounded-2xl px-4 py-3.5 text-sm text-forest focus:bg-white focus:border-forest outline-none"
                                    />
                                </div>
                            </div>

                            <div>
                                <label htmlFor="counsel_track" className="block text-xs font-semibold uppercase tracking-wider text-forest mb-2">
                                    Area of Interest
                                </label>
                                <select
                                    id="counsel_track"
                                    name="track"
                                    defaultValue="Full-Stack Engineering"
                                    className="w-full bg-canvas border border-line rounded-2xl px-4 py-3.5 text-sm text-forest focus:bg-white focus:border-forest outline-none"
                                >
                                    <option value="Full-Stack Engineering">Full Stack Engineering</option>
                                    <option value="AI Engineering">AI Engineering</option>
                                    <option value="Cloud & DevOps">Cloud &amp; DevOps</option>
                                    <option value="Portfolio & Career Guidance">Portfolio &amp; Career Guidance</option>
                                </select>
                            </div>

                            <div>
                                <label htmlFor="counsel_message" className="block text-xs font-semibold uppercase tracking-wider text-forest mb-2">
                                    Background &amp; Goals *
                                </label>
                                <textarea
                                    id="counsel_message"
                                    name="message"
                                    rows={4}
                                    required
                                    placeholder="Share your current experience level and what you want to achieve..."
                                    className="w-full bg-canvas border border-line rounded-2xl px-4 py-3.5 text-sm text-forest focus:bg-white focus:border-forest outline-none resize-y"
                                />
                            </div>

                            <div className="sr-only" aria-hidden="true">
                                <label htmlFor="bot_check">Leave blank</label>
                                <input id="bot_check" name="bot_check" type="text" tabIndex={-1} autoComplete="off" />
                            </div>

                            {status === 'error' && errorMessage && (
                                <div role="alert" className="flex items-start gap-2 p-4 rounded-2xl bg-red-50 border border-red-200 text-red-800 text-sm">
                                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                                    <span>{errorMessage}</span>
                                </div>
                            )}

                            <button
                                type="submit"
                                disabled={status === 'submitting'}
                                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-forest hover:bg-forest-muted text-white font-semibold text-sm transition-colors disabled:opacity-60"
                            >
                                {status === 'submitting' ? (
                                    <>
                                        <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                                        <span>Submitting...</span>
                                    </>
                                ) : (
                                    <>
                                        <span>Request Guidance</span>
                                        <Send className="w-4 h-4" aria-hidden="true" />
                                    </>
                                )}
                            </button>
                        </form>
                    )}
                </div>
            </section>
        </>
    );
}
