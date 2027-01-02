import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import {
    AlertCircle,
    ArrowUp,
    RotateCcw,
    X,
} from 'lucide-react';

const WELCOME_MESSAGE = {
    id: 'welcome',
    sender: 'bot',
    text: "Hello! I'm **Codi**, Codiora Tech's 24/7 assistant. Ask me about our services, case studies, pricing terms, policies, or starting a project.",
};

const QUICK_PROMPTS = [
    { label: 'Our services', prompt: 'What services do you offer?' },
    { label: 'Case studies', prompt: 'Can you share your recent case studies?' },
    { label: 'Pricing & policies', prompt: 'How do your payment terms, NDA, and refund policy work?' },
    { label: 'Start a project', prompt: 'How can I start a project with Codiora Tech?' },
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

function renderInlineMarkdown(text, keyPrefix = 'in') {
    if (!text) return null;
    const parts = text
        .split(/(\[[^\]]+\]\([^)]+\))|(\*\*[^*]+\*\*)|(`[^`]+`)/g)
        .filter(Boolean);

    return parts.map((part, i) => {
        const key = `${keyPrefix}-${i}`;
        if (part.startsWith('**') && part.endsWith('**')) {
            return (
                <strong key={key} className="font-semibold text-forest">
                    {part.slice(2, -2)}
                </strong>
            );
        }
        if (part.startsWith('`') && part.endsWith('`')) {
            return (
                <code
                    key={key}
                    className="px-1.5 py-0.5 rounded bg-[#EEF4E9] text-forest text-[12px] font-mono"
                >
                    {part.slice(1, -1)}
                </code>
            );
        }
        if (part.startsWith('[') && part.includes('](') && part.endsWith(')')) {
            const splitIdx = part.indexOf('](');
            const label = part.slice(1, splitIdx);
            const url = part.slice(splitIdx + 2, -1);
            if (!isSafeHref(url)) {
                return <span key={key}>{label}</span>;
            }
            if (url.startsWith('/')) {
                return (
                    <Link
                        key={key}
                        href={url}
                        className="font-semibold text-forest underline decoration-[#90C763] decoration-2 underline-offset-2 hover:text-sage transition-colors"
                    >
                        {label}
                    </Link>
                );
            }
            return (
                <a
                    key={key}
                    href={url}
                    target={url.startsWith('https://') ? '_blank' : undefined}
                    rel={url.startsWith('https://') ? 'noopener noreferrer' : undefined}
                    className="font-semibold text-forest underline decoration-[#90C763] decoration-2 underline-offset-2 hover:text-sage transition-colors"
                >
                    {label}
                </a>
            );
        }
        return <span key={key}>{part}</span>;
    });
}

function renderMessageContent(text) {
    if (!text) return null;
    const rawLines = text.replace(/\r\n/g, '\n').split('\n');
    const blocks = [];
    let currentList = null;

    const flushList = () => {
        if (currentList) {
            blocks.push(currentList);
            currentList = null;
        }
    };

    for (const rawLine of rawLines) {
        const line = rawLine.trim();
        if (!line) {
            flushList();
            continue;
        }

        const bulletMatch = line.match(/^[-*•]\s+(.*)$/);
        const numberedMatch = line.match(/^(\d+)[.)]\s+(.*)$/);

        if (bulletMatch) {
            if (!currentList || currentList.type !== 'ul') {
                flushList();
                currentList = { type: 'ul', items: [] };
            }
            currentList.items.push(bulletMatch[1]);
        } else if (numberedMatch) {
            if (!currentList || currentList.type !== 'ol') {
                flushList();
                currentList = { type: 'ol', items: [] };
            }
            currentList.items.push(numberedMatch[2]);
        } else {
            flushList();
            blocks.push({ type: 'p', text: line });
        }
    }
    flushList();

    return (
        <div className="space-y-2">
            {blocks.map((block, bIdx) => {
                if (block.type === 'ul') {
                    return (
                        <ul key={`b-${bIdx}`} className="space-y-1.5 pl-0.5">
                            {block.items.map((item, idx) => (
                                <li
                                    key={`li-${bIdx}-${idx}`}
                                    className="flex items-start gap-2 text-[13.5px] leading-[1.48]"
                                >
                                    <span
                                        className="w-1.5 h-1.5 rounded-full bg-sage shrink-0 mt-[7px]"
                                        aria-hidden="true"
                                    />
                                    <span>{renderInlineMarkdown(item, `ul-${bIdx}-${idx}`)}</span>
                                </li>
                            ))}
                        </ul>
                    );
                }

                if (block.type === 'ol') {
                    return (
                        <ol key={`b-${bIdx}`} className="space-y-1.5 pl-0.5">
                            {block.items.map((item, idx) => (
                                <li
                                    key={`ol-${bIdx}-${idx}`}
                                    className="flex items-start gap-2 text-[13.5px] leading-[1.48]"
                                >
                                    <span className="text-[12px] font-heading font-bold text-forest bg-[#EAF4E2] rounded-full w-4.5 h-4.5 min-w-[18px] min-h-[18px] flex items-center justify-center shrink-0 mt-[2px]">
                                        {idx + 1}
                                    </span>
                                    <span>{renderInlineMarkdown(item, `ol-${bIdx}-${idx}`)}</span>
                                </li>
                            ))}
                        </ol>
                    );
                }

                return (
                    <p key={`b-${bIdx}`} className="text-[13.5px] leading-[1.52]">
                        {renderInlineMarkdown(block.text, `p-${bIdx}`)}
                    </p>
                );
            })}
        </div>
    );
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
                        className="pointer-events-auto w-[calc(100vw-2rem)] sm:w-[404px] h-[560px] max-h-[80vh] bg-white border border-line/90 rounded-[28px] shadow-[0_24px_60px_-16px_rgba(23,34,27,0.28)] overflow-hidden flex flex-col"
                    >
                        {/* Header */}
                        <div className="bg-gradient-to-br from-[#17221B] via-[#1C2A21] to-[#233629] text-white px-5 py-4 flex items-center justify-between shrink-0 border-b border-white/10">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-xl bg-[#17221B] ring-1 ring-white/15 flex items-center justify-center relative shrink-0">
                                    <Image
                                        src="/images/logo/profile-dark.png"
                                        alt="Codiora Tech"
                                        width={32}
                                        height={32}
                                        unoptimized
                                        className="w-8 h-8 rounded-lg object-contain select-none"
                                    />
                                    <span
                                        className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-lime-brand border-2 border-[#17221B]"
                                        aria-hidden="true"
                                    />
                                </div>
                                <div>
                                    <div className="flex items-center gap-1.5">
                                        <h3 className="font-heading text-[15px] font-semibold text-white leading-tight tracking-[-0.01em]">
                                            Codi AI Assistant
                                        </h3>
                                    </div>
                                    <p className="text-[11.5px] text-white/70 mt-0.5">
                                        24/7 Software &amp; AI Guide
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-1.5">
                                <button
                                    type="button"
                                    onClick={resetChat}
                                    aria-label="Start new conversation"
                                    title="New chat"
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
                            className="flex-1 overflow-y-auto px-4 py-4 space-y-3.5 bg-[#F6F8F4] chat-scrollbar"
                            aria-live="polite"
                        >
                            {messages.map((msg) => {
                                const isUser = msg.sender === 'user';
                                if (isUser) {
                                    return (
                                        <div key={msg.id} className="flex justify-end">
                                            <div className="max-w-[82%] rounded-2xl rounded-br-sm px-4 py-2.5 text-[13.5px] leading-[1.48] bg-forest text-white shadow-soft whitespace-pre-wrap">
                                                {msg.text}
                                            </div>
                                        </div>
                                    );
                                }

                                return (
                                    <div key={msg.id} className="flex items-start gap-2.5">
                                        <div
                                            className="w-7 h-7 rounded-lg overflow-hidden border border-[#CFE0C5] bg-[#DCEAC9] shrink-0 mt-0.5"
                                            aria-hidden="true"
                                        >
                                            <Image
                                                src="/images/logo/profile-light.png"
                                                alt=""
                                                width={28}
                                                height={28}
                                                unoptimized
                                                className="w-full h-full object-cover select-none"
                                            />
                                        </div>
                                        <div className="max-w-[84%] rounded-2xl rounded-tl-sm px-4 py-3 bg-white border border-line text-ink-secondary shadow-[0_2px_10px_rgba(23,34,27,0.04)]">
                                            {renderMessageContent(msg.text)}
                                        </div>
                                    </div>
                                );
                            })}

                            {isLoading && (
                                <div
                                    className="flex items-start gap-2.5"
                                    role="status"
                                    aria-label="Assistant is typing"
                                >
                                    <div
                                        className="w-7 h-7 rounded-lg overflow-hidden border border-[#CFE0C5] bg-[#DCEAC9] shrink-0 mt-0.5"
                                        aria-hidden="true"
                                    >
                                        <Image
                                            src="/images/logo/profile-light.png"
                                            alt=""
                                            width={28}
                                            height={28}
                                            unoptimized
                                            className="w-full h-full object-cover select-none"
                                        />
                                    </div>
                                    <div className="bg-white border border-line rounded-2xl rounded-tl-sm px-4 py-3 flex items-center gap-2 shadow-[0_2px_10px_rgba(23,34,27,0.04)]">
                                        <span className="flex items-center gap-1">
                                            <span className="w-1.5 h-1.5 rounded-full bg-sage animate-bounce" />
                                            <span
                                                className="w-1.5 h-1.5 rounded-full bg-sage animate-bounce"
                                                style={{ animationDelay: '0.15s' }}
                                            />
                                            <span
                                                className="w-1.5 h-1.5 rounded-full bg-sage animate-bounce"
                                                style={{ animationDelay: '0.3s' }}
                                            />
                                        </span>
                                        <span className="text-[12px] text-ink-muted">Thinking</span>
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

                        {/* Quick Prompt Suggestions (Wrapped cleanly, zero horizontal clipping) */}
                        {!isLoading && messages.length <= 2 && (
                            <div className="px-4 py-3 bg-[#F6F8F4] border-t border-line/80 shrink-0 space-y-2">
                                <p className="text-[11px] font-medium text-ink-muted uppercase tracking-[0.06em]">
                                    Quick questions
                                </p>
                                <div className="flex flex-wrap gap-1.5">
                                    {QUICK_PROMPTS.map((item) => (
                                        <button
                                            key={item.label}
                                            type="button"
                                            onClick={() => sendUserText(item.prompt)}
                                            className="px-3 py-1.5 rounded-full bg-white hover:bg-[#EAF4E2] border border-line hover:border-[#B9D1A8] text-[12px] font-medium text-forest transition-colors shadow-[0_1px_2px_rgba(23,34,27,0.03)]"
                                        >
                                            {item.label}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Input Form (Single crisp pill focus ring, no double browser outline) */}
                        <form
                            onSubmit={handleSubmit}
                            className="p-3 bg-white border-t border-line shrink-0"
                        >
                            <div className="flex items-center gap-2 bg-[#F6F8F4] border border-line rounded-full pl-4 pr-1.5 py-1.5 transition-all focus-within:bg-white focus-within:border-sage focus-within:ring-2 focus-within:ring-[#D5E8C7]">
                                <input
                                    ref={inputRef}
                                    type="text"
                                    value={inputValue}
                                    onChange={(e) => setInputValue(e.target.value)}
                                    maxLength={1500}
                                    placeholder="Ask about services, AI, or process..."
                                    aria-label="Message Codiora Tech AI assistant"
                                    className="chat-input-plain flex-1 min-w-0 bg-transparent text-[13.5px] text-forest placeholder:text-ink-muted py-1"
                                />
                                <button
                                    type="submit"
                                    disabled={!inputValue.trim() || isLoading}
                                    aria-label="Send message"
                                    className="w-9 h-9 rounded-full bg-forest hover:bg-forest-muted text-lime-brand flex items-center justify-center shrink-0 transition-all disabled:opacity-35 disabled:hover:bg-forest"
                                >
                                    <ArrowUp className="w-4 h-4 stroke-[2.2]" aria-hidden="true" />
                                </button>
                            </div>
                            <p className="text-[10.5px] text-ink-muted text-center mt-2">
                                Concise answers grounded in Codiora Tech services
                            </p>
                        </form>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Floating Toggle Button */}
            <button
                type="button"
                onClick={() => setIsOpen((prev) => !prev)}
                aria-label={isOpen ? 'Close Codi AI assistant' : 'Ask Codi AI, open assistant'}
                aria-expanded={isOpen}
                className="pointer-events-auto h-14 px-5 rounded-full bg-[#17221B] hover:bg-forest-muted text-white border border-forest-soft shadow-elevated flex items-center gap-2.5 transition-all"
            >
                <span className="w-2 h-2 rounded-full bg-lime-brand shrink-0" aria-hidden="true" />
                {isOpen ? (
                    <>
                        <X className="w-4 h-4 text-lime-brand" aria-hidden="true" />
                        <span className="text-xs font-semibold">Close</span>
                    </>
                ) : (
                    <>
                        <Image
                            src="/images/logo/profile-dark.png"
                            alt=""
                            width={24}
                            height={24}
                            unoptimized
                            className="w-6 h-6 rounded-md object-contain shrink-0 select-none"
                            aria-hidden="true"
                        />
                        <span className="text-xs font-semibold hidden sm:inline">Ask Codi AI</span>
                    </>
                )}
            </button>
        </div>
    );
}
