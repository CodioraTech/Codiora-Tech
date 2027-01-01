/**
 * Single source of truth for verified repository case studies and engineering showcases.
 * Every project uses real local imagery from `public/images/portfolio/` and
 * transparent project domain labels, with zero fabricated client metrics,
 * revenue figures, user counts, or unsupported performance statistics.
 */

export const PORTFOLIO_CATEGORIES = [
    'All',
    'Software Development',
    'AI Engineering',
    'AI Automation',
    'Mobile Apps',
    'Cloud & Systems',
];

export const portfolioProjects = [
    {
        id: 'sseraskin',
        slug: 'sseraskin',
        title: 'Ssèraskin',
        category: 'Software Development',
        projectType: 'D2C Storefront',
        featured: false,
        imagePosition: 'center',
        tagline: 'Clinical skincare e-commerce storefront designed across desktop and mobile.',
        shortDescription:
            'A warm editorial skincare commerce platform featuring barrier-care product highlights, floating hero quick-add cards, clean new-arrival grids, and streamlined mobile shopping flows.',
        overview:
            'Ssèraskin is a clinical direct-to-consumer skincare storefront built to balance understated luxury typography with effortless everyday shopping across desktop browsers and mobile phones. Rather than overwhelming visitors with popups or harsh discount badges, the experience highlights skin-barrier formulations clearly while letting shoppers move straight from product discovery into the bag.',
        contextParagraphs: [
            'Skincare shoppers compare texture, routine step, and barrier benefits quickly on mobile. When product cards bury essential context or hide quick-add actions behind multiple page loads, conversion drops sharply.',
            'Our design and frontend architecture pair warm clinical editorial photography with floating spotlight product cards, crisp price and action framing, and cohesive desktop-to-mobile responsive grids.',
        ],
        objective:
            'Deliver a calm, high-clarity clinical skincare storefront where shoppers can discover signature formulas, browse new arrivals, inspect community favorites, and add essentials to their bag in minimal taps.',
        constraints: [
            'Preserving delicate serif display headings and neutral blush-stone surfaces while keeping body copy, ratings, and buttons clearly readable.',
            'Floating the hero quick-add product card over full-bleed lifestyle photography without obscuring key focal subjects on narrow screens.',
            'Synchronizing bag counters, sold-out states, and recommended badges consistently across desktop cards and mobile shopping feeds.',
            'Optimizing studio product cutouts and lifestyle hero imagery so mobile storefront views load briskly without layout shifts.',
        ],
        solution:
            'We structured a modular Next.js storefront built around reusable product cards, a floating hero spotlight widget, clean New Arrival and Best Seller collections, and a compact mobile drawer menu keeping bag state accessible at every scroll depth.',
        features: [
            'Full-bleed editorial hero paired with a floating quick-add Barrier Restore Serum card',
            'Synchronized desktop and mobile storefront layouts sharing unified navigation and bag state',
            'New Arrivals product grid with crisp pricing, concise formula descriptions, and Buy Now controls',
            'Community Best Sellers cards supporting Sold, Recommended, and rating indicator badges',
            'Category routine navigator helping shoppers browse by skin-care step',
            'Slide-ready bag counter and minimalist mobile header built for one-handed checkout discovery',
        ],
        architectureDetails: [
            {
                layer: 'Frontend Storefront',
                detail: 'Next.js and React components styled with semantic Tailwind tokens, serif/sans editorial hierarchy, and uniform responsive image frames.',
            },
            {
                layer: 'Catalog & Badges',
                detail: 'Typed product schema driving inventory state pills (Sold, Recommended), numerical ratings, routine categories, and price formatting.',
            },
            {
                layer: 'Cart & Quick-Add State',
                detail: 'Lightweight client bag store updating header counters immediately when items are added from hero spotlights or catalog grids.',
            },
            {
                layer: 'Media Pipeline',
                detail: 'Optimized WebP hero and studio product imagery with pre-reserved aspect ratios preventing Cumulative Layout Shift on mobile.',
            },
        ],
        deliverables: [
            'Cohesive desktop and mobile D2C clinical skincare storefront layouts',
            'Reusable product card, hero spotlight, badge, and rating UI component library',
            'Typed storefront catalog schema supporting inventory states and routine categories',
            'Accessible mobile menu drawer and keyboard-navigable quick-add actions',
            'Contrast-checked neutral palette tokens and optimized WebP imagery',
        ],
        qaAndSecurity: [
            'Verified contrast legibility across soft stone, blush, and hero photography overlays.',
            'Pre-allocated image boxes ensuring zero layout jumps during progressive loading.',
            'Consistent sold-out guards disabling unavailable add-to-bag actions cleanly.',
            'Clean input sanitization on search and storefront inquiry controls.',
        ],
        architecture:
            'Next.js and React commerce interface with typed product catalog models, Tailwind CSS editorial tokens, lightweight client cart state, and optimized WebP media.',
        challenges:
            'Balancing soft blush-stone minimalism and floating hero quick-add cards with sharp mobile readability and fast load performance.',
        implementation:
            'Paired modular product cards with pre-sized studio image containers, clear rating/stock badges, and responsive serif-to-sans typographic scaling.',
        technologies: ['Next.js', 'React', 'Tailwind CSS', 'TypeScript', 'Node.js'],
        image: '/images/portfolio/sseraskin.webp',
        relatedService: {
            title: 'Product & Software Engineering',
            url: '/services/product-software-engineering',
            desc: 'Explore how we build refined, mobile-first D2C storefronts and custom commerce platforms.',
        },
        relatedSlugs: ['naturae-skincare', 'fots-furniture'],
    },
    {
        id: 'fots-furniture',
        slug: 'fots-furniture',
        title: 'FOTS Furniture',
        category: 'Software Development',
        projectType: 'E-Commerce Platform',
        featured: false,
        imagePosition: 'top',
        tagline: 'Editorial luxury furniture storefront and signature collection catalog.',
        shortDescription:
            'A minimalist interior and furniture e-commerce web platform featuring editorial collection previews, responsive product storytelling, and streamlined cart navigation.',
        overview:
            'FOTS Furniture is a modern commerce web showcase built to present handcrafted furniture lines with generous whitespace, serif-led editorial hierarchy, and frictionless collection discovery across desktop and mobile devices. Unlike template-driven catalog grids that crowd high-ticket pieces into dense boxes, the interface gives every wood grain, fabric finish, and silhouette room to breathe while keeping purchasing controls immediately reachable.',
        contextParagraphs: [
            'High-consideration home goods shoppers rarely buy from a bare thumbnail and price tag. They expect lookbook-caliber context, clear material notes, dimension clarity, and calm navigation that mirrors visiting a physical showroom.',
            'Our engineering goal was to bridge editorial brand storytelling with dependable e-commerce mechanics, ensuring pages load crisply on mobile connections and scale cleanly as seasonal collections expand.',
        ],
        objective:
            'Combine warm visual storytelling with clean e-commerce architecture so shoppers can browse signature collections, inspect wood and material craftsmanship, compare room pairings, and move smoothly into checkout without losing context.',
        constraints: [
            'Preserving editorial serif typography and full-bleed studio photography without slowing down initial mobile paint or triggering Cumulative Layout Shift (CLS).',
            'Supporting fast switching across multi-item Signature Collections while avoiding unnecessary image refetches or state flicker.',
            'Maintaining readable color contrast over soft neutral backgrounds and textured wood photography across light-sensitive displays.',
            'Structuring cart state, variant metadata, and product taxonomy so backend inventory or headless CMS APIs can plug in cleanly later.',
        ],
        solution:
            'We structured a modular Next.js storefront combining pre-sized media frames, interactive collection preview rows, a lightweight client cart store, and structured product taxonomy. Every visual band separates presentation tokens from catalog data, allowing merchandising teams to rearrange seasonal stories or introduce new finish options without refactoring core UI components.',
        features: [
            'Editorial hero composition with circular quick-shop action controls and anchored collection links',
            'Interactive Signature Collections switcher with live visual previews and finish summaries',
            'Responsive multi-column lookbook and craftsmanship showcase grid with aspect-locked imagery',
            'Customer story carousel with accessible keyboard controls and subtle motion transitions',
            'Streamlined slide-over cart drawer with quantity updates and order summary clarity',
            'Semantic product hierarchy with category breadcrumbs and clean internal linking',
        ],
        architectureDetails: [
            {
                layer: 'Frontend & Rendering',
                detail: 'Next.js and React storefront using Tailwind CSS design tokens, pre-sized aspect containers, and static generation for fast first-byte delivery.',
            },
            {
                layer: 'Catalog & Taxonomy',
                detail: 'Typed TypeScript catalog schemas separating collection metadata, finish variants, dimensions, and editorial storytelling blocks.',
            },
            {
                layer: 'Cart & State Layer',
                detail: 'Lightweight client cart state with safe serialization, clear quantity guards, and isolated re-renders so collection browsing remains fluid.',
            },
            {
                layer: 'Media Optimization',
                detail: 'WebP responsive image sets with eager loading scoped strictly to hero visuals and lazy decoding across below-the-fold lookbooks.',
            },
        ],
        deliverables: [
            'Responsive desktop, tablet, and mobile storefront templates',
            'Reusable editorial lookbook, collection switcher, and card component library',
            'Typed product catalog schema and mock API adapter ready for headless CMS binding',
            'Accessible keyboard navigation and focus-ring states across all drawers and sliders',
            'Clean Git repository with structured documentation for design token extension',
        ],
        qaAndSecurity: [
            'Zero horizontal overflow verified across mobile, tablet, laptop, and widescreen breakpoints.',
            'WCAG-conscious foreground/background contrast pairings across neutral and photographic bands.',
            'Sanitized dynamic text rendering and strict input validation on search and inquiry forms.',
            'Pre-allocated image dimensions preventing layout jumps during progressive loading.',
        ],
        architecture:
            'Next.js and React storefront styled with Tailwind CSS, paired with typed product catalog APIs, image optimization pipelines, and clean state separation for cart and filters.',
        challenges:
            'Preserving editorial typography and rich studio photography without slowing down initial mobile paint or creating layout shifts.',
        implementation:
            'Pre-sized media containers, optimized WebP imagery, responsive typographic scales, and accessible keyboard navigation across interactive collection rows.',
        technologies: ['Next.js', 'React', 'Tailwind CSS', 'TypeScript', 'Node.js'],
        image: '/images/portfolio/fots-furniture.webp',
        relatedService: {
            title: 'Product & Software Engineering',
            url: '/services/product-software-engineering',
            desc: 'Explore how we build fast, editorial web applications and custom commerce platforms.',
        },
        relatedSlugs: ['naturae-skincare', 'keyly-real-estate'],
    },
    {
        id: 'keyly-real-estate',
        slug: 'keyly-real-estate',
        title: 'Keyly Real Estate',
        category: 'Software Development',
        projectType: 'Real Estate Portal',
        featured: false,
        imagePosition: 'top',
        tagline: 'Property discovery portal with multi-criteria search and signature developments.',
        shortDescription:
            'A structured real estate web platform featuring interactive property search filters, handpicked luxury listing cards, and signature project galleries.',
        overview:
            'Keyly Real Estate is a property discovery and listing showcase designed for high-value residential markets, organizing complex property attributes like bedrooms, area, neighborhood, ownership type, and pricing into a crisp, scannable web interface.',
        contextParagraphs: [
            'Real estate portals routinely overwhelm prospective buyers with cramped filter sidebars, inconsistent listing photos, and dead-end inquiry buttons. When high-value properties are buried inside cluttered tables, serious buyers lose confidence quickly.',
            'Keyly takes an architectural approach: putting clean search parameters front and center on the hero canvas while surfacing curated developments and key room metrics with unmistakable clarity.',
        ],
        objective:
            'Make filtering residential listings across multiple criteria effortless while maintaining strong visual contrast for architectural photography and streamlined consultation inquiries.',
        constraints: [
            'Keeping multi-attribute search controls (property type, bedrooms, area, location, price range) compact and intuitive on narrow mobile screens.',
            'Synchronizing filter state with shareable URLs so buyers and agents can bookmark or send exact search views.',
            'Indexing structured relational property tables to return filtered results cleanly without full table scans.',
            'Separating private agent inquiry data from publicly cacheable listing catalog pages.',
        ],
        solution:
            'We engineered a composable filter strip directly on the hero canvas connected to structured property listing cards, clear bedroom/bath/area metadata badges, and dedicated signature development galleries. Search criteria serialize cleanly into URL query parameters backed by parameterized PostgreSQL queries.',
        features: [
            'Multi-parameter property filter bar covering property type, bedrooms, location, and budget range',
            'URL-synced search state supporting shareable filtered links and browser back/forward navigation',
            'Structured listing cards displaying square footage, bedroom/bath counts, and neighborhood pills',
            'Signature development showcase with architectural galleries and floor-plan highlights',
            'Direct consultation and viewing request flow linked to individual property identifiers',
            'Responsive card grid maintaining uniform visual ratios across desktop and mobile viewports',
        ],
        architectureDetails: [
            {
                layer: 'Frontend & Search UX',
                detail: 'Next.js and React interface with TypeScript filter state, debounced query updates, and clean skeleton states during search transitions.',
            },
            {
                layer: 'API & Query Layer',
                detail: 'Node.js REST endpoints enforcing parameterized filtering, strict numeric bounds, and safe pagination limits.',
            },
            {
                layer: 'Database Schema',
                detail: 'PostgreSQL relational schema with composite indexes on location, bedroom count, property category, and listing price.',
            },
            {
                layer: 'Lead Capture',
                detail: 'Validated inquiry endpoint linking buyer viewing requests cleanly to listing IDs with anti-spam rate limiting.',
            },
        ],
        deliverables: [
            'Multi-criteria property search interface and responsive listing cards',
            'Signature development gallery pages and structured metadata components',
            'PostgreSQL schema blueprint and indexed query contract for real estate catalogs',
            'Viewing request form with client and server-side validation rules',
            'Mobile-first layout tested across compact phones and desktop monitors',
        ],
        qaAndSecurity: [
            'Strict query parameter allowlists preventing SQL injection or unbounded pagination requests.',
            'Clear empty-state messaging when restrictive filter combinations return zero matching homes.',
            'Rate-limited inquiry forms preventing automated spam submissions.',
            'Descriptive image alt text and keyboard-accessible select controls across the filter bar.',
        ],
        architecture:
            'Next.js frontend with URL-synced filter state backed by a Node.js API and PostgreSQL schema indexed for fast multi-attribute property search queries.',
        challenges:
            'Keeping dense listing filters intuitive on compact mobile screens while maintaining fast filter responses across large property catalogs.',
        implementation:
            'Built composable filter controls with URL query persistence, responsive card grids, and clean loading skeletons for search transitions.',
        technologies: ['Next.js', 'React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Tailwind CSS'],
        image: '/images/portfolio/keyly-real-estate.webp',
        relatedService: {
            title: 'Product & Software Engineering',
            url: '/services/product-software-engineering',
            desc: 'See how we architect searchable listing portals, SaaS platforms, and custom web backends.',
        },
        relatedSlugs: ['goexplore-resorts', 'fots-furniture'],
    },
    {
        id: 'naturae-skincare',
        slug: 'naturae-skincare',
        title: 'Naturae Skincare',
        category: 'Software Development',
        projectType: 'D2C Storefront',
        featured: true,
        imagePosition: 'center',
        tagline: 'Clean-beauty botanical skincare storefront and editorial journal platform.',
        shortDescription:
            'A modern direct-to-consumer skincare web platform combining product discovery, ingredient transparency highlights, customer stories, and an editorial routine journal.',
        overview:
            'Naturae Skincare is a clean-beauty commerce showcase designed around soft natural tones, editorial serif headings, clear ingredient value pillars, and structured storytelling from hero discovery to daily routine education.',
        contextParagraphs: [
            'Modern D2C skincare shoppers look past glossy packaging and evaluate brands on formulation clarity, ingredient origins, skin-type guidance, and authentic routine education before placing a first order.',
            'Naturae unites product discovery and long-form editorial education inside one calm, cohesive storefront, preventing shoppers from bouncing between disconnected blog subdomains and rigid store templates.',
        ],
        objective:
            'Present a botanical skincare catalog and educational journal in one cohesive, calm storefront that builds customer clarity around clean ingredients, formulation ethics, and daily routines.',
        constraints: [
            'Balancing soft muted botanical aesthetics with strong foreground typography contrast for readable ingredient lists and labels.',
            'Ensuring high-resolution product and editorial lifestyle imagery scales smoothly without inflating mobile page weight.',
            'Connecting journal routines cleanly back to referenced essentials without feeling aggressively promotional.',
            'Keeping navigation uncluttered across product categories, brand values, customer stories, and journal articles.',
        ],
        solution:
            'We designed and structured a responsive storefront pairing full-bleed editorial photography with quick product search, clear formulation comparison cards, story modules, and an integrated Glow Journal content hub structured for headless CMS publishing.',
        features: [
            'Editorial hero banner with quick product search and guided routine CTA',
            'Ingredient transparency and formulation differentiator bands with clear iconography',
            'Structured essentials catalog with skin-type filters and clean detail drawers',
            'Customer story section built for concise, scannable feedback layouts',
            'Integrated Glow Journal editorial section linking routines directly to products',
            'Calm mobile navigation drawer tailored for one-handed browsing',
        ],
        architectureDetails: [
            {
                layer: 'Design System & UI',
                detail: 'Tailwind CSS semantic color tokens and fluid typographic scales maintaining calm botanical harmony and accessible contrast.',
            },
            {
                layer: 'Content & Commerce Model',
                detail: 'CMS-ready JSON/headless models linking skincare essentials, active ingredients, and routine journal entries cleanly.',
            },
            {
                layer: 'Motion Choreography',
                detail: 'Subtle Framer Motion reveals honoring prefers-reduced-motion so storytelling feels composed rather than distracting.',
            },
            {
                layer: 'SEO Foundation',
                detail: 'Semantic heading hierarchy, clean URL slugs, descriptive alt text, and structured product/article metadata hooks.',
            },
        ],
        deliverables: [
            'Full multi-section D2C desktop and mobile storefront layout',
            'Componentized hero, ingredient pillar, essentials grid, and journal modules',
            'Headless CMS-ready schema definitions for products and educational guides',
            'Responsive image optimization and contrast-checked palette tokens',
            'Accessibility-checked navigation drawer and interactive search controls',
        ],
        qaAndSecurity: [
            'Verified legible contrast on soft sage, cream, and photographic overlays.',
            'Reduced-motion safe transitions across scroll reveals and interactive panels.',
            'Escaped content rendering across journal and product copy slots.',
            'Consistent aspect-ratio framing preventing layout shift on mobile networks.',
        ],
        architecture:
            'Next.js storefront with Tailwind CSS design tokens, headless CMS-ready content models for products and journal articles, and optimized responsive media.',
        challenges:
            'Balancing soft muted editorial aesthetics with legible typography contrast and clean mobile navigation ergonomics.',
        implementation:
            'Defined disciplined color contrast pairs, reusable editorial card components, and lightweight responsive image sets across desktop and mobile.',
        technologies: ['Next.js', 'React', 'Tailwind CSS', 'Framer Motion', 'Node.js'],
        image: '/images/portfolio/naturae-skincare.webp',
        gallery: [
            {
                src: '/images/portfolio/naturae-skincare-screens.webp',
                alt: 'Naturae Skincare full multi-section desktop layout including hero, differentiators, stories, and journal',
                caption: 'Full editorial desktop storefront layout: hero, ingredient pillars, customer stories, and The Glow Journal.',
            },
        ],
        relatedService: {
            title: 'Product & Software Engineering',
            url: '/services/product-software-engineering',
            desc: 'Discover how we build high-converting, accessible brand storefronts and web platforms.',
        },
        relatedSlugs: ['fots-furniture', 'globe-trekker'],
    },
    {
        id: 'goexplore-resorts',
        slug: 'goexplore-resorts',
        title: 'GoExplore Resorts',
        category: 'Software Development',
        projectType: 'Hospitality & Booking',
        featured: false,
        imagePosition: 'top',
        tagline: 'Hospitality resort reservation portal with room filters and AI property Q&A.',
        shortDescription:
            'A full-featured hospitality booking interface featuring resort media galleries, date and price room filters, nearby activity cards, and AI-assisted property Q&A search.',
        overview:
            'GoExplore Resorts is a hospitality web platform concept engineered to organize complex resort details including room categories, check-in policies, accessibility notes, payment options, and local activities into one transparent booking flow.',
        contextParagraphs: [
            'Travelers frequently leave resort booking sites just to verify basic operational questions such as airport shuttle policies, accessible bathrooms, breakfast inclusions, or cancellation windows buried in fine print.',
            'GoExplore pairs structured room filtering with a grounded AI property Q&A bar so guests get instant, policy-accurate answers right beside live suite comparisons.',
        ],
        objective:
            'Reduce traveler friction when comparing suites and verifying property policies by pairing structured room filters with an instant, corpus-grounded AI property question search.',
        constraints: [
            'Presenting rich hospitality metadata such as suite options, policy grids, accessibility tags, and nearby excursions without visual clutter.',
            'Ensuring the AI property Q&A answers strictly from verified property records rather than guessing policies or fees.',
            'Preventing race conditions or invalid date selections inside check-in/check-out availability filters.',
            'Designing image mosaics and activity carousels that remain fast on roaming mobile connections.',
        ],
        solution:
            'We built a modular property detail architecture separating the hero gallery, interactive room selector, amenity tags, operational policies, and nearby activities into distinct scannable bands, complemented by a grounded Q&A prompt endpoint scoped to property records.',
        features: [
            'Interactive room selector with check-in/check-out dates, guest count, amenity, and price range filters',
            'AI-powered property question search answering parking, policy, dining, and accessibility inquiries',
            'Photo mosaic gallery and curated nearby activities carousel with clear distances',
            'Structured accessibility, check-in/check-out, and accepted payment methods breakdown',
            'Clear room comparison layout highlighting occupancy, bedding, and inclusions',
            'Mobile-friendly sticky summary framing for seamless reservation review',
        ],
        architectureDetails: [
            {
                layer: 'Frontend Booking UI',
                detail: 'Next.js and React modular property detail sections with TypeScript date validation and accessible filter controls.',
            },
            {
                layer: 'Availability & Data Model',
                detail: 'PostgreSQL room inventory, pricing tier, amenity, and policy tables exposed via clean Node.js API contracts.',
            },
            {
                layer: 'Grounded Property Q&A',
                detail: 'Retrieval layer indexing verified property policy text so the AI Q&A bar only surfaces documented resort facts.',
            },
            {
                layer: 'Performance & Media',
                detail: 'Optimized gallery grids using lazy loading beyond the primary hero frame to preserve snappy mobile scrolling.',
            },
        ],
        deliverables: [
            'Complete resort property detail and suite filtering interface',
            'Structured relational schema for rooms, amenities, policies, and activities',
            'Grounded Q&A retrieval contract with explicit fallback messaging',
            'Responsive mosaic gallery and nearby excursions card strip',
            'Input validation covering date ordering and guest occupancy limits',
        ],
        qaAndSecurity: [
            'Strict server-side validation on date ranges, occupancy counts, and Q&A prompt length.',
            'Prompt-injection guardrails isolating property documents from raw user queries.',
            'Clear non-hallucination fallback directing unknown questions to the front desk.',
            'Accessible focus order across date pickers, modals, and room selector controls.',
        ],
        architecture:
            'Next.js and React booking UI connected to structured availability APIs, PostgreSQL room inventory models, and an indexed property Q&A retrieval endpoint.',
        challenges:
            'Presenting rich hospitality metadata such as suite options, rules, and nearby excursions without creating a cluttered page hierarchy.',
        implementation:
            'Separated booking filters, room comparison cards, and operational policy grids into clean modular bands with consistent visual spacing.',
        technologies: ['Next.js', 'React', 'TypeScript', 'Node.js', 'PostgreSQL', 'AI API Integration'],
        image: '/images/portfolio/goexplore-resorts.webp',
        relatedService: {
            title: 'Product & Software Engineering',
            url: '/services/product-software-engineering',
            desc: 'Learn how we engineer booking platforms, reservation workflows, and intelligent search.',
        },
        relatedSlugs: ['globe-trekker', 'travel-discovery-app'],
    },
    {
        id: 'instavision-ai',
        slug: 'instavision-ai',
        title: 'InstaVision AI',
        category: 'AI Engineering',
        projectType: 'Generative AI Studio',
        featured: true,
        imagePosition: 'center',
        tagline: 'Generative AI image creation studio designed for desktop and mobile web.',
        shortDescription:
            'An applied AI web application interface for prompt-driven image generation, featuring clean onboarding, instant gallery exploration, and responsive mobile creation flows.',
        overview:
            'InstaVision AI is an AI product interface showcase exploring how generative image tools can feel approachable, calm, and responsive across both desktop studios and mobile browsers.',
        contextParagraphs: [
            'Many generative AI interfaces look intimidatingly technical, burying simple creative workflows behind walls of sliders, dark neon panels, and cryptic model flags.',
            'InstaVision AI reimagines prompt-to-image creation as a serene, editorial studio workspace that welcomes first-time creators while keeping job queues, quotas, and gallery browsing robust under the hood.',
        ],
        objective:
            'Design a clean, distraction-free AI creation landing and workspace flow that communicates capabilities immediately and transitions users smoothly from prompt ideation to asynchronous gallery review.',
        constraints: [
            'Handling variable GPU image-generation latency cleanly without freezing the UI or leaving users guessing about job status.',
            'Protecting upstream inference endpoints from rapid spam bursts, duplicate retries, and excessive quota consumption.',
            'Keeping prompt composers and masonry output galleries legible across desktop monitors and compact mobile screens.',
            'Serving generated visual previews with pre-allocated aspect ratios to eliminate jagged scrolling jumps.',
        ],
        solution:
            'We crafted a soft luminous green-and-forest editorial interface pairing clear visual hierarchy, responsive desktop/mobile creation flows, and an asynchronous generation pipeline backed by a Python FastAPI queue and Redis state cache.',
        features: [
            'Unified desktop and mobile creation workflow with streamlined prompt composer',
            'Asynchronous prompt-to-image job lifecycle with clear queued, processing, and ready states',
            'Masonry visual gallery and community inspiration showcase with fast preview cards',
            'Usage-quota aware API architecture ready for metered tier enforcement',
            'Clean onboarding narrative helping new users write effective visual prompts',
            'Graceful timeout and retry UX when upstream inference workers are busy',
        ],
        architectureDetails: [
            {
                layer: 'Studio Frontend',
                detail: 'Next.js and React workspace featuring optimistic UI feedback, responsive gallery layouts, and accessible keyboard controls.',
            },
            {
                layer: 'Inference Orchestration',
                detail: 'Python FastAPI service decoupling HTTP requests from long-running generation jobs using structured background queues.',
            },
            {
                layer: 'State & Rate Limiting',
                detail: 'Redis-backed job status cache and sliding-window request limiters guarding inference capacity and costs.',
            },
            {
                layer: 'Asset Storage',
                detail: 'Object storage pattern for generated assets with signed delivery URLs and predictable aspect-ratio metadata.',
            },
        ],
        deliverables: [
            'Responsive generative AI landing experience and creation workspace UI',
            'Asynchronous FastAPI job queue contract and status polling specification',
            'Redis rate-limiting and per-user quota guardrail blueprint',
            'Gallery masonry layout with lazy media loading and safe fallback states',
            'Clear error recovery UX for blocked prompts or upstream timeouts',
        ],
        qaAndSecurity: [
            'Prompt length caps, content-safety hook boundaries, and strict input sanitization.',
            'Redis sliding-window throttling preventing accidental cost spikes or scraping.',
            'Timeout-bounded upstream worker calls returning actionable user-friendly messages.',
            'Zero exposure of upstream inference API keys to browser bundles.',
        ],
        architecture:
            'Next.js and React frontend communicating with a Python FastAPI generation queue, Redis rate limiting and job state cache, and object storage for generated media.',
        challenges:
            'Handling variable image-generation latency cleanly in the UI while protecting GPU inference endpoints against abuse.',
        implementation:
            'Designed asynchronous job states, responsive image aspect placeholders, and API rate-limit guardrails.',
        technologies: ['Next.js', 'React', 'Python', 'FastAPI', 'AI API Integration', 'Redis'],
        image: '/images/portfolio/instavision-ai.webp',
        relatedService: {
            title: 'AI & Machine Learning',
            url: '/services/ai-machine-learning',
            desc: 'Explore how we design and ship production AI-powered web applications and APIs.',
        },
        relatedSlugs: ['freud-ai-wellness', 'medibot-ai'],
    },
    {
        id: 'globe-trekker',
        slug: 'globe-trekker',
        title: 'Globe Trekker',
        category: 'Software Development',
        projectType: 'Travel & Editorial',
        featured: false,
        imagePosition: 'center',
        tagline: 'Editorial adventure travel discovery and destination guide web platform.',
        shortDescription:
            'A responsive travel and expedition web showcase featuring bold display typography, mountain photography depth layering, curated destination guides, and trip-planning CTAs.',
        overview:
            'Globe Trekker is an editorial web design and frontend engineering showcase focused on expressive typography, crisp visual hierarchy, and cohesive desktop-to-mobile responsiveness for adventure travel brands.',
        contextParagraphs: [
            'Editorial travel sites live or die on atmosphere. Oversized display lettering and layered landscape photography create instant memorability on widescreen desktops, yet frequently break or clip awkwardly on small smartphones.',
            'Globe Trekker demonstrates disciplined responsive engineering that preserves expressive editorial art direction from narrow mobile viewports right up to large desktop monitors.',
        ],
        objective:
            'Create a memorable, high-impact destination discovery experience that preserves typographic drama, crisp navigation, and fast load performance across every screen size.',
        constraints: [
            'Scaling oversized layered display headlines smoothly across mobile widths without horizontal overflow or awkward line wraps.',
            'Maintaining strong foreground text readability over shifting natural mountain photography and bright skies.',
            'Delivering high-resolution landscape art direction without hurting mobile Largest Contentful Paint (LCP).',
            'Keeping motion subtle and respectful of system reduced-motion preferences.',
        ],
        solution:
            'We implemented a layered hero composition combining fluid viewport typography clamps with carefully framed landscape depth, responsive mobile drawer navigation, and direct itinerary planning pathways built on static-first Next.js pages.',
        features: [
            'Layered editorial display typography paired with depth-framed landscape photography',
            'Cohesive desktop and mobile hero composition with zero clipping or overflow',
            'Curated destinations, travel guides, and community story navigation hierarchy',
            'Fast static-first HTML delivery with lightweight interactive Framer Motion reveals',
            'Accessible mobile menu drawer with smooth open/close focus management',
            'Clean itinerary inquiry links embedded naturally inside guide pages',
        ],
        architectureDetails: [
            {
                layer: 'Static-First Delivery',
                detail: 'Next.js pre-rendered pages outputting clean HTML and CSS immediately for rapid initial paint and reliable search indexing.',
            },
            {
                layer: 'Responsive Typography',
                detail: 'Fluid CSS clamp scales tuned for desktop editorial impact while staying balanced on 360px to 430px phones.',
            },
            {
                layer: 'Visual Media Pipeline',
                detail: 'Compressed WebP photography with carefully selected crop origins so mountain silhouettes stay centered across viewports.',
            },
            {
                layer: 'Motion Layer',
                detail: 'Lightweight GPU-composited scroll and fade animations gated cleanly behind prefers-reduced-motion checks.',
            },
        ],
        deliverables: [
            'Responsive desktop and mobile editorial travel showcase',
            'Fluid typography scale and depth-layering layout primitives',
            'Reusable destination card and itinerary navigation components',
            'Accessible mobile drawer and keyboard-navigable header',
            'Optimized WebP asset set configured for crisp retina rendering',
        ],
        qaAndSecurity: [
            'Verified zero horizontal scrolling across 320px through 1920px viewport widths.',
            'Checked contrast legibility on hero overlays, navigation controls, and CTAs.',
            'No unnecessary third-party tracking scripts blocking initial rendering.',
            'Clean semantic landmarks (`header`, `main`, `nav`, `footer`) for screen readers.',
        ],
        architecture:
            'Next.js static generation with Tailwind CSS responsive utilities, optimized WebP visual assets, and modular navigation components.',
        challenges:
            'Maintaining visual balance of oversized editorial headlines across narrow mobile screens without triggering horizontal overflow.',
        implementation:
            'Applied fluid viewport typography clamps, carefully cropped responsive imagery, and clean mobile menu controls.',
        technologies: ['Next.js', 'React', 'Tailwind CSS', 'Framer Motion'],
        image: '/images/portfolio/globe-trekker.webp',
        relatedService: {
            title: 'Product & Software Engineering',
            url: '/services/product-software-engineering',
            desc: 'See how we craft refined, high-performance responsive web applications.',
        },
        relatedSlugs: ['explorer-nature', 'goexplore-resorts'],
    },
    {
        id: 'travel-discovery-app',
        slug: 'travel-discovery-app',
        title: 'Travel Discovery Mobile App',
        category: 'Mobile Apps',
        projectType: 'Travel Mobile App',
        featured: false,
        imagePosition: 'center',
        tagline: 'Destination discovery and local spot booking mobile experience.',
        shortDescription:
            'A cross-platform mobile travel application concept featuring visual destination onboarding, recommended spot grids, opening hours and entry fee cards, and instant booking flows.',
        overview:
            'Travel Discovery Mobile App is a mobile UI and product engineering showcase designed for regional tourism discovery, surfacing beaches, viewpoints, ratings, practical visiting hours, and streamlined ticket booking in a clean thumb-friendly layout.',
        contextParagraphs: [
            'Travelers exploring unfamiliar regions on their phone rarely want desktop-style brochures. They need fast answers on what is worth seeing nearby, when it opens, what gate entry costs, and how to save or book it with one thumb.',
            'This mobile concept distills rich regional destination logistics into a calm three-step mobile journey built for effortless outdoor readability.',
        ],
        objective:
            'Give travelers quick access to curated local destinations with essential on-the-ground logistics including exact location, opening hours, entry pricing, and saved favorites.',
        constraints: [
            'Keeping rich destination photography, practical logistics text, and primary booking buttons comfortable within compact phone screens.',
            'Supporting low-latency local browsing with graceful offline/slow-network placeholders.',
            'Organizing category filters, ratings, and favorites consistently for thumb-reachable navigation.',
            'Modeling destination schedules and ticket availability cleanly on the backend API.',
        ],
        solution:
            'We structured a three-tier mobile flow spanning visual onboarding, searchable recommended destination grids, and rich detail views with crisp metadata pills, saved bookmarks, and one-tap booking initiation.',
        features: [
            'Visual onboarding screen and searchable regional destination discovery feed',
            'Curated recommended spots grid with clean rating and distance badges',
            'Destination detail card surfacing exact address, opening hours, and entry pricing',
            'One-tap favorites bookmarking synced with user profile preferences',
            'Streamlined mobile ticket inquiry and booking confirmation flow',
            'Thumb-friendly bottom tab bar and large accessible touch targets',
        ],
        architectureDetails: [
            {
                layer: 'Mobile Client',
                detail: 'Cross-platform React Native and TypeScript architecture enabling shared logic and consistent ergonomics across iOS and Android.',
            },
            {
                layer: 'Backend API',
                detail: 'Node.js REST API serving paginated destination catalogs, regional search filters, and structured booking payloads.',
            },
            {
                layer: 'Database Layer',
                detail: 'PostgreSQL schema modeling destinations, operating schedules, seasonal ticket tiers, and saved user bookmarks.',
            },
            {
                layer: 'Caching & UX',
                detail: 'Lightweight local image caching and skeleton states keeping feed navigation smooth on mobile cellular networks.',
            },
        ],
        deliverables: [
            'Three-tier mobile screen flow (onboarding, discovery feed, spot detail)',
            'Reusable mobile card, metadata pill, and booking CTA component kit',
            'REST API contract and PostgreSQL schema for regional destination catalogs',
            'Touch-target and typography ergonomics tuned for outdoor mobile readability',
            'Clean state modeling for favorites and booking form validation',
        ],
        qaAndSecurity: [
            'Touch targets sized comfortably for single-handed mobile usage.',
            'Server-side validation of booking quantities, dates, and location identifiers.',
            'Graceful empty and slow-network states preventing blank white screens.',
            'No sensitive credentials or hard-coded API secrets in mobile client bundles.',
        ],
        architecture:
            'Cross-platform React Native / Flutter mobile architecture backed by a REST API for destination catalogs, search indexing, and booking records.',
        challenges:
            'Keeping rich destination photography, practical logistics text, and clear booking CTAs comfortable on compact mobile screens.',
        implementation:
            'Used card-overlay badges, clear typographic hierarchy for logistics details, and thumb-reachable primary actions.',
        technologies: ['React Native', 'TypeScript', 'Node.js', 'REST API', 'PostgreSQL'],
        image: '/images/portfolio/travel-discovery-app.webp',
        relatedService: {
            title: 'Product & Software Engineering',
            url: '/services/product-software-engineering',
            desc: 'Explore our mobile and full-stack product development capabilities.',
        },
        relatedSlugs: ['caremade-telehealth', 'goexplore-resorts'],
    },
    {
        id: 'caremade-telehealth',
        slug: 'caremade-telehealth',
        title: 'CareMade Telehealth App',
        category: 'Mobile Apps',
        projectType: 'Healthcare Mobile App',
        featured: true,
        imagePosition: 'center',
        tagline: 'Doctor discovery, symptom tagging, and appointment scheduling mobile app.',
        shortDescription:
            'A healthcare mobile application showcase enabling patients to browse medical specialists, pick real-time appointment slots, tag quick symptoms, and book consultations effortlessly.',
        overview:
            'CareMade Telehealth App is a healthcare product design and mobile architecture showcase built to simplify outpatient appointment scheduling with calm visual clarity, accessible typography, and intuitive time-slot selection.',
        contextParagraphs: [
            'Booking a medical consultation should never feel stressful or confusing. Patients dealing with urgent discomfort often abandon apps that bury doctor availability behind dense multi-page forms and unclear error alerts.',
            'CareMade streamlines specialist discovery, real-time slot selection, and preliminary symptom tagging into three calm, reassuring mobile steps backed by conflict-free scheduling logic.',
        ],
        objective:
            'Streamline the journey from finding an available specialist to confirming an appointment slot and sharing preliminary symptoms ahead of the consultation.',
        constraints: [
            'Preventing double-booked appointment slots under concurrent booking attempts across multiple patients.',
            'Keeping healthcare scheduling screens calm, uncluttered, and highly readable for anxious or older mobile users.',
            'Enforcing strict role-based separation between patient views, doctor schedules, and clinic administration.',
            'Protecting preliminary symptom notes and appointment metadata through encrypted transport and tight access boundaries.',
        ],
        solution:
            'We designed a focused mobile booking flow combining specialty category shortcuts (Check-up, Cardiology, Dental, Neurology), interactive calendar day strips, selectable time-slot pills, and quick-tap symptom tags alongside optional free-text notes.',
        features: [
            'Specialty quick-filter shortcuts across GP, Cardiology, Neurology, and Dental care',
            'Interactive horizontal calendar strip and live selectable appointment time slots',
            'Quick-select symptom tag chips paired with structured pre-visit notes',
            'Clean patient home dashboard surfacing upcoming appointments and care reminders',
            'Atomic reservation check preventing overlapping bookings on identical slots',
            'Bottom tab navigation tailored for quick single-thumb reach',
        ],
        architectureDetails: [
            {
                layer: 'Mobile Frontend',
                detail: 'React Native and TypeScript client featuring accessible touch targets, high-contrast status pills, and calm spacing.',
            },
            {
                layer: 'Scheduling Service',
                detail: 'Node.js REST API executing transactional slot checks and clear conflict responses whenever a slot is claimed.',
            },
            {
                layer: 'Relational Storage',
                detail: 'PostgreSQL appointment tables using unique composite constraints on doctor ID and slot timestamp to guarantee consistency.',
            },
            {
                layer: 'Privacy & Roles',
                detail: 'Role-based access control isolating patient records, doctor availability feeds, and clinic scheduling endpoints.',
            },
        ],
        deliverables: [
            'End-to-end mobile patient discovery, slot selection, and booking screens',
            'Atomic appointment locking database schema and API specification',
            'Quick-tag symptom intake structure ready for clinical EHR integration',
            'Accessible mobile component kit tuned for clear status differentiation',
            'Role-based endpoint authorization outline covering patients and clinicians',
        ],
        qaAndSecurity: [
            'Unique database constraints protecting against race-condition double bookings.',
            'Strict server-side validation on appointment windows, specialty filters, and note lengths.',
            'Encrypted HTTPS transport assumptions and minimized client-side caching of sensitive notes.',
            'Clear confirmation and reschedule states reducing accidental duplicate requests.',
        ],
        architecture:
            'Mobile frontend paired with a secure Node.js or Python FastAPI scheduling service, relational PostgreSQL appointment locking, and role-based access control.',
        challenges:
            'Preventing double-booked time slots while keeping the scheduling flow fast and reassuring for patients on mobile devices.',
        implementation:
            'Modeled atomic slot reservation APIs, clear visual selection states, and accessible touch targets across every booking step.',
        technologies: ['React Native', 'TypeScript', 'Node.js', 'PostgreSQL', 'REST API'],
        image: '/images/portfolio/caremade-telehealth.webp',
        relatedService: {
            title: 'Product & Software Engineering',
            url: '/services/product-software-engineering',
            desc: 'See how we engineer reliable healthcare web and mobile software workflows.',
        },
        relatedSlugs: ['freud-ai-wellness', 'medibot-ai'],
    },
    {
        id: 'freud-ai-wellness',
        slug: 'freud-ai-wellness',
        title: 'Freud AI Companion',
        category: 'AI Engineering',
        projectType: 'AI Wellness Assistant',
        featured: false,
        imagePosition: 'center',
        tagline: 'Conversational AI mental wellness mobile app and multi-topic dashboard.',
        shortDescription:
            'An AI companion application and web dashboard concept combining empathetic guided chat, voice message playback, structured wellness topics, and direct specialist contact referrals.',
        overview:
            'Freud AI Companion is a conversational AI product showcase exploring warm, approachable UX for mental wellness journaling, topic-organized chat histories, audio interaction support, and transparent escalation cards connecting users to licensed professionals.',
        contextParagraphs: [
            'Sensitive wellness applications carry a far higher engineering responsibility than ordinary consumer chat widgets. Tone, privacy boundaries, topic organization, and unmistakable clinician escalation pathways must work reliably together.',
            'Freud AI Companion demonstrates how calm conversational UI and deterministic safety guardrails can coexist across synchronized mobile and web dashboards.',
        ],
        objective:
            'Design a supportive conversational assistant interface that organizes multi-session wellness topics cleanly while keeping professional clinician handoffs immediate, clear, and trustworthy.',
        constraints: [
            'Enforcing strict non-clinical safety guardrails and deterministic escalation rules inside sensitive conversations.',
            'Organizing long-running multi-topic chat histories without losing context or mixing unrelated threads.',
            'Supporting voice note recording and waveform playback gracefully across mobile browsers and native apps.',
            'Respecting strong privacy boundaries around personal reflection entries and session history.',
        ],
        solution:
            'We paired a warm mobile conversational interface supporting text and audio notes with a synchronized topic-management dashboard and structured specialist referral cards triggered cleanly whenever professional support is appropriate.',
        features: [
            'Multi-topic conversation organizer synchronized across mobile and web dashboards',
            'Guided AI chat stream with inline clinician contact and regional referral cards',
            'Voice note recording and crisp waveform playback controls inside chat threads',
            'Session archiving, search, and explicit user-controlled deletion workflows',
            'Deterministic crisis-keyword checks routing straight to human support resources',
            'Calm, accessible visual hierarchy avoiding clinical coldness or visual clutter',
        ],
        architectureDetails: [
            {
                layer: 'Cross-Platform UI',
                detail: 'React Native mobile client and Next.js web dashboard sharing consistent topic models and conversational message primitives.',
            },
            {
                layer: 'LLM Orchestration',
                detail: 'Python FastAPI backend wrapping LLM calls with strict system boundaries, topic-scoped memory, and safe refusal rules.',
            },
            {
                layer: 'Audio Pipeline',
                detail: 'Speech-to-text transcription endpoint supporting optional voice note inputs alongside standard typed messages.',
            },
            {
                layer: 'Data Privacy',
                detail: 'Encrypted PostgreSQL session storage with clear per-user access scoping and clean thread deletion pathways.',
            },
        ],
        deliverables: [
            'Mobile chat interface and synchronized web topic-management dashboard',
            'Structured LLM orchestration contract with deterministic safety guardrails',
            'Inline clinician referral card components and non-diagnostic disclaimers',
            'Audio message UI pattern with waveform playback state handling',
            'Privacy-focused data retention and session scoping architecture notes',
        ],
        qaAndSecurity: [
            'Deterministic escalation triggers evaluated independently before generative responses.',
            'Strict prompt-injection separation keeping safety rules outside user message channels.',
            'Input length limits and API rate limiting protecting orchestration endpoints.',
            'Zero retention of API keys on client devices; all model traffic stays server-side.',
        ],
        architecture:
            'Cross-platform mobile and web React interfaces backed by an LLM orchestration API, speech-to-text transcription pipeline, and encrypted conversation storage.',
        challenges:
            'Enforcing strict safety guardrails and reliable professional escalation triggers inside sensitive wellness conversations.',
        implementation:
            'Structured deterministic crisis-escalation pathways, scoped prompt boundaries, and clean human-specialist contact cards.',
        technologies: ['React Native', 'Next.js', 'Python', 'FastAPI', 'Large Language Models', 'PostgreSQL'],
        image: '/images/portfolio/freud-ai-wellness.webp',
        relatedService: {
            title: 'AI & Machine Learning',
            url: '/services/ai-machine-learning',
            desc: 'Explore how we architect safe, grounded AI assistants and conversational software.',
        },
        relatedSlugs: ['medibot-ai', 'caremade-telehealth'],
    },
    {
        id: 'medibot-ai',
        slug: 'medibot-ai',
        title: 'MediBot AI',
        category: 'AI Engineering',
        projectType: 'Healthcare AI System',
        featured: false,
        imagePosition: 'top',
        tagline: 'RAG-grounded medical information and preliminary intake assistant.',
        shortDescription:
            'An internal AI engineering prototype demonstrating structured symptom intake, retrieval-augmented responses from curated medical reference documents, and clear non-diagnostic safety disclaimers.',
        overview:
            'MediBot AI was built as an internal AI engineering showcase to explore how Retrieval-Augmented Generation (RAG) and structured intake flows can support preliminary health information workflows while enforcing strict source grounding and clear human-clinician escalation boundaries.',
        contextParagraphs: [
            'Unconstrained chatbots are unsuitable for healthcare inquiries because plausible-sounding hallucinations carry real risk. Reliable health-adjacent tools must tie answers back to vetted reference documents and explicitly admit when evidence is missing.',
            'MediBot separates structured intake parsing from document retrieval so every generated summary remains traceable, concise, and framed by unmistakable non-diagnostic boundaries.',
        ],
        objective:
            'Demonstrate a structured conversational interface that parses user-entered symptoms, retrieves relevant passages from curated reference material, avoids ungrounded speculation, and guides users toward qualified healthcare professionals.',
        constraints: [
            'Preventing overly confident responses on ambiguous symptoms or incomplete user descriptions.',
            'Keeping retrieval context tightly scoped so responses stay fast and relevant without slow multi-hop latency.',
            'Enforcing consistent citation formatting tying claims back to specific reference passages.',
            'Separating frontend UI, orchestration logic, and vector retrieval into clean containerized services.',
        ],
        solution:
            'We structured a two-stage Python FastAPI service separating intake validation from document retrieval. Retrieved passages are ranked and injected into constrained prompt templates that enforce clear citation formatting and explicit fallback messages whenever information falls outside the verified corpus.',
        features: [
            'Structured multi-step symptom intake flow reducing vague free-text queries',
            'Retrieval-Augmented Generation pipeline anchored to curated reference documents',
            'Inline source attribution and clear confidence boundary messaging',
            'Explicit non-diagnostic safety notices and clinician escalation pathways',
            'Clean API separation between UI client, orchestration layer, and vector index',
            'Deterministic refusal rules for out-of-scope or emergency queries',
        ],
        architectureDetails: [
            {
                layer: 'Web Interface',
                detail: 'Next.js and React chat/intake workspace rendering structured citations, fallback states, and visible safety guidance.',
            },
            {
                layer: 'Orchestration API',
                detail: 'Python FastAPI service validating typed JSON requests, normalizing symptom queries, and enforcing context budgets.',
            },
            {
                layer: 'Retrieval Layer',
                detail: 'Vector-indexed curated reference store ranking top relevant chunks before constructing grounded prompts.',
            },
            {
                layer: 'Containerization',
                detail: 'Docker Compose service packaging enabling predictable local reproduction and cloud deployment isolation.',
            },
        ],
        deliverables: [
            'Two-stage FastAPI RAG orchestration service and schema contracts',
            'Curated document chunking and vector indexing blueprint',
            'Next.js conversational intake interface with citation rendering',
            'Safety refusal and non-diagnostic disclaimer rule matrix',
            'Containerized Docker deployment layout for staging and testing',
        ],
        qaAndSecurity: [
            'Strict payload schemas rejecting oversized, malformed, or injected intake inputs.',
            'Timeout-bounded retrieval and LLM calls preventing hung connections.',
            'Zero diagnostic claims allowed inside constrained output templates.',
            'All upstream LLM credentials restricted exclusively to backend environment variables.',
        ],
        architecture:
            'Next.js and React frontend communicating with a Python FastAPI backend over typed JSON endpoints, backed by a vector-indexed document store and containerized deployment configuration.',
        challenges:
            'Preventing overly confident responses on ambiguous queries and keeping retrieval context focused without introducing slow multi-hop latency.',
        implementation:
            'Implemented explicit query normalization, conservative context window limits, deterministic refusal rules for out-of-scope prompts, and modular service containers in Docker.',
        technologies: ['Next.js', 'React', 'Python', 'FastAPI', 'RAG Architecture', 'Docker'],
        image: '/images/portfolio/medibot-ai.webp',
        relatedService: {
            title: 'AI & Machine Learning',
            url: '/services/ai-machine-learning',
            desc: 'Learn how we architect grounded LLM applications and RAG systems.',
        },
        relatedSlugs: ['freud-ai-wellness', 'autosupport'],
    },
    {
        id: 'explorer-nature',
        slug: 'explorer-nature',
        title: 'Explorer Nature',
        category: 'Software Development',
        projectType: 'Travel Web Platform',
        featured: false,
        imagePosition: 'top',
        tagline: 'Experiential travel discovery and itinerary booking web platform.',
        shortDescription:
            'A full-stack travel platform showcase featuring curated regional destinations across Bangladesh and South Asia, structured itinerary browsing, and responsive booking flows.',
        overview:
            'Explorer Nature is a software development showcase built to demonstrate modern destination discovery, structured multi-day itinerary layouts, and clean booking UX for regional eco-tourism across Cox’s Bazar, Bandarban, and neighboring South and Southeast Asian destinations.',
        contextParagraphs: [
            'Regional tour operators often manage rich multi-day itineraries through scattered PDF brochures and chat threads, forcing travelers to ask repetitive questions about inclusions, pickup timings, and seasonal availability.',
            'Explorer Nature consolidates destination storytelling, day-by-day plans, transparent pricing tiers, and mobile-first inquiry capture into a single approachable web platform.',
        ],
        objective:
            'Design a fast, editorial travel discovery experience that balances rich destination photography with clear itinerary filtering, transparent package details, and mobile-first inquiry ergonomics.',
        constraints: [
            'Keeping image-rich destination pages lightweight on variable regional mobile networks.',
            'Organizing multi-day itinerary timelines, inclusions, and exclusions cleanly without dense walls of text.',
            'Modeling flexible tours, seasonal departure dates, and traveler group sizes in a clean catalog schema.',
            'Providing straightforward mobile inquiry capture without forcing lengthy account registration.',
        ],
        solution:
            'We architected a modular Next.js web application backed by a Node.js API and structured destination catalog schema. Pages pair optimized image rendering with filterable itinerary cards, clean accordion day schedules, and concise multi-step booking inquiries.',
        features: [
            'Filterable destination and regional itinerary catalog by region and duration',
            'Responsive editorial destination pages highlighting photography and practical logistics',
            'Clear day-by-day itinerary breakdown separating inclusions from exclusions',
            'Streamlined trip inquiry and booking request workflow',
            'Structured catalog schema modeling tours, schedules, and seasonal availability',
            'Keyboard-accessible filters and mobile-first navigation ergonomics',
        ],
        architectureDetails: [
            {
                layer: 'Frontend Platform',
                detail: 'Next.js and React pages styled with Tailwind CSS, using static/ISR-ready rendering for strong search visibility.',
            },
            {
                layer: 'API & Inquiry Flow',
                detail: 'Node.js API routes validating trip inquiries, group counts, and preferred departure dates before persistence.',
            },
            {
                layer: 'Database Layer',
                detail: 'MongoDB document catalog cleanly holding nested multi-day itinerary plans, galleries, and region tags.',
            },
            {
                layer: 'Media Performance',
                detail: 'Responsive WebP imagery with lazy decoding below the fold and reserved frame ratios to prevent jumping.',
            },
        ],
        deliverables: [
            'Full-stack travel catalog and regional itinerary web application',
            'Document schema for destinations, multi-day plans, and booking inquiries',
            'Responsive filter bar and accessible mobile navigation drawer',
            'SEO-friendly URL structure and descriptive metadata per destination',
            'Optimized regional photography assets packaged in WebP format',
        ],
        qaAndSecurity: [
            'Strict server-side validation on traveler contact info and booking requests.',
            'Sanitized dynamic route slugs preventing invalid database lookups.',
            'Accessible button labels, focus rings, and readable text overlays across photo cards.',
            'Clean responsive layout verified from compact Android screens up to desktops.',
        ],
        architecture:
            'Next.js frontend styled with Tailwind CSS connected to Node.js API routes and a document/relational catalog layer for destinations, schedules, and traveler inquiries.',
        challenges:
            'Keeping image-rich destination pages lightweight on mobile networks while organizing multi-day itinerary details clearly.',
        implementation:
            'Applied responsive image sizing, lazy loading below the fold, modular itinerary data models, and accessible keyboard-friendly filter controls.',
        technologies: ['Next.js', 'React', 'Tailwind CSS', 'Node.js', 'MongoDB'],
        image: '/images/portfolio/explorer-nature.webp',
        relatedService: {
            title: 'Product & Software Engineering',
            url: '/services/product-software-engineering',
            desc: 'Explore our custom full-stack web application and platform engineering services.',
        },
        relatedSlugs: ['globe-trekker', 'goexplore-resorts'],
    },
    {
        id: 'autosupport',
        slug: 'autosupport',
        title: 'AutoSupport',
        category: 'AI Automation',
        projectType: 'Support Automation',
        featured: false,
        imagePosition: 'top',
        tagline: 'Knowledge-grounded support triage and human-escalation assistant.',
        shortDescription:
            'An AI automation prototype that classifies incoming support requests, drafts grounded replies from product documentation, and routes complex issues cleanly to human teams.',
        overview:
            'AutoSupport explores practical customer support automation with human-in-the-loop safeguards. Rather than attempting fully unsupervised replies for every inquiry, the system focuses on instant triage, documentation retrieval, and structured handoff summaries.',
        contextParagraphs: [
            'Support queues stall when agents spend half their day copying repetitive answers from help articles or re-reading long threads just to summarize billing disputes for Tier 2 escalation.',
            'AutoSupport removes that friction responsibly: drafting grounded answers strictly from verified docs while automatically routing ambiguous or account-sensitive tickets to human specialists with complete context.',
        ],
        objective:
            'Reduce repetitive first-response drafting for common product questions while ensuring billing, account-sensitive, or ambiguous tickets are routed reliably to human support staff.',
        constraints: [
            'Balancing multi-turn conversational context against prompt-injection risks and runaway token usage.',
            'Preventing automated responses from fabricating refunds, policy exceptions, or account actions.',
            'Ensuring every escalated ticket arrives with a structured summary, intent tag, and priority level.',
            'Protecting public-facing support endpoints with distributed rate limiting and strict payload bounds.',
        ],
        solution:
            'We built a Node.js and Python orchestration layer backed by Redis rate limiting and a curated knowledge index. Incoming inquiries are categorized by intent, drafted from verified docs when appropriate, or packaged into a clean escalation payload for human agents.',
        features: [
            'Automated intent classification and priority tagging for incoming support tickets',
            'Documentation-grounded draft replies with explicit policy scope boundaries',
            'Deterministic human-handoff triggers for billing, security, and uncertain inquiries',
            'Structured handoff summaries preserving key user details for faster resolution',
            'Sliding-window per-session rate limiting and strict payload validation',
            'Graceful fallback queueing whenever upstream LLM endpoints time out',
        ],
        architectureDetails: [
            {
                layer: 'Ingestion & Widget',
                detail: 'Lightweight web chat and ticket form submitting validated JSON payloads to the triage API.',
            },
            {
                layer: 'Orchestration Layer',
                detail: 'Node.js and Python workers separating intent classification, knowledge lookup, and structured response formatting.',
            },
            {
                layer: 'Rate Limiting & Cache',
                detail: 'Redis sliding-window limits and short-lived session state controlling abuse and upstream API token budgets.',
            },
            {
                layer: 'Persistence',
                detail: 'PostgreSQL ticket and audit log schema capturing intent tags, escalation reasons, and agent handover notes.',
            },
        ],
        deliverables: [
            'Support triage orchestration API and structured ticket routing schema',
            'Knowledge-grounded reply drafting pipeline with strict refusal rules',
            'Human-in-the-loop escalation summary templates for support teams',
            'Redis rate-limiting and request validation middleware',
            'Error-fallback handling specification for upstream model downtime',
        ],
        qaAndSecurity: [
            'History turn limits and payload size caps blocking context-stuffing attacks.',
            'System instructions strictly separated from raw customer message text.',
            'No autonomous billing or account-mutation rights exposed to model outputs.',
            'Structured logging capturing latency and error categories without leaking user PII.',
        ],
        architecture:
            'Event-driven web widget and backend API using Node.js, Redis for sliding-window rate limiting and session state, and structured LLM API orchestration.',
        challenges:
            'Balancing helpful conversational context across multiple turns against prompt injection risks and runaway token usage.',
        implementation:
            'Enforced strict conversation history caps, input validation, separated system instructions, and clean error fallbacks when upstream LLM APIs are unavailable.',
        technologies: ['Node.js', 'Python', 'AI Agents', 'AI API Integration', 'Redis', 'PostgreSQL'],
        image: '/images/portfolio/autosupport.webp',
        relatedService: {
            title: 'Business Process Automation',
            url: '/services/business-process-automation',
            desc: 'See how we design human-in-the-loop workflow automation and support agents.',
        },
        relatedSlugs: ['medibot-ai', 'smartsync'],
    },
    {
        id: 'neonmarket',
        slug: 'neonmarket',
        title: 'NeonMarket',
        category: 'Software Development',
        projectType: 'Digital Marketplace',
        featured: false,
        imagePosition: 'top',
        tagline: 'Real-time digital marketplace and order-book interface architecture.',
        shortDescription:
            'A frontend and backend web architecture showcase exploring responsive market tables, real-time state synchronization, and clean transaction workflows.',
        overview:
            'NeonMarket is a software architecture concept demonstrating how complex data-dense trading and marketplace interfaces can stay legible, responsive, and structured across desktop and mobile viewports.',
        contextParagraphs: [
            'Real-time dashboards often degrade rapidly under frequent updates, triggering full-page React re-renders that stall keyboard input, flicker numeric columns, and drain laptop batteries.',
            'NeonMarket focuses on disciplined frontend state isolation and predictable backend caching so high-frequency market tables remain crisp and responsive.',
        ],
        objective:
            'Architect a clean marketplace interface capable of displaying live updates, asset filters, and multi-step order/checkout interactions without overwhelming the user or stalling browser rendering.',
        constraints: [
            'Isolating high-frequency row updates so static navigation chrome, search bars, and side panels do not re-render unnecessarily.',
            'Maintaining tabular legibility and WCAG contrast inside a dense dark-surface marketplace theme.',
            'Supporting predictable keyboard navigation and screen-reader clarity across interactive data tables.',
            'Decoupling public read streams from authenticated order submission endpoints.',
        ],
        solution:
            'We built a modular Next.js and TypeScript component architecture using scoped state slices and memoized row cells, paired with a Redis-backed caching and event stream backend blueprint.',
        features: [
            'Modular market overview header with clean filterable asset listing tables',
            'Isolated state subscriptions minimizing unnecessary component tree re-renders',
            'Responsive dark-surface data cards with aligned tabular numerals',
            'Structured multi-step transaction summary with clear confirmation states',
            'REST/event API boundary separating high-read market snapshots from mutations',
            'Explicit loading skeletons, empty filters, and stale-connection indicators',
        ],
        architectureDetails: [
            {
                layer: 'Frontend Architecture',
                detail: 'Next.js, React, and TypeScript modules using memoized row renderers and scoped state updates for fluid interaction.',
            },
            {
                layer: 'Backend Services',
                detail: 'Node.js API layer applying strict validation, idempotent order keys, and clear rate-limit protections.',
            },
            {
                layer: 'Cache & Pub/Sub',
                detail: 'Redis caching layer shielding relational storage from repeated burst reads across active market views.',
            },
            {
                layer: 'Ledger Storage',
                detail: 'PostgreSQL transactional schema outline keeping balances, orders, and audit records strictly consistent.',
            },
        ],
        deliverables: [
            'Responsive dark-surface marketplace UI and filterable table architecture',
            'Scoped state management pattern preventing full-page re-render churn',
            'Redis caching and event fan-out backend architecture design',
            'PostgreSQL transactional schema blueprint for marketplace records',
            'Explicit loading, empty, and reconnect state components',
        ],
        qaAndSecurity: [
            'Strict numeric precision and server-side validation on order request payloads.',
            'Clear visual contrast on gain/loss indicators without relying on color alone.',
            'Keyboard-accessible table filters, tabs, and modal confirmation flows.',
            'No unvalidated client-side totals trusted for backend transaction logic.',
        ],
        architecture:
            'Next.js, React, and TypeScript frontend paired with Node.js APIs, Redis pub/sub caching patterns, and PostgreSQL persistence modeling.',
        challenges:
            'Maintaining smooth UI responsiveness and accessible keyboard navigation in dense, real-time data interfaces.',
        implementation:
            'Decoupled streaming data panels from static navigation chrome, used memoized row rendering, and designed clean loading and error states.',
        technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Redis', 'PostgreSQL'],
        image: '/images/portfolio/neonmarket.webp',
        relatedService: {
            title: 'Product & Software Engineering',
            url: '/services/product-software-engineering',
            desc: 'Discover how we build clean, high-responsiveness web applications and SaaS interfaces.',
        },
        relatedSlugs: ['fots-furniture', 'smartsync'],
    },
    {
        id: 'smartsync',
        slug: 'smartsync',
        title: 'SmartSync',
        category: 'Cloud & Systems',
        projectType: 'IoT Telemetry Platform',
        featured: false,
        imagePosition: 'top',
        tagline: 'Unified device telemetry ingestion and real-time status dashboard.',
        shortDescription:
            'A cloud systems prototype demonstrating normalized JSON telemetry schemas, MQTT message ingestion, and a unified monitoring dashboard for connected devices.',
        overview:
            'SmartSync investigates how heterogeneous connected devices and telemetry feeds can be normalized into one clean event schema and monitored through a single operational web dashboard.',
        contextParagraphs: [
            'Connected hardware deployments quickly accumulate incompatible payload formats across firmware revisions and vendors, making unified alerting and historical diagnostics fragile.',
            'SmartSync introduces a strict broker-to-worker contract that validates every incoming message, quarantines malformed payloads safely, and surfaces live fleet health clearly.',
        ],
        objective:
            'Simplify fragmented device event payloads into a consistent schema with dependable message routing, historical time-series storage, and clear alerting states for operations teams.',
        constraints: [
            'Handling intermittent field connectivity, duplicate retries, and out-of-order telemetry timestamps gracefully.',
            'Validating heterogeneous device payloads strictly without silently dropping critical fault alerts.',
            'Keeping broker workers lightweight, observable, and reproducible across developer and cloud environments.',
            'Separating latest device heartbeat snapshots from long-term historical trend queries.',
        ],
        solution:
            'We designed a broker-oriented ingestion pipeline using MQTT and Node.js workers that validate incoming messages against a unified JSON schema, persist time-series readings in PostgreSQL, update Redis heartbeat snapshots, and stream status changes to the React monitoring UI.',
        features: [
            'Unified JSON telemetry contract normalizing payloads across diverse device types',
            'MQTT broker ingestion with strict worker schema validation and dead-letter logging',
            'Idempotent event handling preventing duplicate readings on network retries',
            'Live device status cards with configurable heartbeat timeout indicators',
            'Historical trend storage organized for predictable operational queries',
            'Containerized Docker Compose stack for reproducible deployment and testing',
        ],
        architectureDetails: [
            {
                layer: 'Ingestion Pipeline',
                detail: 'MQTT broker feeding stateless Node.js workers performing schema validation and idempotent event normalization.',
            },
            {
                layer: 'Hot State Cache',
                detail: 'Redis tracking latest device online/offline heartbeats for instant fleet overview rendering.',
            },
            {
                layer: 'Time-Series Storage',
                detail: 'PostgreSQL tables indexed by device ID and event timestamp for clean trend lookups and alert audits.',
            },
            {
                layer: 'Operations Dashboard',
                detail: 'React monitoring interface surfacing fleet status filters, anomaly flags, and malformed-payload visibility.',
            },
        ],
        deliverables: [
            'Unified JSON telemetry schema contract and validation rules',
            'MQTT ingestion worker blueprint with dead-letter quarantine handling',
            'PostgreSQL time-series and Redis heartbeat storage architecture',
            'Responsive operational monitoring dashboard interface',
            'Dockerized local and staging stack setup documentation',
        ],
        qaAndSecurity: [
            'Malformed payloads logged to dead-letter queues without crashing ingestion workers.',
            'Per-device scoped credentials assumed for broker publishing boundaries.',
            'Idempotent event keys preventing inflated alert counts during reconnect bursts.',
            'Clean container health checks supporting automated orchestration restarts.',
        ],
        architecture:
            'Node.js ingestion workers connected to an MQTT broker, PostgreSQL time-series storage, Redis state cache, and a React monitoring dashboard packaged with Docker.',
        challenges:
            'Handling intermittent device connectivity, out-of-order telemetry events, and schema validation without dropping critical alerts.',
        implementation:
            'Introduced idempotent event IDs, dead-letter logging for malformed payloads, heartbeat timeouts, and containerized local development stacks.',
        technologies: ['Node.js', 'PostgreSQL', 'Redis', 'Docker', 'React', 'Cloud Architecture'],
        image: '/images/portfolio/smartsync.webp',
        relatedService: {
            title: 'Data & Cloud Infrastructure',
            url: '/services/data-cloud-infrastructure',
            desc: 'Explore our cloud architecture, containerization, and backend reliability services.',
        },
        relatedSlugs: ['neonmarket', 'autosupport'],
    },
    {
        id: 'orbital-agency',
        slug: 'orbital-agency',
        title: 'Orbital Agency',
        category: 'Software Development',
        projectType: 'Interactive 3D Web',
        featured: false,
        imagePosition: 'top',
        tagline: 'Interactive WebGL & 3D web composition experiment.',
        shortDescription:
            'An interactive frontend labs concept exploring lightweight Three.js and React Three Fiber compositions with reduced-motion and mobile fallbacks.',
        overview:
            'Orbital Agency was built as an internal frontend engineering experiment to evaluate interactive 3D web scenes using Three.js and React Three Fiber while keeping bundle size, accessibility, and mobile fallbacks under tight discipline.',
        contextParagraphs: [
            'Heavy WebGL experiences frequently degrade brand sites by stalling initial rendering, spiking mobile battery drain, and breaking accessibility for visitors sensitive to motion.',
            'Orbital Agency tests a pragmatic middle ground: lightweight procedural geometry loaded strictly after initial paint with automatic fallbacks for small screens and reduced-motion preferences.',
        ],
        objective:
            'Explore how subtle 3D geometry and interactive motion can elevate brand storytelling without blocking initial page render or degrading usability on lower-powered mobile devices.',
        constraints: [
            'Preventing WebGL bundle weight and shader initialization from delaying Largest Contentful Paint (LCP).',
            'Keeping procedural scenes responsive without relying on multi-megabyte external GLTF downloads.',
            'Providing an intentional static visual fallback when prefers-reduced-motion or low-power screens are detected.',
            'Preventing layout shifts while the client-only 3D canvas mounts asynchronously.',
        ],
        solution:
            'We separated the 3D scene into a dynamically imported client-only chunk (`ssr: false`) gated on viewport width and `prefers-reduced-motion`, rendering a crisp static visual composition immediately on load and deferring canvas initialization until browser idle time.',
        features: [
            'Code-split dynamic client loading of Three.js scenes protecting initial HTML paint',
            'Procedural geometry and shared materials keeping asset payloads lightweight',
            'Automatic static fallback for mobile viewports and reduced-motion preferences',
            'Smooth interactive camera parallax tuned for desktop pointer movement',
            'Fixed aspect-ratio staging frame preventing Cumulative Layout Shift',
            'Clean disposal hooks releasing GPU resources on route navigation',
        ],
        architectureDetails: [
            {
                layer: 'Core Shell',
                detail: 'Next.js and React static layout serving immediate typography, navigation, and static visual fallback before JS hydration.',
            },
            {
                layer: '3D Scene Chunk',
                detail: 'Dynamically imported Three.js and React Three Fiber module isolated from the shared main application bundle.',
            },
            {
                layer: 'Motion Gating',
                detail: 'Runtime media-query and viewport checks respecting prefers-reduced-motion and throttling frame loops gracefully.',
            },
            {
                layer: 'Resource Lifecycle',
                detail: 'Explicit geometry and material unmount cleanup preventing WebGL memory leaks during SPA route transitions.',
            },
        ],
        deliverables: [
            'Code-split interactive 3D hero scene experiment and fallback shell',
            'Procedural geometry setup minimizing external network dependencies',
            'Motion-gating utility checking viewport capacity and accessibility flags',
            'Clean unmount cleanup hooks for multi-page Next.js navigation',
            'Technical notes documenting trade-offs between CSS motion and WebGL',
        ],
        qaAndSecurity: [
            'Verified fallback rendering cleanly when WebGL context is unavailable or disabled.',
            'Respects operating-system prefers-reduced-motion settings automatically.',
            'No blocking synchronous scripts placed before hero headline rendering.',
            'GPU memory cleanly disposed on navigation away from the route.',
        ],
        architecture:
            'Next.js and React with dynamic code splitting for Three.js and React Three Fiber, paired with Tailwind CSS layout framing.',
        challenges:
            'Preventing WebGL initialization from impacting Largest Contentful Paint (LCP) or causing layout shift.',
        implementation:
            'Reserved fixed aspect containers, deferred canvas mount until browser idle time, and minimized draw calls through shared materials.',
        technologies: ['React', 'Next.js', 'Three.js', 'Framer Motion', 'Tailwind CSS'],
        image: '/images/portfolio/orbital-agency.webp',
        relatedService: {
            title: 'Product & Software Engineering',
            url: '/services/product-software-engineering',
            desc: 'See how we balance refined frontend interactions with production performance.',
        },
        relatedSlugs: ['globe-trekker', 'fots-furniture'],
    },
];

export const portfolioBySlug = portfolioProjects.reduce((acc, project) => {
    acc[project.slug] = project;
    return acc;
}, {});

export function getFeaturedProjects() {
    return portfolioProjects.filter((p) => p.featured);
}

export function getRelatedProjects(slugs = []) {
    return slugs.map((s) => portfolioBySlug[s]).filter(Boolean);
}
