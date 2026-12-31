const fs = require('fs');
const path = require('path');

async function generate() {
    const { servicesData } = await import('../lib/services.js');
    const { portfolioProjects } = await import('../lib/portfolio.js');
    const { insightsList } = await import('../lib/insights.js');
    const { getOpenCareerSlugs } = await import('../lib/careers.js');

    const today = new Date().toISOString().split('T')[0];

    const mainRoutes = [
        { loc: '/', priority: '1.0', changefreq: 'weekly' },
        { loc: '/about', priority: '0.8', changefreq: 'monthly' },
        { loc: '/services', priority: '0.9', changefreq: 'weekly' },
        { loc: '/portfolio', priority: '0.9', changefreq: 'weekly' },
        { loc: '/contact', priority: '0.9', changefreq: 'monthly' },
        { loc: '/process', priority: '0.8', changefreq: 'monthly' },
        { loc: '/platform', priority: '0.7', changefreq: 'monthly' },
        { loc: '/expertise', priority: '0.8', changefreq: 'monthly' },
        { loc: '/partners', priority: '0.7', changefreq: 'monthly' },
        { loc: '/history', priority: '0.6', changefreq: 'monthly' },
        { loc: '/team', priority: '0.7', changefreq: 'monthly' },
        { loc: '/culture', priority: '0.7', changefreq: 'monthly' },
        { loc: '/careers', priority: '0.8', changefreq: 'weekly' },
        { loc: '/testimonials', priority: '0.7', changefreq: 'monthly' },
        { loc: '/blog', priority: '0.9', changefreq: 'weekly' },
        { loc: '/codecamp', priority: '0.7', changefreq: 'monthly' },
        { loc: '/internship', priority: '0.8', changefreq: 'weekly' },
        { loc: '/faq', priority: '0.8', changefreq: 'monthly' },
        { loc: '/pricing', priority: '0.8', changefreq: 'monthly' },
        { loc: '/leadership', priority: '0.7', changefreq: 'monthly' },
        { loc: '/why-us', priority: '0.8', changefreq: 'monthly' },
        { loc: '/standards', priority: '0.8', changefreq: 'monthly' },
        { loc: '/skills', priority: '0.8', changefreq: 'monthly' },
        { loc: '/partner-program', priority: '0.7', changefreq: 'monthly' },
        { loc: '/privacy-policy', priority: '0.5', changefreq: 'yearly' },
        { loc: '/nda', priority: '0.7', changefreq: 'monthly' },
        { loc: '/terms-conditions', priority: '0.5', changefreq: 'yearly' },
        { loc: '/refund-policy', priority: '0.5', changefreq: 'yearly' },
        { loc: '/sitemap', priority: '0.6', changefreq: 'monthly' },
    ];

    const serviceRoutes = [];
    Object.entries(servicesData).forEach(([slug, data]) => {
        serviceRoutes.push({
            loc: `/services/${slug}`,
            priority: data.isCore ? '0.9' : '0.8',
            changefreq: 'weekly',
        });
        if (data.subServices) {
            data.subServices.forEach((sub) => {
                serviceRoutes.push({
                    loc: `/services/${slug}/${sub.id}`,
                    priority: '0.7',
                    changefreq: 'monthly',
                });
            });
        }
    });

    const portfolioRoutes = portfolioProjects.map((project) => ({
        loc: `/portfolio/${project.slug}`,
        priority: '0.8',
        changefreq: 'monthly',
    }));

    const blogRoutes = insightsList.map((article) => ({
        loc: `/blog/${article.slug}`,
        priority: '0.8',
        changefreq: 'monthly',
    }));

    const careerRoutes = getOpenCareerSlugs().map((slug) => ({
        loc: `/careers/${slug}`,
        priority: '0.7',
        changefreq: 'monthly',
    }));

    const internshipRoutes = [
        'frontend-engineering',
        'backend-systems',
        'ai-data-science',
        'devops-engineer',
        'full-stack-developer',
    ].map((slug) => ({
        loc: `/internship/${slug}`,
        priority: '0.7',
        changefreq: 'monthly',
    }));

    const allUrls = [
        ...mainRoutes,
        ...serviceRoutes,
        ...portfolioRoutes,
        ...blogRoutes,
        ...careerRoutes,
        ...internshipRoutes,
    ];

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allUrls
    .map(
        (u) => `  <url>
    <loc>https://codioratech.com${u.loc}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
    )
    .join('\n')}
</urlset>
`;

    fs.writeFileSync(path.join(__dirname, '../public/sitemap.xml'), xml.trim() + '\n');
    console.log(`Generated public/sitemap.xml with ${allUrls.length} routes.`);
}

generate().catch((err) => {
    console.error('Failed to generate sitemap:', err);
    process.exit(1);
});
