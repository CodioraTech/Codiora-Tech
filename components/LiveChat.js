import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import {
    AlertCircle,
    ArrowUp,
    Bot,
    MessageSquare,
    RotateCcw,
    X,
} from 'lucide-react';

const WELCOME_MESSAGE = {
    id: 'welcome',
    sender: 'bot',
    text: "Hello! I'm **Codi**, the Codiora Tech assistant. Ask me about our software development, AI engineering, automation, cloud services, or how to start a project.",
};

const QUICK_PROMPTS = [
    'What services do you offer?',
    'How do you approach AI engineering?',
    'How does your development process work?',
    'How can I start a project?',
];

function isSafeHref(url) {
    if (!url || typeof url !== 'string') return false;
    const trimmed = url.trim();
    return (
        trimmed.startsWith('/') ||
        trimmed.startsWith('https://') ||
        trimmed.startsWith('mailto:') ||
        trimmed.startsWith('tel:')
    );
}

function renderFormattedText(text) {
    if (!text) return null;
    const parts = text.split(/(\[[^\]]+\]\([^)]+\))|(\*\*[^*]+\*\*)/g).filter(Boolean);

    return parts.map((part, i) => {
        if (part.startsWith('**') && part.endsWith('**')) {
            return (
                <strong key={i} className="font-semibold text-forest">
                    {part.slice(2, -2)}
                </strong>
            );
        }
        if (part.startsWith('[') && part.includes('](') && part.endsWith(')')) {
            const splitIdx = part.indexOf('](');
            const label = part.slice(1, splitIdx);
            const url = part.slice(splitIdx + 2, -1);
            if (!isSafeHref(url)) {
                return <span key={i}>{label}</span>;
            }
            if (url.startsWith('/')) {
                return (
                    <Link
                        key={i}
                        href={url}
                        className="font-semibold text-forest underline decoration-lime-brand decoration-2 underline-offset-2 hover:text-sage transition-colors"
                    >
                        {label}
                    </Link>
                );
            }
            return (
                <a
                    key={i}
                    href={url}
                    target={url.startsWith('https://') ? '_blank' : undefined}
                    rel={url.startsWith('https://') ? 'noopener noreferrer' : undefined}
                    className="font-semibold text-forest underline decoration-lime-brand decoration-2 underline-offset-2 hover:text-sage transition-colors"
                >
                    {label}
                </a>
            );
        }
        return <span key={i}>{part}</span>;
    });
}

export default function LiveChat() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([WELCOME_MESSAGE]);
    const [inputValue, setInputValue] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [errorText, setErrorText] = useState('');
    const messagesEndRef = useRef(null);
    const inputRef = useRef(null);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, isOpen, isLoading]);

    useEffect(() => {
        if (isOpen) {
            const timer = setTimeout(() => inputRef.current?.focus(), 180);
            return () => clearTimeout(timer);
        }
    }, [isOpen]);

    useEffect(() => {
        const onKeyDown = (e) => {
            if (e.key === 'Escape' && isOpen) {
                setIsOpen(false);
            }
        };
        document.addEventListener('keydown', onKeyDown);
        return () => document.removeEventListener('keydown', onKeyDown);
    }, [isOpen]);

    const sendUserText = async (rawText) => {
        const trimmed = rawText.trim();
        if (!trimmed || isLoading) return;

        setInputValue('');
        setErrorText('');

        const nextHistory = [
            ...messages,
            { id: `u-${Date.now()}`, sender: 'user', text: trimmed },
        ];
        setMessages(nextHistory);
        setIsLoading(true);

        // Send only bounded history (excluding static welcome greeting if > 18 msgs)
        const payloadMessages = nextHistory.slice(-18).map(({ sender, text }) => ({
            sender,
            text,
        }));

        try {
            const res = await fetch('/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ messages: payloadMessages }),
            });
            const data = await res.json().catch(() => ({}));

            if (!res.ok || !data.text) {
                setErrorText(
                    data.message ||
                        'Unable to reach the assistant right now. Please try again or email contact@codioratech.com.'
                );
                return;
            }

            setMessages((prev) => [
                ...prev,
                { id: `b-${Date.now()}`, sender: 'bot', text: data.text },
            ]);
        } catch {
            setErrorText(
                'Network connection interrupted. Please try again or contact us at contact@codioratech.com.'
            );
        } finally {
            setIsLoading(false);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        sendUserText(inputValue);
    };

    const resetChat = () => {
        setMessages([WELCOME_MESSAGE]);
        setInputValue('');
        setErrorText('');
    };

    return (
        <div className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-[90] flex flex-col items-end gap-3 pointer-events-none">
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        role="dialog"
                        aria-label="Codiora Tech AI Assistant"
                        initial={{ opacity: 0, y: 16, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 16, scale: 0.96 }}
                        transition={{ duration: 0.22, ease: 'easeOut' }}
                        className="pointer-events-auto w-[calc(100vw-2.5rem)] sm:w-[390px] h-[540px] max-h-[78vh] bg-white border border-line rounded-3xl shadow-elevated overflow-hidden flex flex-col"
                    >
                        {/* Header */}
                        <div className="bg-forest text-white px-5 py-4 flex items-center justify-between shrink-0">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-2xl bg-white/10 border border-white/15 text-lime-brand flex items-center justify-center relative">
                                    <Bot className="w-5 h-5" aria-hidden="true" />
                                    <span
                                        className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-lime-brand border-2 border-forest"
                                        aria-hidden="true"
                                    />
                                </div>
                                <div>
                                    <h3 className="font-heading text-sm font-bold text-white leading-tight">
                                        Codi AI Assistant
                                    </h3>
                                    <p className="text-[11px] text-white/70">
                                        Codiora Tech · Software &amp; AI Guide
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-1.5">
                                <button
                                    type="button"
                                    onClick={resetChat}
                                    aria-label="Start new conversation"
                                    title="Reset conversation"
                                    className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white/80 hover:text-white flex items-center justify-center transition-colors"
                                >
                                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setIsOpen(false)}
                                    aria-label="Close AI assistant"
                                    className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white/80 hover:text-white flex items-center justify-center transition-colors"
                                >
                                    <X className="w-4 h-4" aria-hidden="true" />
                                </button>
                            </div>
                        </div>

                        {/* Messages Area */}
                        <div
                            className="flex-1 overflow-y-auto p-4 space-y-3.5 bg-canvas chat-scrollbar"
                            aria-live="polite"
                        >
                            {messages.map((msg) => {
                                const isUser = msg.sender === 'user';
                                return (
                                    <div
                                        key={msg.id}
                                        className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
                                    >
                                        <div
                                            className={`max-w-[86%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
                                                isUser
                                                    ? 'bg-forest text-white rounded-br-md'
                                                    : 'bg-white border border-line text-ink-secondary rounded-bl-md shadow-soft'
                                            }`}
                                        >
                                            {isUser ? msg.text : renderFormattedText(msg.text)}
                                        </div>
                                    </div>
                                );
                            })}

                            {isLoading && (
                                <div className="flex justify-start" role="status" aria-label="Assistant is typing">
                                    <div className="bg-white border border-line rounded-2xl rounded-bl-md px-4 py-3 flex items-center gap-1.5 shadow-soft">
                                        <span className="w-1.5 h-1.5 rounded-full bg-sage animate-bounce" />
                                        <span
                                            className="w-1.5 h-1.5 rounded-full bg-sage animate-bounce"
                                            style={{ animationDelay: '0.15s' }}
                                        />
                                        <span
                                            className="w-1.5 h-1.5 rounded-full bg-sage animate-bounce"
                                            style={{ animationDelay: '0.3s' }}
                                        />
                                    </div>
                                </div>
                            )}

                            {errorText && (
                                <div
                                    role="alert"
                                    className="flex items-start gap-2 p-3 rounded-2xl bg-red-50 border border-red-200 text-red-800 text-xs leading-relaxed"
                                >
                                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                                    <span>{errorText}</span>
                                </div>
                            )}

                            <div ref={messagesEndRef} />
                        </div>

                        {/* Quick Prompt Suggestions */}
                        {!isLoading && messages.length <= 2 && (
                            <div className="px-4 py-2.5 bg-canvas border-t border-line flex gap-2 overflow-x-auto no-scrollbar shrink-0">
                                {QUICK_PROMPTS.map((prompt) => (
                                    <button
                                        key={prompt}
                                        type="button"
                                        onClick={() => sendUserText(prompt)}
                                        className="shrink-0 px-3 py-1.5 rounded-full bg-white hover:bg-lime-soft border border-line hover:border-lime-border text-xs font-medium text-forest transition-colors"
                                    >
                                        {prompt}
                                    </button>
                                ))}
                            </div>
                        )}

                        {/* Input Form */}
                        <form
                            onSubmit={handleSubmit}
                            className="p-3.5 bg-white border-t border-line flex items-center gap-2 shrink-0"
                        >
                            <input
                                ref={inputRef}
                                type="text"
                                value={inputValue}
                                onChange={(e) => setInputValue(e.target.value)}
                                maxLength={1500}
                                placeholder="Ask about our services or process..."
                                aria-label="Message Codiora Tech AI assistant"
                                className="flex-1 bg-canvas border border-line rounded-full px-4 py-2.5 text-sm text-forest placeholder:text-ink-muted focus:bg-white focus:border-forest outline-none transition-colors"
                            />
                            <button
                                type="submit"
                                disabled={!inputValue.trim() || isLoading}
                                aria-label="Send message"
                                className="w-10 h-10 rounded-full bg-forest hover:bg-forest-muted text-lime-brand flex items-center justify-center shrink-0 transition-colors disabled:opacity-40"
                            >
                                <ArrowUp className="w-4 h-4" aria-hidden="true" />
                            </button>
                        </form>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Floating Toggle Button */}
            <button
                type="button"
                onClick={() => setIsOpen((prev) => !prev)}
                aria-label={isOpen ? 'Close Codi AI assistant' : 'Ask Codi AI — open assistant'}
                aria-expanded={isOpen}
                className="pointer-events-auto h-14 px-5 rounded-full bg-forest hover:bg-forest-muted text-white border border-forest-soft shadow-elevated flex items-center gap-2.5 transition-all"
            >
                <span className="w-2 h-2 rounded-full bg-lime-brand shrink-0" aria-hidden="true" />
                {isOpen ? (
                    <>
                        <X className="w-4 h-4 text-lime-brand" aria-hidden="true" />
                        <span className="text-xs font-semibold">Close</span>
                    </>
                ) : (
                    <>
                        <MessageSquare className="w-4 h-4 text-lime-brand" aria-hidden="true" />
                        <span className="text-xs font-semibold hidden sm:inline">Ask Codi AI</span>
                    </>
                )}
            </button>
        </div>
    );
}
