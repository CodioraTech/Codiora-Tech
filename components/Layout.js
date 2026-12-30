import { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import Navbar from './Navbar';
import Footer from './Footer';
import { ScrollProgressBar } from './ui/MotionPrimitives';

const LiveChat = dynamic(() => import('./LiveChat'), { ssr: false });

const Layout = ({ children }) => {
    const [shouldLoadChat, setShouldLoadChat] = useState(false);

    useEffect(() => {
        if ('requestIdleCallback' in window) {
            const idleId = window.requestIdleCallback(() => setShouldLoadChat(true), { timeout: 2200 });
            return () => window.cancelIdleCallback(idleId);
        } else {
            const timer = setTimeout(() => setShouldLoadChat(true), 1000);
            return () => clearTimeout(timer);
        }
    }, []);

    return (
        <div className="flex flex-col min-h-screen bg-white text-forest">
            <a
                href="#main-content"
                className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[120] focus:px-5 focus:py-3 focus:bg-forest focus:text-lime-brand focus:font-semibold focus:text-sm focus:rounded-full focus:shadow-elevated focus:outline-none focus:ring-2 focus:ring-lime-brand"
            >
                Skip to main content
            </a>
            <ScrollProgressBar />
            <Navbar />
            <main id="main-content" className="flex-grow">
                {children}
            </main>
            {shouldLoadChat && <LiveChat />}
            <Footer />
        </div>
    );
};

export default Layout;
