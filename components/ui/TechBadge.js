export default function TechBadge({ children, variant = 'light', className = '' }) {
    const styles = {
        light: 'bg-surface-muted border border-line text-forest',
        white: 'bg-white border border-line text-forest',
        dark: 'bg-white/10 border border-white/15 text-white/90',
        lime: 'bg-lime-soft border border-lime-border text-forest',
    };

    return (
        <span
            className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium tracking-tight whitespace-nowrap ${
                styles[variant] || styles.light
            } ${className}`}
        >
            {children}
        </span>
    );
}
