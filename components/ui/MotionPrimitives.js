import { useEffect, useRef, useState } from 'react';
import {
    motion,
    useInView,
    useReducedMotion,
    useScroll,
    useSpring,
    useTransform,
} from 'framer-motion';

export const EDITORIAL_EASE = [0.22, 1, 0.36, 1];

/**
 * Subtle 2.5px spring-smoothed reading/scroll progress indicator pinned to the
 * top edge of the viewport across all pages.
 */
export function ScrollProgressBar() {
    const prefersReducedMotion = useReducedMotion();
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, {
        stiffness: 180,
        damping: 30,
        restDelta: 0.001,
    });

    if (prefersReducedMotion) return null;

    return (
        <motion.div
            aria-hidden="true"
            style={{ scaleX }}
            className="fixed top-0 left-0 right-0 h-[2.5px] z-[60] origin-left pointer-events-none bg-gradient-to-r from-[#4E6355] via-[#7E9279] to-[#B8E986]"
        />
    );
}

/**
 * Clean editorial scroll-triggered fade-and-rise wrapper.
 * GPU-composited (`opacity` + `transform`) with `once: true` so elements stay visible.
 */
export function ScrollReveal({
    children,
    delay = 0,
    duration = 0.6,
    y = 24,
    scale = 1,
    amount = 0.15,
    className = '',
}) {
    const prefersReducedMotion = useReducedMotion();

    if (prefersReducedMotion) {
        return <div className={className}>{children}</div>;
    }

    return (
        <motion.div
            initial={{ opacity: 0, y, scale }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount }}
            transition={{ duration, delay, ease: EDITORIAL_EASE }}
            className={className}
        >
            {children}
        </motion.div>
    );
}

/**
 * Coordinated parent container for staggered card grids and horizontal rows.
 */
export function StaggerContainer({
    children,
    stagger = 0.09,
    delayChildren = 0.04,
    amount = 0.12,
    className = '',
    ...props
}) {
    const prefersReducedMotion = useReducedMotion();

    if (prefersReducedMotion) {
        return (
            <div className={className} {...props}>
                {children}
            </div>
        );
    }

    return (
        <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount }}
            variants={{
                hidden: {},
                visible: {
                    transition: {
                        staggerChildren: stagger,
                        delayChildren,
                    },
                },
            }}
            className={className}
            {...props}
        >
            {children}
        </motion.div>
    );
}

/**
 * Child item paired with `StaggerContainer`.
 */
export function StaggerItem({ children, y = 22, className = '' }) {
    const prefersReducedMotion = useReducedMotion();

    if (prefersReducedMotion) {
        return <div className={className}>{children}</div>;
    }

    return (
        <motion.div
            variants={{
                hidden: { opacity: 0, y },
                visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.55, ease: EDITORIAL_EASE },
                },
            }}
            className={className}
        >
            {children}
        </motion.div>
    );
}

/**
 * Smooth scroll-linked vertical parallax offset relative to a non-static target container.
 */
export function ParallaxLayer({
    targetRef,
    from = 20,
    to = -20,
    className = '',
    children,
}) {
    const prefersReducedMotion = useReducedMotion();
    const { scrollYProgress } = useScroll({
        target: targetRef,
        offset: ['start end', 'end start'],
    });
    const y = useTransform(scrollYProgress, [0, 1], [from, to]);

    if (prefersReducedMotion) {
        return <div className={className}>{children}</div>;
    }

    return (
        <motion.div style={{ y }} className={className}>
            {children}
        </motion.div>
    );
}

/**
 * Scroll-triggered numeric counter for monumental display metrics (`04`, `08`, `100%`).
 * Renders the exact final formatted value on SSR and under `prefers-reduced-motion`
 * to prevent layout shift or hydration mismatch.
 */
export function AnimatedCounter({ target, padZero = false, suffix = '' }) {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, amount: 0.4 });
    const prefersReducedMotion = useReducedMotion();

    const format = (num) => {
        const rounded = Math.round(num);
        const str = padZero && rounded < 10 ? `0${rounded}` : String(rounded);
        return `${str}${suffix}`;
    };

    const [display, setDisplay] = useState(() => format(target));
    const hasAnimatedRef = useRef(false);

    useEffect(() => {
        if (prefersReducedMotion || !inView || hasAnimatedRef.current) return;
        hasAnimatedRef.current = true;

        const durationMs = 950;
        const start = performance.now();
        let rafId = 0;

        const tick = (now) => {
            const elapsed = Math.min(1, (now - start) / durationMs);
            // Smooth cubic ease-out
            const eased = 1 - Math.pow(1 - elapsed, 3);
            setDisplay(format(eased * target));
            if (elapsed < 1) {
                rafId = requestAnimationFrame(tick);
            } else {
                setDisplay(format(target));
            }
        };

        setDisplay(format(0));
        rafId = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(rafId);
    }, [inView, prefersReducedMotion, target, padZero, suffix]);

    return (
        <span ref={ref} className="tabular-nums">
            {display}
        </span>
    );
}
