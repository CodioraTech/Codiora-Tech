import Head from 'next/head';
import { SITE_CONFIG } from '@/lib/siteConfig';

export default function SEO({
    title = 'Codiora Tech | Software Development & AI Engineering',
    description = SITE_CONFIG.description,
    canonicalPath = '/',
    ogType = 'website',
    ogImage = SITE_CONFIG.ogImage,
    ogImageWidth = 1200,
    ogImageHeight = 630,
    ogImageAlt,
    keywords,
    articleMeta,
    breadcrumbs,
    faqSchema,
    articleSchema,
    serviceSchema,
    schemaData,
    noindex = false,
}) {
    const cleanPath = (canonicalPath || '/').split('?')[0].replace(/\/+$/, '') || '/';
    const canonicalUrl = `${SITE_CONFIG.domain}${cleanPath === '/' ? '' : cleanPath}`;
    const fullOgImage = ogImage.startsWith('http') ? ogImage : `${SITE_CONFIG.domain}${ogImage}`;
    const keywordsContent = Array.isArray(keywords)
        ? keywords.filter(Boolean).join(', ')
        : typeof keywords === 'string'
        ? keywords.trim()
        : '';

    let finalTitle = title;
    if (finalTitle.length > 65) {
        finalTitle = `${finalTitle.slice(0, 62).trim()}...`;
    }
    const resolvedImageAlt = ogImageAlt || finalTitle;

    let finalDesc = description;
    if (finalDesc.length > 160) {
        finalDesc = `${finalDesc.slice(0, 157).trim()}...`;
    }

    // Build BreadcrumbList JSON-LD
    let breadcrumbJsonLd = null;
    if (breadcrumbs && breadcrumbs.length > 0) {
        const cleanBreadcrumbs = breadcrumbs
            .map((b) => ({
                name: b.name || b.label || '',
                url: b.url || b.href || '/',
            }))
            .filter((b, idx) => !(idx === 0 && (b.name.toLowerCase() === 'home' || b.url === '/')));

        if (cleanBreadcrumbs.length > 0) {
            breadcrumbJsonLd = {
                '@context': 'https://schema.org',
                '@type': 'BreadcrumbList',
                itemListElement: [
                    {
                        '@type': 'ListItem',
                        position: 1,
                        name: 'Home',
                        item: SITE_CONFIG.domain,
                    },
                    ...cleanBreadcrumbs.map((b, idx) => ({
                        '@type': 'ListItem',
                        position: idx + 2,
                        name: b.name,
                        item: b.url.startsWith('http') ? b.url : `${SITE_CONFIG.domain}${b.url}`,
                    })),
                ],
            };
        }
    }

    // Support both direct `faqSchema` and `schemaData.faqItems`
    let resolvedFaqSchema = faqSchema || null;
    if (!resolvedFaqSchema && schemaData?.faqItems?.length > 0) {
        resolvedFaqSchema = {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: schemaData.faqItems.map((item) => ({
                '@type': 'Question',
                name: item.q || item.question,
                acceptedAnswer: {
                    '@type': 'Answer',
                    text: item.a || item.answer,
                },
            })),
        };
    }

    return (
        <Head>
            <title>{finalTitle}</title>
            <meta name="description" content={finalDesc} />
            {keywordsContent && <meta name="keywords" content={keywordsContent} />}
            <meta name="robots" content={noindex ? 'noindex, nofollow' : 'index, follow'} />
            <link rel="canonical" href={canonicalUrl} />

            {/* Open Graph */}
            <meta property="og:type" content={ogType} />
            <meta property="og:site_name" content={SITE_CONFIG.name} />
            <meta property="og:url" content={canonicalUrl} />
            <meta property="og:title" content={finalTitle} />
            <meta property="og:description" content={finalDesc} />
            <meta property="og:image" content={fullOgImage} />
            <meta property="og:image:width" content={String(ogImageWidth)} />
            <meta property="og:image:height" content={String(ogImageHeight)} />
            <meta property="og:image:alt" content={resolvedImageAlt} />
            {ogType === 'article' && articleMeta?.publishedTime && (
                <meta property="article:published_time" content={articleMeta.publishedTime} />
            )}
            {ogType === 'article' && articleMeta?.modifiedTime && (
                <meta property="article:modified_time" content={articleMeta.modifiedTime} />
            )}
            {ogType === 'article' && articleMeta?.section && (
                <meta property="article:section" content={articleMeta.section} />
            )}
            {ogType === 'article' && articleMeta?.author && (
                <meta property="article:author" content={articleMeta.author} />
            )}

            {/* Twitter / X */}
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:site" content="@codioratech" />
            <meta name="twitter:creator" content="@codioratech" />
            <meta name="twitter:title" content={finalTitle} />
            <meta name="twitter:description" content={finalDesc} />
            <meta name="twitter:image" content={fullOgImage} />
            <meta name="twitter:image:alt" content={resolvedImageAlt} />

            {breadcrumbJsonLd && (
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, '\\u003c') }}
                />
            )}

            {resolvedFaqSchema && (
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(resolvedFaqSchema).replace(/</g, '\\u003c') }}
                />
            )}

            {articleSchema && (
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema).replace(/</g, '\\u003c') }}
                />
            )}

            {serviceSchema && (
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema).replace(/</g, '\\u003c') }}
                />
            )}
        </Head>
    );
}
