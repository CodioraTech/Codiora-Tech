import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

const VARIANTS = {
    primary:
        'bg-forest text-white border border-forest hover:bg-forest-muted shadow-soft',
    lime:
        'bg-[#CDE6B5] text-forest border border-[#CDE6B5] hover:bg-lime-brand hover:border-lime-brand shadow-soft',
    white:
        'bg-white text-forest border border-white hover:bg-[#CDE6B5] hover:border-[#CDE6B5] shadow-soft',
    secondary:
        'bg-white text-forest border border-line hover:border-forest/30 hover:bg-surface-muted',
    'ghost-dark':
        'bg-forest/20 text-white border border-white/35 hover:bg-forest/35 backdrop-blur-sm',
    ghost:
        'bg-transparent text-forest border border-transparent hover:bg-surface-muted',
};

const SIZES = {
    sm: 'px-4 py-2 text-xs gap-1.5',
    md: 'px-6 py-3 text-sm gap-2',
    lg: 'px-7 py-3.5 text-sm sm:text-base gap-2.5',
};

export default function Button({
    children,
    href,
    variant = 'primary',
    size = 'md',
    arrow = false,
    external = false,
    className = '',
    ...props
}) {
    const classes = `group inline-flex items-center justify-center font-semibold rounded-full transition-all duration-200 whitespace-nowrap select-none disabled:opacity-50 disabled:pointer-events-none ${
        VARIANTS[variant] || VARIANTS.primary
    } ${SIZES[size] || SIZES.md} ${className}`;

    const icon = arrow ? (
        external ? (
            <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" aria-hidden="true" />
        ) : (
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 shrink-0" aria-hidden="true" />
        )
    ) : null;

    if (href) {
        if (external || href.startsWith('http') || href.startsWith('mailto:') || href.startsWith('tel:')) {
            return (
                <a
                    href={href}
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className={classes}
                    {...props}
                >
                    <span>{children}</span>
                    {icon}
                </a>
            );
        }

        return (
            <Link href={href} className={classes} {...props}>
                <span>{children}</span>
                {icon}
            </Link>
        );
    }

    return (
        <button className={classes} {...props}>
            <span>{children}</span>
            {icon}
        </button>
    );
}
