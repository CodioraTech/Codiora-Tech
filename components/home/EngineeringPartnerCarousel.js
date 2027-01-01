import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { ScrollReveal } from '@/components/ui/MotionPrimitives';

const PARTNER_SLIDES = [
    {
        id: 'software-development',
        title: 'Elevate Your Software Development',
        image: '/images/why-partner/elevate-software-development.webp',
        imageAlt: 'Software engineer coding across dual monitors at a modern engineering workstation',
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
        image: '/images/why-partner/accelerate-ai-automation.webp',
        imageAlt: 'Two engineers collaborating over AI workflow architecture at a multi-screen workstation',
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
    {
        id: 'efficiency-without-compromise',
        title: 'Efficiency Without Compromise.',
        subtitle:
            'Achieve exceptional results through smarter engineering, efficient execution, and solutions built for long-term value.',
        image: '/images/why-partner/efficiency-without-compromise.webp',
        imageAlt: 'Quality check badge graphic over a team meeting reviewing engineering documents and charts',
        points: [
            {
                lead: '',
                strong: 'Smart Resource Optimization:',
                tail: ' We leverage modern technologies and efficient development practices to reduce unnecessary costs while maintaining high standards.',
            },
            {
                lead: '',
                strong: 'Built for Long-Term Value:',
                tail: ' We create reliable, scalable, and maintainable solutions that minimize technical debt and maximize your investment.',
            },
            {
                lead: '',
                strong: 'Quality Without Shortcuts:',
                tail: ' Every solution is carefully engineered with a focus on performance, security, and long-term reliability.',
            },
        ],
    },
];

const CARD_GAP_PX = 24; // Tailwind `gap-6`
const SOFT_EASE = [0.22, 1, 0.36, 1];
const LOOP_SLIDES = [
    ...PARTNER_SLIDES,
    { ...PARTNER_SLIDES[0], id: `${PARTNER_SLIDES[0].id}-clone`, isClone: true },
];

/**
 * Silky-smooth GPU-composited infinite-looping carousel.
 * Slide 3 peeks Slide 1 cleanly on its right edge, and advancing past Slide 3
 * glides softly forward into the cloned Slide 1 before silently resetting to index 0.
 */
export default function EngineeringPartnerCarousel() {
    const prefersReducedMotion = useReducedMotion();
    const firstCardRef = useRef(null);
    const [cardStep, setCardStep] = useState(0);
    const [displayIdx, setDisplayIdx] = useState(0);
    const [instant, setInstant] = useState(false);
    const isAnimatingRef = useRef(false);
    const total = PARTNER_SLIDES.length;

    const activeDotIdx = displayIdx % total;

    useEffect(() => {
        const el = firstCardRef.current;
        if (!el) return;

        const updateStep = () => {
            setCardStep(el.getBoundingClientRect().width + CARD_GAP_PX);
        };
        updateStep();

        if (typeof ResizeObserver !== 'undefined') {
            const observer = new ResizeObserver(updateStep);
            observer.observe(el);
            return () => observer.disconnect();
        }
        window.addEventListener('resize', updateStep);
        return () => window.removeEventListener('resize', updateStep);
    }, []);

    const goTo = (targetIdx) => {
        setInstant(false);
        setDisplayIdx(targetIdx);
    };

    const goNext = () => {
        if (isAnimatingRef.current) return;
        isAnimatingRef.current = true;
        setInstant(false);
        setDisplayIdx((prev) => (prev >= total ? 1 : prev + 1));
    };

    const goPrev = () => {
        if (isAnimatingRef.current) return;
        if (displayIdx === 0) {
            // Silently jump to clone position (showing Slide 1) then glide smoothly back to Slide 3
            setInstant(true);
            setDisplayIdx(total);
            requestAnimationFrame(() => {
                requestAnimationFrame(() => {
                    isAnimatingRef.current = true;
                    setInstant(false);
                    setDisplayIdx(total - 1);
                });
            });
            return;
        }
        isAnimatingRef.current = true;
        setInstant(false);
        setDisplayIdx((prev) => prev - 1);
    };

    const handleAnimationComplete = () => {
        isAnimatingRef.current = false;
        // Silently rewind from cloned Slide 1 back to real Slide 1 with zero visual jump
        if (displayIdx === total) {
            setInstant(true);
            setDisplayIdx(0);
        }
    };

    const translateX = cardStep > 0 ? -(displayIdx * cardStep) : 0;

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

                {/* Clipped GPU-composited infinite sliding viewport */}
                <div
                    role="region"
                    aria-roledescription="carousel"
                    aria-label="Engineering partnership benefits"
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
                    className="relative overflow-hidden rounded-[26px]"
                >
                    <motion.div
                        animate={{ x: translateX }}
                        transition={
                            instant || prefersReducedMotion
                                ? { duration: 0 }
                                : { duration: 0.78, ease: SOFT_EASE }
                        }
                        onAnimationComplete={handleAnimationComplete}
                        className="flex gap-6 will-change-transform"
                    >
                        {LOOP_SLIDES.map((slide, idx) => {
                            const isCurrent = idx === displayIdx || (displayIdx === total && idx === 0);
                            return (
                                <article
                                    key={slide.id}
                                    ref={idx === 0 ? firstCardRef : undefined}
                                    aria-hidden={slide.isClone || undefined}
                                    onClick={() => {
                                        if (!isCurrent) goNext();
                                    }}
                                    className={`shrink-0 w-full lg:w-[78%] rounded-[24px] bg-gradient-to-br from-[#EAF3E4] via-[#F4F8F1] to-[#FFFFFF] border p-6 sm:p-8 lg:p-10 shadow-soft flex flex-col md:flex-row gap-6 sm:gap-8 lg:gap-10 items-center transition-[opacity,border-color] duration-500 ${
                                        isCurrent
                                            ? 'border-[#C8DAC0] opacity-100'
                                            : 'border-[#E0E9DA] opacity-75 hover:opacity-95 cursor-pointer'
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
                                        <div className="space-y-2.5">
                                            <h3 className="font-heading text-xl sm:text-[1.6rem] font-medium tracking-[-0.02em] text-[#0D1410]">
                                                {slide.title}
                                            </h3>
                                            {slide.subtitle && (
                                                <p className="text-sm sm:text-[15px] text-ink-muted leading-[1.62] max-w-2xl">
                                                    {slide.subtitle}
                                                </p>
                                            )}
                                        </div>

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
                            const isActive = idx === activeDotIdx;
                            return (
                                <button
                                    key={slide.id}
                                    type="button"
                                    role="tab"
                                    aria-selected={isActive}
                                    aria-label={`Show slide ${idx + 1}: ${slide.title}`}
                                    onClick={() => goTo(idx)}
                                    className={`h-2.5 rounded-full transition-all duration-300 ${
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
