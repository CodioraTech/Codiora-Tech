import { Html, Head, Main, NextScript } from 'next/document';

export default function Document() {
    return (
        <Html lang="en" data-scroll-behavior="smooth">
            <Head>
                <link rel="icon" type="image/svg+xml" href="/images/logo/favicon.svg" />
                <link rel="icon" href="/favicon.ico" sizes="any" />
                <link rel="icon" type="image/png" href="/images/logo/profile-dark.png" />
                <link rel="apple-touch-icon" href="/images/logo/profile-dark.png" />
                <link rel="manifest" href="/site.webmanifest" />
                <meta name="theme-color" content="#17221B" />
            </Head>
            <body className="bg-white text-ink antialiased">
                <Main />
                <NextScript />
            </body>
        </Html>
    );
}
