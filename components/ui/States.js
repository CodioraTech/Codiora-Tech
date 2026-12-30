import { AlertCircle, FolderOpen, Loader2 } from 'lucide-react';
import Button from './Button';

export function LoadingState({ label = 'Loading...' }) {
    return (
        <div
            role="status"
            aria-live="polite"
            className="flex flex-col items-center justify-center py-16 px-6 text-center bg-white border border-line rounded-3xl"
        >
            <Loader2 className="w-6 h-6 text-forest animate-spin mb-3" aria-hidden="true" />
            <p className="text-sm font-medium text-ink-muted">{label}</p>
        </div>
    );
}

export function ErrorState({
    title = 'Unable to load content',
    description = 'Please try again or reach out to our team if the issue persists.',
    onRetry,
    actionHref,
    actionLabel = 'Go to Contact',
}) {
    return (
        <div
            role="alert"
            className="flex flex-col items-center justify-center py-14 px-6 text-center bg-white border border-red-200 rounded-3xl max-w-xl mx-auto"
        >
            <div className="w-12 h-12 rounded-2xl bg-red-50 text-red-700 flex items-center justify-center mb-4">
                <AlertCircle className="w-6 h-6" aria-hidden="true" />
            </div>
            <h3 className="font-heading text-xl font-bold text-forest mb-2">{title}</h3>
            <p className="text-sm text-ink-muted max-w-md mb-6 leading-relaxed">{description}</p>
            <div className="flex flex-wrap justify-center gap-3">
                {onRetry && (
                    <Button type="button" onClick={onRetry} variant="primary" size="sm">
                        Try Again
                    </Button>
                )}
                {actionHref && (
                    <Button href={actionHref} variant="secondary" size="sm">
                        {actionLabel}
                    </Button>
                )}
            </div>
        </div>
    );
}

export function EmptyState({
    title = 'No items found',
    description = 'There are currently no published items matching this filter.',
    actionLabel,
    onAction,
    actionHref,
}) {
    return (
        <div className="flex flex-col items-center justify-center py-16 px-6 text-center bg-white border border-line rounded-3xl">
            <div className="w-12 h-12 rounded-2xl bg-surface-muted border border-line text-sage flex items-center justify-center mb-4">
                <FolderOpen className="w-6 h-6" aria-hidden="true" />
            </div>
            <h3 className="font-heading text-xl font-bold text-forest mb-2">{title}</h3>
            <p className="text-sm text-ink-muted max-w-md leading-relaxed">{description}</p>
            {(onAction || actionHref) && actionLabel && (
                <div className="mt-6">
                    {onAction ? (
                        <Button type="button" onClick={onAction} variant="secondary" size="sm">
                            {actionLabel}
                        </Button>
                    ) : (
                        <Button href={actionHref} variant="secondary" size="sm" arrow>
                            {actionLabel}
                        </Button>
                    )}
                </div>
            )}
        </div>
    );
}
