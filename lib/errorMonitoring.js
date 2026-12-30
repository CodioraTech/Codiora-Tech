/**
 * Client-side error monitoring helper for Codiora Tech.
 * Captures runtime errors cleanly without calling non-existent endpoints.
 */

export function captureException(error, context = {}) {
    if (typeof window === 'undefined') {
        console.error('[Codiora Server Error]', error, context);
        return;
    }

    if (process.env.NODE_ENV !== 'production') {
        console.error('[Codiora Client Error]', {
            message: error?.message || String(error),
            name: error?.name || 'Error',
            url: window.location.href,
            timestamp: new Date().toISOString(),
            context,
        });
    }
}

let initialized = false;

export function initErrorMonitoring() {
    if (typeof window === 'undefined' || initialized) return;
    initialized = true;

    window.addEventListener('error', (event) => {
        captureException(event.error || event.message, { source: 'window.onerror' });
    });

    window.addEventListener('unhandledrejection', (event) => {
        captureException(event.reason, { source: 'unhandledrejection' });
    });
}
