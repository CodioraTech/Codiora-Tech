import { Html, Head, Main, NextScript } from 'next/document';

export default function Document() {
    return (
        <Html lang="en" data-scroll-behavior="smooth">
            <Head>
                <link rel="icon" type="image/svg+xml" href="/images/logo/favicon.svg?v=3" />
                <link rel="icon" type="image/png" sizes="48x48" href="/icon.png?v=3" />
                <link rel="shortcut icon" href="/favicon.ico?v=3" />
                <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png?v=3" />
                <link rel="manifest" href="/site.webmanifest?v=3" />
                <meta name="theme-color" content="#17221B" />
            </Head>
            <body className="bg-white text-ink antialiased">
                <Main />
                <NextScript />
            </body>
        </Html>
    );
}
