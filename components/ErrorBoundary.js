import React from 'react';
import Link from 'next/link';
import { AlertTriangle } from 'lucide-react';
import { captureException } from '@/lib/errorMonitoring';

export default class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false, error: null };
    }

    static getDerivedStateFromError(error) {
        return { hasError: true, error };
    }

    componentDidCatch(error, errorInfo) {
        captureException(error, { componentStack: errorInfo?.componentStack });
    }

    render() {
        if (this.state.hasError) {
            return (
                <div className="min-h-[70vh] bg-canvas text-forest flex items-center justify-center p-6">
                    <div className="max-w-md w-full bg-white rounded-3xl p-8 border border-line shadow-card text-center">
                        <div className="w-14 h-14 rounded-2xl bg-lime-soft border border-lime-border text-forest flex items-center justify-center mx-auto mb-5">
                            <AlertTriangle className="w-6 h-6" aria-hidden="true" />
                        </div>
                        <h2 className="font-heading text-2xl font-bold text-forest mb-2">
                            Something went wrong
                        </h2>
                        <p className="text-ink-muted text-sm leading-relaxed mb-6">
                            An unexpected error occurred while rendering this view. Please try reloading or return to the homepage.
                        </p>
                        <div className="flex flex-wrap gap-3 justify-center">
                            <button
                                type="button"
                                onClick={() => this.setState({ hasError: false, error: null })}
                                className="px-5 py-2.5 rounded-full bg-forest hover:bg-forest-muted text-white font-semibold text-xs transition-colors"
                            >
                                Try Again
                            </button>
                            <Link
                                href="/"
                                className="px-5 py-2.5 rounded-full bg-surface-muted hover:bg-line text-forest font-semibold text-xs border border-line transition-colors"
                            >
                                Back to Home
                            </Link>
                        </div>
                    </div>
                </div>
            );
        }

        return this.props.children;
    }
}
