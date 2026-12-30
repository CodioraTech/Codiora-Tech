import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

export default function Breadcrumbs({ items = [], flush = false, className = '' }) {
    if (!items || items.length === 0) return null;

    const normalizedItems = items
        .map((item) => ({
            label: item.label || item.name || '',
            href: item.href || item.url || '/',
        }))
        .filter((item, index) => {
            if (index === 0 && (item.label.toLowerCase() === 'home' || item.href === '/')) {
                return false;
            }
            return Boolean(item.label);
        });

    return (
        <nav
            aria-label="Breadcrumb"
            className={`${
                flush ? '' : 'w-full max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 pt-2 pb-4'
            } text-xs font-medium text-ink-muted ${className}`}
        >
            <ol className="flex items-center flex-wrap gap-1.5">
                <li>
                    <Link
                        href="/"
                        className="hover:text-forest transition-colors inline-flex items-center gap-1"
                    >
                        <span>Home</span>
                    </Link>
                </li>
                {normalizedItems.map((item, index) => {
                    const isLast = index === normalizedItems.length - 1;
                    return (
                        <li key={`${item.href}-${index}`} className="flex items-center gap-1.5">
                            <ChevronRight className="w-3.5 h-3.5 text-ink-muted/60" aria-hidden="true" />
                            {isLast ? (
                                <span className="text-forest font-semibold" aria-current="page">
                                    {item.label}
                                </span>
                            ) : (
                                <Link href={item.href} className="hover:text-forest transition-colors">
                                    {item.label}
                                </Link>
                            )}
                        </li>
                    );
                })}
            </ol>
        </nav>
    );
}
