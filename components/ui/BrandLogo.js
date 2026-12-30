import Image from 'next/image';
import Link from 'next/link';

/**
 * Renders the official Codiora Tech transparent vector SVG brand mark.
 * - `variant="light"`: Dark forest (#17221B) + sage (#7E9279) for white/light backgrounds.
 * - `variant="dark"`: Pure white (#FFFFFF) + lime (#B8E986) for sage hero & dark surfaces,
 *   sitting cleanly directly on the surface without any white backdrop box.
 */
export default function BrandLogo({
    variant = 'light',
    size = 'md',
    href = '/',
    onClick,
    priority = false,
    className = '',
}) {
    const sizeClasses = {
        sm: 'h-6 sm:h-7 w-auto',
        md: 'h-7 sm:h-8 w-auto',
        lg: 'h-8 sm:h-9 w-auto',
    };

    const src =
        variant === 'dark'
            ? '/images/logo/logo-dark-bg.svg'
            : '/images/logo/logo-light-bg.svg';

    const inner = (
        <span
            className={`inline-flex items-center shrink-0 transition-opacity duration-200 hover:opacity-90 ${className}`}
        >
            <Image
                src={src}
                alt="Codiora Tech"
                width={324}
                height={68}
                unoptimized
                priority={priority}
                className={`${sizeClasses[size] || sizeClasses.md} object-contain select-none`}
            />
        </span>
    );

    if (!href) return inner;

    return (
        <Link
            href={href}
            onClick={onClick}
            aria-label="Codiora Tech — Home"
            className="inline-flex items-center rounded-lg focus-visible:outline-none"
        >
            {inner}
        </Link>
    );
}
