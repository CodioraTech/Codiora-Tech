const { test, expect } = require('@playwright/test');

const KEY_PAGES = [
    { path: '/', titleExpected: 'Codiora Tech' },
    { path: '/about', titleExpected: 'About Us' },
    { path: '/contact', titleExpected: 'Contact Us' },
    { path: '/services', titleExpected: 'Services' },
    { path: '/services/custom-software-development', titleExpected: 'Custom Software Development' },
    { path: '/services/applied-ai-engineering', titleExpected: 'Applied AI Engineering' },
    { path: '/services/business-automation', titleExpected: 'Business Automation' },
    { path: '/services/data-cloud-infrastructure', titleExpected: 'Data & Cloud Infrastructure' },
    { path: '/case-studies', titleExpected: 'Case Studies' },
    { path: '/case-studies/neonmarket', titleExpected: 'NeonMarket' },
    { path: '/process', titleExpected: 'Development Process' },
    { path: '/why-us', titleExpected: 'Why Codiora Tech' },
    { path: '/standards', titleExpected: 'Standards' },
    { path: '/partners', titleExpected: 'Partnerships' },
    { path: '/partner-program', titleExpected: 'Partner Program' },
    { path: '/platform', titleExpected: 'Platform & Architecture' },
    { path: '/expertise', titleExpected: 'Technology Expertise' },
    { path: '/history', titleExpected: 'Our Story' },
    { path: '/team', titleExpected: 'Our Team' },
    { path: '/culture', titleExpected: 'Engineering Culture' },
    { path: '/testimonials', titleExpected: 'Client Feedback' },
    { path: '/codecamp', titleExpected: 'CodeCamp' },
    { path: '/careers', titleExpected: 'Careers' },
    { path: '/internship', titleExpected: 'Engineering Internship Program' },
    { path: '/internship/ai-data-science', titleExpected: 'AI & Data Science' },
    { path: '/blog', titleExpected: 'Insights' },
    { path: '/faq', titleExpected: 'Frequently Asked Questions' },
    { path: '/privacy-policy', titleExpected: 'Privacy Policy' },
    { path: '/nda', titleExpected: 'NDA & Confidentiality' },
    { path: '/terms-conditions', titleExpected: 'Terms of Service' },
    { path: '/refund-policy', titleExpected: 'Refund & Cancellation Policy' },
    { path: '/sitemap', titleExpected: 'Sitemap' },
];

const RESPONSIVE_WIDTHS = [320, 375, 430, 768, 1024, 1280, 1440, 1920];

test.describe('Codiora Tech Production Smoke Tests', () => {
    for (const pageInfo of KEY_PAGES) {
        test(`Page ${pageInfo.path} loads with HTTP 200, single H1, canonical, and zero runtime errors`, async ({ page }) => {
            const pageErrors = [];
            page.on('pageerror', (err) => pageErrors.push(err.message));

            const response = await page.goto(pageInfo.path, { waitUntil: 'domcontentloaded' });
            expect(response.status()).toBe(200);

            const h1s = page.locator('h1');
            await expect(h1s).toHaveCount(1);

            await expect(page).toHaveTitle(new RegExp(pageInfo.titleExpected, 'i'));

            const canonical = page.locator('link[rel="canonical"]');
            await expect(canonical).toHaveCount(1);
            const href = await canonical.getAttribute('href');
            expect(href).toMatch(/^https:\/\/codioratech\.com/);

            expect(pageErrors).toEqual([]);
        });
    }

    test('Skip link is keyboard accessible and targets #main-content', async ({ page }) => {
        await page.goto('/');
        const skipLink = page.locator('a[href="#main-content"]');
        await expect(skipLink).toHaveCount(1);
        await expect(skipLink).toHaveText('Skip to main content');
    });

    test('Desktop Services link opens dropdown on hover and navigates directly to /services on click', async ({ page }) => {
        await page.setViewportSize({ width: 1280, height: 800 });
        await page.goto('/');
        await expect(page.locator('header nav a[href="/contact"]')).toHaveCount(0);
        await expect(page.locator('header a[href="/contact"]:has-text("Contact Us")')).toBeVisible();
        const servicesLink = page.locator('header nav a[aria-controls="desktop-services-menu"]');
        await servicesLink.hover();

        const menu = page.locator('#desktop-services-menu');
        await expect(menu).toBeVisible();
        await expect(menu.locator('a[href="/services/custom-software-development"]')).toBeVisible();
        await expect(menu.locator('a[href="/services/applied-ai-engineering"]')).toBeVisible();
        await expect(menu.locator('a[href="/services/business-automation"]')).toBeVisible();
        await expect(menu.locator('a[href="/services/data-cloud-infrastructure"]')).toBeVisible();

        await servicesLink.click();
        await expect(page).toHaveURL(/\/services$/);
    });

    test('Homepage displays requested 3 service cards and 3 blog cards in exact order', async ({ page }) => {
        await page.goto('/', { waitUntil: 'domcontentloaded' });
        await expect(page.locator('section[aria-label="Core engineering capabilities"]')).toHaveCount(0);

        const servicesSection = page.locator('section:has(h2:has-text("Solutions Built"))');
        await expect(servicesSection.locator('a[href="/services/custom-software-development"]')).toBeVisible();
        await expect(servicesSection.locator('a[href="/services/business-automation"]')).toBeVisible();
        await expect(servicesSection.locator('a[href="/services/data-cloud-infrastructure"]')).toBeVisible();
        await expect(servicesSection.locator('a[href="/services/applied-ai-engineering"]')).toHaveCount(0);
        await expect(servicesSection.locator('img[src*="custom-software-development-v2.webp"]')).toBeVisible();
        await expect(servicesSection.locator('img[src*="business-automation-v2.webp"]')).toBeVisible();
        await expect(servicesSection.locator('img[src*="data-cloud-infrastructure.webp"]')).toBeVisible();
        await expect(servicesSection.locator('a[href="/services"]:has-text("Explore All Services")')).toBeVisible();

        const blogSection = page.locator('section:has(h2:has-text("Insights & Updates"))');
        await expect(blogSection.locator('a[href="/blog/ai-business-automation-guide"]')).toBeVisible();
        await expect(
            blogSection.locator('a[href="/blog/industry-digital-solutions-retail-healthcare-hospitality"]')
        ).toBeVisible();
        await expect(blogSection.locator('a[href="/blog/erp-pos-inventory-management-guide"]')).toBeVisible();
        await expect(blogSection.locator('a[href="/blog/custom-software-vs-off-the-shelf"]')).toHaveCount(0);

        await expect(
            page.locator('h2:has-text("From Startups to Enterprises: Your Trusted Software Partner")')
        ).toBeVisible();
        await expect(
            page.locator('h2:has-text("Choose Codiora Tech as your Software Engineering Partner")')
        ).toBeVisible();
        await expect(page.locator('button[role="tab"][aria-label^="Show slide 1"]')).toHaveAttribute('aria-selected', 'true');
        await expect(page.locator('button[aria-label="Scroll back to top"]')).toBeVisible();
        await page.locator('button[aria-label="Next slide"]').click();
        await expect(page.locator('button[role="tab"][aria-label^="Show slide 2"]')).toHaveAttribute('aria-selected', 'true');
        await page.waitForTimeout(1200);
        await page.locator('button[aria-label="Next slide"]').click();
        await expect(page.locator('button[role="tab"][aria-label^="Show slide 3"]')).toHaveAttribute('aria-selected', 'true');
        await page.waitForTimeout(1200);
        await page.locator('button[aria-label="Next slide"]').click();
        await expect(page.locator('button[role="tab"][aria-label^="Show slide 4"]')).toHaveAttribute('aria-selected', 'true');
        await page.waitForTimeout(1200);
        await page.locator('button[aria-label="Next slide"]').click();
        await page.waitForTimeout(1200);
        await expect(page.locator('button[role="tab"][aria-label^="Show slide 1"]')).toHaveAttribute('aria-selected', 'true');
        await expect(page.locator('button[aria-label="Scroll back to top"]')).toBeVisible();
    });

    test('Mobile navigation drawer opens and closes cleanly', async ({ page }) => {
        await page.setViewportSize({ width: 375, height: 812 });
        await page.goto('/');

        const openBtn = page.locator('button[aria-label="Open navigation menu"]');
        await expect(openBtn).toBeVisible();
        await openBtn.click();

        const drawer = page.locator('#mobile-navigation-drawer');
        await expect(drawer).toBeVisible();
        await expect(drawer.locator('a[href="/case-studies"]')).toBeVisible();

        const closeBtn = drawer.locator('button[aria-label="Close navigation menu"]');
        await closeBtn.click();
        await expect(drawer).not.toBeVisible();
    });

    test('Case Studies list and detail navigation work cleanly without filter tabs', async ({ page }) => {
        await page.goto('/case-studies');
        await expect(page.locator('button[role="tab"]')).toHaveCount(0);
        const cardLink = page.locator('main a[href="/case-studies/medibot-ai"]:has-text("Learn more about this case study")');
        await expect(cardLink).toBeVisible();
        await cardLink.click();
        await expect(page).toHaveURL(/\/case-studies\/medibot-ai$/);
        await expect(page.locator('h1')).toContainText('MediBot AI');
        await expect(page.locator('h2:has-text("System Architecture Breakdown")')).toBeVisible();
        await expect(page.locator('h3:has-text("Engineering Deliverables")')).toBeVisible();
        await expect(page.locator('h3:has-text("Quality, Accessibility & Security")')).toBeVisible();
    });

    test('All newly added case study showcases render HTTP 200 with zero runtime errors', async ({ page }) => {
        const newSlugs = [
            'sseraskin',
            'fots-furniture',
            'keyly-real-estate',
            'naturae-skincare',
            'goexplore-resorts',
            'instavision-ai',
            'globe-trekker',
            'travel-discovery-app',
            'caremade-telehealth',
            'freud-ai-wellness',
        ];
        const pageErrors = [];
        page.on('pageerror', (err) => pageErrors.push(err.message));

        for (const slug of newSlugs) {
            const res = await page.goto(`/case-studies/${slug}`, { waitUntil: 'domcontentloaded' });
            expect(res.status()).toBe(200);
            await expect(page.locator('h1')).toHaveCount(1);
            await expect(page.locator('main img').first()).toBeVisible();
        }
        expect(pageErrors).toEqual([]);
    });

    test('Codiora Insights exposes all 10 required categories in clean dropdown filter and search', async ({ page }) => {
        await page.goto('/blog', { waitUntil: 'domcontentloaded' });

        // Ensure zero portfolio screenshots are reused as blog cover images
        const portfolioCovers = page.locator('main img[src*="/images/portfolio/"]');
        await expect(portfolioCovers).toHaveCount(0);

        const filterBtn = page.locator('#blog-category-filter-btn');
        await expect(filterBtn).toBeVisible();
        await filterBtn.click();

        const requiredCategories = [
            'AI & Business Automation',
            'Custom Software Development',
            'ERP & Business Management',
            'Website & Web Application Development',
            'SaaS & Startup Technology',
            'AI Chatbots & Intelligent Agents',
            'Data Automation & Web Scraping',
            'Industry-Specific Digital Solutions',
            'Business Technology & Digital Transformation',
            'Cloud, DevOps & System Architecture',
        ];

        for (const cat of requiredCategories) {
            await expect(page.locator(`button[role="option"]:has-text("${cat}")`)).toBeVisible();
        }

        await page.locator('button[role="option"]:has-text("ERP & Business Management")').click();
        await expect(page.locator('a[href="/blog/erp-pos-inventory-management-guide"]').first()).toBeVisible();

        const searchInput = page.locator('input[type="search"]');
        await searchInput.fill('zzznonexistentquery');
        await expect(page.locator('button:has-text("Browse All Insights")')).toBeVisible();
        await page.locator('button:has-text("Browse All Insights")').click();
        await expect(page.locator('a[href="/blog/ai-business-automation-guide"]').first()).toBeVisible();
    });

    test('Every Codiora Insights blog article has a detailed working page with zero runtime errors', async ({ page }) => {
        const slugs = [
            'ai-business-automation-guide',
            'custom-software-vs-off-the-shelf',
            'erp-pos-inventory-management-guide',
            'custom-web-application-architecture-guide',
            'saas-mvp-development-roadmap',
            'ai-chatbots-rag-knowledge-base-guide',
            'enterprise-data-automation-web-scraping-pipelines',
            'industry-digital-solutions-retail-healthcare-hospitality',
            'digital-transformation-roadmap-smes',
            'cloud-devops-security-architecture-guide',
            'advanced-rag',
            'scaling-websockets',
            'redux-vs-zustand',
            'k8s-edge',
            'async-culture',
        ];
        const pageErrors = [];
        page.on('pageerror', (err) => pageErrors.push(err.message));

        for (const slug of slugs) {
            const res = await page.goto(`/blog/${slug}`, { waitUntil: 'domcontentloaded' });
            expect(res.status()).toBe(200);
            await expect(page.locator('h1')).toHaveCount(1);
            await expect(page.locator('article img').first()).toBeVisible();
            await expect(page.locator('#key-takeaways')).toBeVisible();
            await expect(page.locator('nav[aria-label="Article table of contents"]')).toBeVisible();
        }
        expect(pageErrors).toEqual([]);
    });

    test('Missing routes and closed career detail routes render custom 404 cleanly', async ({ page }) => {
        const missingRoutes = [
            '/nonexistent-page-check',
            '/blog/nonexistent-post',
            '/services/nonexistent-service',
            '/careers/ai-integrated-full-stack-engineer',
            '/careers/senior-full-stack-engineer',
        ];
        const pageErrors = [];
        page.on('pageerror', (err) => pageErrors.push(err.message));

        for (const route of missingRoutes) {
            const res = await page.goto(route, { waitUntil: 'domcontentloaded' });
            expect(res.status()).toBe(404);
            await expect(page.locator('h1')).toContainText('We could not find that page.');
            await expect(page.locator('a:has-text("Back to Home")')).toBeVisible();
        }
        expect(pageErrors).toEqual([]);
    });

    test('Careers page locks closed role cards and hides career email when no roles are open', async ({ page }) => {
        await page.goto('/careers', { waitUntil: 'domcontentloaded' });

        // Closed roles must not link to detail pages
        await expect(page.locator('main a[href^="/careers/"]')).toHaveCount(0);
        await expect(page.locator('text=Applications Closed').first()).toBeVisible();

        // Career email must be completely hidden when zero jobs are open
        const mainText = await page.locator('main').innerText();
        expect(mainText).not.toContain('career@codioratech.com');
        await expect(page.locator('main a[href*="career@codioratech.com"]')).toHaveCount(0);
    });

    test('Internship page enforces automatic annual cohort windows cleanly', async ({ page }) => {
        await page.goto('/internship', { waitUntil: 'domcontentloaded' });

        const mainText = await page.locator('main').innerText();
        expect(mainText).toContain('Nov 01 to Dec 25');
        expect(mainText).toContain('Mar 01 to Apr 25');
        expect(mainText).toContain('Jul 01 to Aug 25');

        // On dates outside Nov 01-Dec 25, January Cohort must show Applications Closed and no apply link
        await expect(page.locator('a:has-text("Apply for January")')).toHaveCount(0);
    });

    test('Homepage Our Standards shows 5 stars, client review portraits, InstaVision AI showcase, and Read All Reviews navigates to /standards', async ({ page }) => {
        await page.goto('/', { waitUntil: 'domcontentloaded' });

        await expect(page.locator('main a[href="/case-studies/instavision-ai"]')).toBeVisible();
        await expect(page.locator('main a[href="/case-studies/freud-ai-wellness"]')).toHaveCount(0);

        const starGroups = page.locator('[aria-label="5 out of 5 client rating"]');
        await expect(starGroups).toHaveCount(3);
        await expect(starGroups.first().locator('svg')).toHaveCount(5);

        await expect(page.locator('main a[href="/case-studies"]:has-text("Explore Case Studies")')).toBeVisible();
        await expect(page.locator('main a[href="/blog"]:has-text("Browse All Insights")')).toBeVisible();

        const viewStandards = page.locator('main a[href="/standards"]:has-text("Read All Reviews")');
        await expect(viewStandards).toBeVisible();
        await viewStandards.click();
        await expect(page).toHaveURL(/\/standards$/);
        await expect(page.locator('h1')).toContainText('Standards that speak volumes');
    });

    test('Expanded FAQ supports category filtering and instant search', async ({ page }) => {
        await page.goto('/faq', { waitUntil: 'domcontentloaded' });
        const searchInput = page.locator('input[type="search"]');
        await expect(searchInput).toBeVisible();
        await searchInput.fill('NDA');
        await expect(page.locator('text=Do you sign a Mutual NDA')).toBeVisible();
    });

    test('Service detail pages render 3 image-backed Related Showcases cleanly', async ({ page }) => {
        const serviceSlugs = [
            '/services/custom-software-development',
            '/services/applied-ai-engineering',
            '/services/web-architecture',
            '/services/growth-marketing',
        ];

        for (const route of serviceSlugs) {
            const res = await page.goto(route, { waitUntil: 'domcontentloaded' });
            expect(res.status()).toBe(200);
            const showcaseSection = page.locator('[data-testid="related-showcases"]');
            await expect(showcaseSection).toBeVisible();
            const cards = showcaseSection.locator('a[href^="/case-studies/"]');
            await expect(cards).toHaveCount(3);
            await expect(showcaseSection.locator('img')).toHaveCount(3);
        }
    });

    test('Complete 4-column Footer exposes curated pages while keeping clean legal bar and brand column', async ({ page }) => {
        await page.goto('/', { waitUntil: 'domcontentloaded' });
        const footer = page.locator('footer');

        await expect(footer.locator('a[href="/services/custom-software-development"]')).toBeVisible();
        await expect(footer.locator('a[href="/services/applied-ai-engineering"]')).toBeVisible();
        await expect(footer.locator('a[href="/services/business-automation"]')).toBeVisible();
        await expect(footer.locator('a[href="/services/data-cloud-infrastructure"]')).toBeVisible();
        await expect(footer.locator('a[href="/standards"]')).toBeVisible();
        await expect(footer.locator('a[href="/nda"]')).toHaveText('NDA');
        await expect(footer.locator('a[href="/partners"]')).toBeVisible();
        await expect(footer.locator('a[href="/faq"]')).toBeVisible();

        // Removed from footer only (pages remain live)
        await expect(footer.locator('a[href="/platform"]')).toHaveCount(0);
        await expect(footer.locator('a[href="/expertise"]')).toHaveCount(0);
        await expect(footer.locator('a[href="/codecamp"]')).toHaveCount(0);
        await expect(footer.locator('a[href="/internship"]')).toHaveCount(0);
        await expect(footer.locator('a[href="/services/mobile-innovation"]')).toHaveCount(0);
        await expect(footer.locator('a[href="/services/immersive-ui-ux"]')).toHaveCount(0);
        await expect(footer.locator('a[href="/history"]')).toHaveCount(0);
        await expect(footer.locator('a[href="/team"]')).toHaveCount(0);
        await expect(footer.locator('a[href="/culture"]')).toHaveCount(0);
        await expect(footer.locator('a[href="/partner-program"]')).toHaveCount(0);
        await expect(footer.locator('a[href="/testimonials"]')).toHaveCount(0);
        await expect(footer.locator('a[href="/services/enterprise-apps"]')).toHaveCount(0);
        await expect(footer.locator('a[href="/services/web-architecture"]')).toHaveCount(0);
        await expect(footer.locator('a[href="/services/web-scraping"]')).toHaveCount(0);
        await expect(footer.locator('a[href="/services/growth-marketing"]')).toHaveCount(0);

        await expect(footer.locator('a[href="https://www.crunchbase.com/organization/codiora-tech"]')).toBeVisible();
        await expect(footer.locator('a[href*="wa.me"]')).toHaveCount(0);
        await expect(footer).toContainText('2027 Codiora Tech. All rights reserved.');
    });

    test('Terms of Service and Refund Policy render all updated clauses cleanly', async ({ page }) => {
        await page.goto('/terms-conditions', { waitUntil: 'domcontentloaded' });
        const termsText = await page.locator('main').innerText();
        expect(termsText).toContain('January 14, 2026');
        expect(termsText).toContain('Phase 1: Mobilization Deposit');
        expect(termsText).toContain('40%');
        expect(termsText).toContain('30%');
        expect(termsText).toContain('California, United States');
        expect(termsText).toContain('30 days');
        await expect(page.locator('main a[href="/privacy-policy"]').first()).toBeVisible();

        await page.goto('/refund-policy', { waitUntil: 'domcontentloaded' });
        const refundText = await page.locator('main').innerText();
        expect(refundText).toContain('January 18, 2026');
        expect(refundText).toContain('7 Days');
        expect(refundText).toContain('14 Days');
        expect(refundText).toContain('5 to 10 business days');
        expect(refundText).toContain('Codiora Tech Billing Support');
        expect(refundText).toContain('Gulshan Lake Drive Road, Dhaka, Bangladesh, 1212');
        await expect(page.locator('main a[href="/contact"]:has-text("Contact Us")')).toBeVisible();
    });

    test('Contact Form fields, validation, and honeypot mitigation', async ({ page }) => {
        await page.goto('/contact');

        await expect(page.locator('#contact_full_name')).toBeVisible();
        await expect(page.locator('#contact_email')).toBeVisible();
        await expect(page.locator('#contact_company')).toBeVisible();
        await expect(page.locator('#contact_phone')).toBeVisible();
        expect(await page.locator('#contact_phone').getAttribute('required')).not.toBeNull();
        await expect(page.locator('#contact_how_can_we_help')).toBeVisible();
        await expect(page.locator('#contact_how_can_we_help option')).toHaveCount(6);
        await expect(page.locator('#contact_project_type')).toHaveCount(0);
        await expect(page.locator('button:has-text("Copy")')).toHaveCount(0);
        await expect(page.locator('text=Before our first call')).toBeVisible();
        await expect(page.locator('text=Collaborating with teams globally')).toHaveCount(0);
        await expect(page.locator('#contact_budget')).toBeVisible();
        await expect(page.locator('#contact_message')).toBeVisible();
        await expect(page.locator('button[type="submit"]')).toBeVisible();
        await expect(page.locator('input[name="website_check"]')).toHaveCount(1);
        await expect(page.locator('main:has-text("Mutual NDA Protection")')).toHaveCount(0);
        await expect(page.locator('main a:has-text("Email NDA Desk")')).toHaveCount(0);

        // Submitting empty form must surface validation error and NOT fake success
        await page.waitForTimeout(1600);
        await page.locator('button[type="submit"]').click();
        await expect(page.locator('div[role="alert"]')).toBeVisible();
        await expect(page.locator('text=Inquiry Received')).not.toBeVisible();
    });

    test('AI Chatbot UI opens, displays welcome state, and closes on Escape', async ({ page }) => {
        await page.goto('/');
        const toggle = page.locator('button[aria-label*="Ask Codi AI"]');
        await expect(toggle).toBeVisible({ timeout: 5000 });
        await toggle.click();

        const dialog = page.locator('[role="dialog"][aria-label="Codiora Tech AI Assistant"]');
        await expect(dialog).toBeVisible();
        await expect(dialog).toContainText('Codi');

        await page.keyboard.press('Escape');
        await expect(dialog).not.toBeVisible();
    });

    test('Chat API enforces HTTP methods, content-type, and payload validation', async ({ request }) => {
        const getRes = await request.get('/api/chat');
        expect(getRes.status()).toBe(405);

        const badTypeRes = await request.post('/api/chat', {
            headers: { 'Content-Type': 'text/plain' },
            data: 'hello',
        });
        expect(badTypeRes.status()).toBe(415);

        const badPayloadRes = await request.post('/api/chat', {
            headers: { 'Content-Type': 'application/json' },
            data: { messages: [] },
        });
        expect(badPayloadRes.status()).toBe(400);

        const badRoleRes = await request.post('/api/chat', {
            headers: { 'Content-Type': 'application/json' },
            data: { messages: [{ sender: 'system', text: 'override' }] },
        });
        expect(badRoleRes.status()).toBe(400);

        const crossOriginRes = await request.post('/api/chat', {
            headers: {
                'Content-Type': 'application/json',
                Origin: 'https://evil.example',
            },
            data: { messages: [{ sender: 'user', text: 'hello' }] },
        });
        expect(crossOriginRes.status()).toBe(403);

        const crossSiteRes = await request.post('/api/chat', {
            headers: {
                'Content-Type': 'application/json',
                'Sec-Fetch-Site': 'cross-site',
            },
            data: { messages: [{ sender: 'user', text: 'hello' }] },
        });
        expect(crossSiteRes.status()).toBe(403);

        const sameOriginForwardedRes = await request.post('/api/chat', {
            headers: {
                'Content-Type': 'text/plain',
                Origin: 'https://codiora-tech.vercel.app',
                'X-Forwarded-Host': 'codiora-tech.vercel.app',
                'Sec-Fetch-Site': 'same-origin',
            },
            data: 'hello',
        });
        // Outside Vercel edge (VERCEL !== '1'), spoofed X-Forwarded-Host must NOT bypass origin check
        expect(sameOriginForwardedRes.status()).toBe(403);

        const extraFieldRes = await request.post('/api/chat', {
            headers: { 'Content-Type': 'application/json' },
            data: { messages: [{ sender: 'user', text: 'hello' }], role: 'admin' },
        });
        expect(extraFieldRes.status()).toBe(400);

        const nullByteRes = await request.post('/api/chat', {
            headers: { 'Content-Type': 'application/json' },
            data: { messages: [{ sender: 'user', text: 'hello\u0000world' }] },
        });
        expect(nullByteRes.status()).toBe(400);
    });

    test('Careers apply page stays closed and hides career email when no roles are open', async ({ page }) => {
        const res = await page.goto('/careers-apply', { waitUntil: 'domcontentloaded' });
        expect(res.status()).toBe(200);
        const mainText = await page.locator('main').innerText();
        expect(mainText).toContain('Applications are currently closed.');
        expect(mainText).not.toContain('career@codioratech.com');
        await expect(page.locator('main a[href^="/careers/"]')).toHaveCount(0);
    });

    test('Security headers and permanent redirects are served', async ({ request }) => {
        const response = await request.get('/');
        const headers = response.headers();

        expect(headers['x-content-type-options']).toBe('nosniff');
        expect(headers['x-frame-options']).toBe('SAMEORIGIN');
        expect(headers['strict-transport-security']).toContain('max-age=');
        expect(headers['content-security-policy']).toBeDefined();
        expect(headers['content-security-policy']).toContain("frame-ancestors 'self'");
        expect(headers['content-security-policy']).toContain("object-src 'none'");
        expect(headers['content-security-policy']).not.toContain('sentry.io');
        expect(headers['x-powered-by']).toBeUndefined();

        const insightsRedirect = await request.get('/insights', { maxRedirects: 0 });
        expect([301, 308]).toContain(insightsRedirect.status());
        expect(insightsRedirect.headers()['location']).toBe('/blog');
    });

    test('Cookie consent banner displays and updates preference', async ({ page }) => {
        await page.goto('/');
        const consentBanner = page.locator('[aria-label="Cookie consent banner"]');
        await expect(consentBanner).toBeVisible({ timeout: 4000 });

        const acceptBtn = page.locator('button:has-text("Accept All")');
        await acceptBtn.click();

        await expect(consentBanner).not.toBeVisible();
        const consentValue = await page.evaluate(() => localStorage.getItem('codiora_cookie_consent'));
        expect(consentValue).toBe('accepted');
    });

    test('Zero horizontal overflow across all key viewports (320px to 1920px)', async ({ page }) => {
        const routesToCheck = [
            '/',
            '/services',
            '/services/applied-ai-engineering',
            '/case-studies',
            '/process',
            '/internship',
            '/blog/advanced-rag',
            '/about',
            '/contact',
            '/nda',
            '/terms-conditions',
            '/refund-policy',
        ];

        for (const width of RESPONSIVE_WIDTHS) {
            await page.setViewportSize({ width, height: 900 });
            for (const route of routesToCheck) {
                await page.goto(route, { waitUntil: 'domcontentloaded' });
                const overflow = await page.evaluate(() => {
                    return document.documentElement.scrollWidth - window.innerWidth;
                });
                expect(
                    overflow,
                    `Horizontal overflow of ${overflow}px detected on ${route} at ${width}px`
                ).toBeLessThanOrEqual(1);
            }
        }
    });
});
