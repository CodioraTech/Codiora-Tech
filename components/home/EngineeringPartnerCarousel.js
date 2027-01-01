import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { EDITORIAL_EASE, ScrollReveal } from '@/components/ui/MotionPrimitives';

const PARTNER_SLIDES = [
    {
        id: 'software-development',
        title: 'Elevate Your Software Development',
        image: '/images/editorial/blog-modern-react.jpg',
        imageAlt: 'Software engineer planning responsive web application architecture at a studio desk',
        points: [
            {
                lead: 'Deploy reliable software that is fast and maintainable.',
                strong: '',
                tail: '',
            },
            {
                lead: 'Every engineering team is aligned to ',
                strong:
                    'work cohesively with your existing teams, processes, and infrastructure to deliver dependable deployments that uphold strict security defaults.',
                tail: '',
            },
            {
                lead: 'Clear technical specifications and modular architectures give you peace of mind that your product is built cleanly for the long term.',
                strong: '',
                tail: '',
            },
        ],
    },
    {
        id: 'ai-automation',
        title: 'Accelerate with Applied AI & Automation',
        image: '/images/editorial/blog-rag-ai.jpg',
        imageAlt: 'Two engineers collaborating over an AI workflow pipeline diagram on dual monitors',
        points: [
            {
                lead: 'Eliminate repetitive manual work across CRM updates, support triage, and document intake.',
                strong: '',
                tail: '',
            },
            {
                lead: 'We pair ',
                strong:
                    'grounded LLM and RAG retrieval pipelines with deterministic backend validation and human-in-the-loop oversight',
                tail: ' so every workflow remains predictable.',
            },
            {
                lead: 'Designed strictly around practical business bottlenecks rather than unnecessary AI complexity.',
                strong: '',
                tail: '',
            },
        ],
    },
    {
        id: 'cloud-security',
        title: 'Built for Security, Scale & Full Ownership',
        image: '/images/editorial/blog-cloud-systems.jpg',
        imageAlt: 'Modern cloud infrastructure aisle representing secure, resilient server deployments',
        points: [
            {
                lead: 'Reproducible Docker builds, CI/CD automation, and hardened API boundaries included as standard practice.',
                strong: '',
                tail: '',
            },
            {
                lead: 'You retain ',
                strong:
                    '100% source code and intellectual property ownership with complete repository, cloud, and documentation handover',
                tail: ' after launch.',
            },
            {
                lead: 'Built on proven open-source stacks so your internal team can extend and scale without vendor lock-in.',
                strong: '',
                tail: '',
            },
        ],
    },
];

/**
 * Interactive 3-slide peek carousel adapting the "Choose ... as your Software
 * Engineering Partner" reference strictly into Codiora Tech's editorial sage palette.
 */
export default function EngineeringPartnerCarousel() {
    const prefersReducedMotion = useReducedMotion();
    const [activeIdx, setActiveIdx] = useState(0);
    const total = PARTNER_SLIDES.length;

    const goPrev = () => setActiveIdx((prev) => (prev === 0 ? total - 1 : prev - 1));
    const goNext = () => setActiveIdx((prev) => (prev === total - 1 ? 0 : prev + 1));

    // Order slides so the active slide appears first and the next slide peeks cleanly on the right
    const orderedSlides = [
        PARTNER_SLIDES[activeIdx],
        PARTNER_SLIDES[(activeIdx + 1) % total],
    ];

    return (
        <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-[#FAFBF8] border-t border-line/70 overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <ScrollReveal y={24} className="mb-10 sm:mb-12 max-w-3xl">
                    <h2 className="font-heading text-[2.1rem] sm:text-[2.85rem] lg:text-[3.2rem] font-semibold tracking-[-0.03em] leading-[1.12] text-[#0D1410]">
                        Choose Codiora Tech as your
                        <br className="hidden sm:block" /> Software Engineering Partner
                    </h2>
                </ScrollReveal>

                {/* Active Card + Right-Edge Peek Card (matching reference composition cleanly) */}
                <div className="relative overflow-hidden">
                    <motion.div
                        key={activeIdx}
                        initial={prefersReducedMotion ? false : { opacity: 0.72, x: 24 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.36, ease: EDITORIAL_EASE }}
                        className="flex gap-6 items-stretch"
                    >
                        {orderedSlides.map((slide, positionIdx) => {
                            const isPeek = positionIdx === 1;
                            return (
                                <article
                                    key={slide.id}
                                    aria-hidden={isPeek || undefined}
                                    onClick={isPeek ? goNext : undefined}
                                    className={`shrink-0 rounded-[24px] bg-gradient-to-br from-[#EAF3E4] via-[#F4F8F1] to-[#FFFFFF] border border-[#DCE7D4] p-6 sm:p-8 lg:p-10 shadow-soft flex flex-col md:flex-row gap-6 sm:gap-8 lg:gap-10 items-center ${
                                        isPeek
                                            ? 'hidden lg:flex lg:w-[78%] opacity-75 cursor-pointer hover:opacity-90 transition-opacity'
                                            : 'w-full lg:w-[78%]'
                                    }`}
                                >
                                    <div className="relative w-full md:w-[270px] lg:w-[290px] aspect-[4/3] md:aspect-[1/1.02] rounded-[20px] overflow-hidden border border-[#DCE7D4] bg-white shrink-0">
                                        <Image
                                            src={slide.image}
                                            alt={slide.imageAlt}
                                            fill
                                            sizes="(max-width: 768px) 100vw, 300px"
                                            className="object-cover"
                                        />
                                    </div>

                                    <div className="flex-1 min-w-0 space-y-5">
                                        <h3 className="font-heading text-xl sm:text-[1.6rem] font-semibold tracking-[-0.02em] text-[#0D1410]">
                                            {slide.title}
                                        </h3>

                                        <ul className="space-y-4">
                                            {slide.points.map((pt, i) => (
                                                <li
                                                    key={i}
                                                    className="flex items-start gap-3 text-sm sm:text-[15px] text-ink-secondary leading-[1.62]"
                                                >
                                                    <CheckCircle2
                                                        className="w-5 h-5 text-sage shrink-0 mt-0.5 stroke-[1.8]"
                                                        aria-hidden="true"
                                                    />
                                                    <span>
                                                        {pt.lead}
                                                        {pt.strong && (
                                                            <strong className="font-semibold text-[#0D1410]">
                                                                {pt.strong}
                                                            </strong>
                                                        )}
                                                        {pt.tail}
                                                    </span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </article>
                            );
                        })}
                    </motion.div>
                </div>

                {/* Controls Row: Centered Pagination Dots + Right Prev/Next Arrows */}
                <div className="mt-7 flex items-center justify-between gap-4">
                    <div className="hidden sm:block w-24" aria-hidden="true" />

                    <div className="flex items-center gap-2.5" role="tablist" aria-label="Partner slides">
                        {PARTNER_SLIDES.map((slide, idx) => {
                            const isActive = idx === activeIdx;
                            return (
                                <button
                                    key={slide.id}
                                    type="button"
                                    role="tab"
                                    aria-selected={isActive}
                                    aria-label={`Show slide ${idx + 1}: ${slide.title}`}
                                    onClick={() => setActiveIdx(idx)}
                                    className={`h-2.5 rounded-full transition-all duration-200 ${
                                        isActive
                                            ? 'w-7 bg-forest'
                                            : 'w-2.5 bg-[#C5D3BD] hover:bg-sage'
                                    }`}
                                />
                            );
                        })}
                    </div>

                    <div className="flex items-center gap-2.5">
                        <button
                            type="button"
                            onClick={goPrev}
                            aria-label="Previous slide"
                            className="w-10 h-10 rounded-full bg-white hover:bg-[#EAF3E4] border border-[#17221B]/25 hover:border-forest text-forest flex items-center justify-center transition-colors shadow-sm"
                        >
                            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                        </button>
                        <button
                            type="button"
                            onClick={goNext}
                            aria-label="Next slide"
                            className="w-10 h-10 rounded-full bg-white hover:bg-[#EAF3E4] border border-[#17221B]/25 hover:border-forest text-forest flex items-center justify-center transition-colors shadow-sm"
                        >
                            <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </button>
                    </div>
                </div>

                {/* Book A Call CTA */}
                <div className="mt-7 sm:mt-8">
                    <Link
                        href="/contact"
                        className="inline-flex items-center justify-center px-7 py-3 rounded-full bg-lime-brand hover:bg-[#CDE6B5] text-forest text-sm font-semibold transition-colors shadow-soft"
                    >
                        Book A Call
                    </Link>
                </div>
            </div>
        </section>
    );
}
