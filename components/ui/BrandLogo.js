import Image from 'next/image';
import Link from 'next/link';
import logoAsset from '@/public/Codiora Tech logo.png';

/**
 * Preserves the exact original Codiora Tech brand logo asset without distortion.
 * The source PNG contains generous surrounding white margin; we crop cleanly
 * via uniform scaling inside an overflow-hidden frame (preserving exact 1:1
 * aspect ratio) and blend its white canvas seamlessly on light surfaces.
 * On dark surfaces (`variant="dark"`), it sits inside a clean white pill frame
 * so the original mark and wordmark colors remain untouched and legible.
 */
export default function BrandLogo({
    variant = 'light',
    size = 'md',
    href = '/',
    onClick,
    priority = false,
    className = '',
}) {
    const frameClasses = {
        sm: 'h-9 w-[132px]',
        md: 'h-10 sm:h-11 w-[148px] sm:w-[168px]',
        lg: 'h-12 w-[184px]',
    };

    const inner = (
        <span
            className={`inline-flex items-center justify-center shrink-0 transition-opacity duration-200 hover:opacity-90 ${
                variant === 'dark'
                    ? 'bg-white rounded-xl px-3 py-1.5 shadow-sm'
                    : ''
            } ${className}`}
        >
            <span
                className={`relative block overflow-hidden ${
                    frameClasses[size] || frameClasses.md
                }`}
            >
                <Image
                    src={logoAsset}
                    alt="Codiora Tech"
                    priority={priority}
                    className={`h-full w-full object-contain scale-[1.72] origin-center select-none ${
                        variant === 'light' ? 'mix-blend-multiply' : ''
                    }`}
                />
            </span>
        </span>
    );

    if (!href) return inner;

    return (
        <Link
            href={href}
            onClick={onClick}
            aria-label="Codiora Tech — Home"
            className="inline-flex items-center rounded-xl focus-visible:outline-none"
        >
            {inner}
        </Link>
    );
}
