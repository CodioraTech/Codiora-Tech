import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { ScrollReveal } from '@/components/ui/MotionPrimitives';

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
 * Interactive 3-slide horizontal scroll-snap carousel matching Codiora Tech's
 * calm editorial typography and supporting smooth button, dot, and swipe scrolling.
 */
export default function EngineeringPartnerCarousel() {
    const prefersReducedMotion = useReducedMotion();
    const trackRef = useRef(null);
    const slideRefs = useRef([]);
    const [activeIdx, setActiveIdx] = useState(0);
    const total = PARTNER_SLIDES.length;

    const scrollToSlide = (idx) => {
        const clamped = ((idx % total) + total) % total;
        setActiveIdx(clamped);

        const track = trackRef.current;
        const targetCard = slideRefs.current[clamped];
        if (!track || !targetCard) return;

        track.scrollTo({
            left: targetCard.offsetLeft,
            behavior: prefersReducedMotion ? 'auto' : 'smooth',
        });
    };

    const goPrev = () => scrollToSlide(activeIdx - 1);
    const goNext = () => scrollToSlide(activeIdx + 1);

    // Sync active dot when the user scrolls or swipes horizontally
    useEffect(() => {
        const track = trackRef.current;
        if (!track) return;

        let rafId = null;
        const onScroll = () => {
            if (rafId) cancelAnimationFrame(rafId);
            rafId = requestAnimationFrame(() => {
                const currentLeft = track.scrollLeft;
                let closestIdx = 0;
                let minDist = Infinity;
                slideRefs.current.forEach((el, idx) => {
                    if (!el) return;
                    const dist = Math.abs(el.offsetLeft - currentLeft);
                    if (dist < minDist) {
                        minDist = dist;
                        closestIdx = idx;
                    }
                });
                setActiveIdx(closestIdx);
            });
        };

        track.addEventListener('scroll', onScroll, { passive: true });
        return () => {
            track.removeEventListener('scroll', onScroll);
            if (rafId) cancelAnimationFrame(rafId);
        };
    }, []);

    return (
        <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-[#FAFBF8] border-t border-line/70 overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <ScrollReveal
                    y={24}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center mb-12 sm:mb-14"
                >
                    <div className="lg:col-span-7">
                        <h2 className="font-heading text-[2.15rem] sm:text-[2.95rem] lg:text-[3.35rem] font-medium tracking-[-0.03em] leading-[1.12] text-[#0D1410]">
                            <span className="inline-block text-xs sm:text-[15px] font-normal text-ink-muted tracking-normal align-middle mr-6 sm:mr-12">
                                Why Partner
                            </span>
                            Choose Codiora Tech as your Software Engineering Partner
                        </h2>
                    </div>
                    <div className="lg:col-span-5 lg:flex lg:justify-end">
                        <p className="text-sm sm:text-[15px] text-ink-muted leading-[1.68] max-w-md">
                            Slide through how our engineers collaborate with your team to deliver maintainable software, practical AI workflows, and dependable cloud systems.
                        </p>
                    </div>
                </ScrollReveal>

                {/* True Smooth Horizontal Scroll-Snap Track */}
                <div
                    ref={trackRef}
                    tabIndex={0}
                    onKeyDown={(e) => {
                        if (e.key === 'ArrowRight') {
                            e.preventDefault();
                            goNext();
                        } else if (e.key === 'ArrowLeft') {
                            e.preventDefault();
                            goPrev();
                        }
                    }}
                    role="region"
                    aria-roledescription="carousel"
                    aria-label="Engineering partnership benefits"
                    className="relative flex gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth no-scrollbar pb-2 rounded-[26px]"
                >
                    {PARTNER_SLIDES.map((slide, idx) => (
                        <article
                            key={slide.id}
                            ref={(el) => {
                                slideRefs.current[idx] = el;
                            }}
                            onClick={() => {
                                if (idx !== activeIdx) scrollToSlide(idx);
                            }}
                            className={`snap-start shrink-0 w-full lg:w-[78%] rounded-[24px] bg-gradient-to-br from-[#EAF3E4] via-[#F4F8F1] to-[#FFFFFF] border p-6 sm:p-8 lg:p-10 shadow-soft flex flex-col md:flex-row gap-6 sm:gap-8 lg:gap-10 items-center transition-all duration-300 ${
                                idx === activeIdx
                                    ? 'border-[#C8DAC0] opacity-100'
                                    : 'border-[#E0E9DA] opacity-80 hover:opacity-100 cursor-pointer'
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
                                <h3 className="font-heading text-xl sm:text-[1.6rem] font-medium tracking-[-0.02em] text-[#0D1410]">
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
                    ))}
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
                                    onClick={() => scrollToSlide(idx)}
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
                        className="inline-flex items-center justify-center px-7 py-3 rounded-full bg-[#D5E8C7] hover:bg-lime-brand text-forest text-sm font-semibold transition-colors"
                    >
                        Book A Call
                    </Link>
                </div>
            </div>
        </section>
    );
}
