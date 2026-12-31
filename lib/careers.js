/**
 * Single source of truth for Codiora Tech Careers & Talent Pool roles.
 * Honest Dhaka / Remote listings without unverified office or compensation claims.
 */

export const careerRoles = [
    {
        slug: 'ai-integrated-full-stack-engineer',
        title: 'AI-Integrated Full-Stack Engineer',
        department: 'Engineering & AI',
        level: 'Mid to Senior',
        employmentType: 'Full-Time (Hybrid / Remote)',
        location: 'Dhaka, Bangladesh / Remote',
        status: 'closed',
        description:
            'Build full-stack web applications with React, Next.js, Node.js, and Python while integrating LLM APIs, retrieval pipelines, and workflow automation into production software.',
        responsibilities: [
            'Architect and build maintainable frontend and backend features with Next.js, React, Node.js, and Python (FastAPI).',
            'Integrate LLM APIs, Retrieval-Augmented Generation (RAG) pipelines, and structured tool workflows with clear guardrails.',
            'Design relational and document schemas in PostgreSQL, MongoDB, and Redis.',
            'Write clean automated tests, participate in code reviews, and ship reliably via Docker and CI/CD.',
        ],
        requirements: [
            'Solid production experience with React, Next.js, TypeScript/JavaScript, and Tailwind CSS.',
            'Practical backend experience in Node.js (Express/NestJS) and/or Python (FastAPI).',
            'Hands-on familiarity with SQL databases (PostgreSQL/MySQL), REST API design, and Git workflows.',
            'Demonstrated experience building or integrating LLM APIs, structured prompting, or automation pipelines.',
        ],
        bonusSkills: [
            'Experience with hybrid search, pgvector, or RAG evaluation workflows.',
            'Familiarity with Docker, AWS/Vercel deployments, and Playwright testing.',
        ],
    },
    {
        slug: 'senior-full-stack-engineer',
        title: 'Senior Full-Stack Engineer',
        department: 'Software Engineering',
        level: 'Senior',
        employmentType: 'Full-Time',
        location: 'Dhaka, Bangladesh / Remote',
        status: 'closed',
        description:
            'Lead end-to-end architecture and delivery for custom web applications, SaaS platforms, and backend APIs with an emphasis on code quality, security, and maintainability.',
        responsibilities: [
            'Design modular frontend and backend architectures tailored to client business requirements.',
            'Build accessible, high-performance interfaces in React, Next.js, and TypeScript.',
            'Model clean PostgreSQL schemas, optimize slow queries, and enforce API validation and security practices.',
            'Conduct thoughtful code reviews and collaborate directly with stakeholders during technical scoping.',
        ],
        requirements: [
            'Strong track record shipping production web applications with React/Next.js and Node.js or Python.',
            'Deep understanding of relational data modeling, authentication, and API security fundamentals.',
            'Clear written communication and comfort working asynchronously with technical specs.',
        ],
        bonusSkills: [
            'Experience with NestJS, FastAPI, Redis, and Docker containerization.',
            'Familiarity with WCAG accessibility and Core Web Vitals optimization.',
        ],
    },
    {
        slug: 'product-designer',
        slugAliases: ['product-designer-ui-ux'],
        title: 'Product Designer (UI/UX)',
        department: 'Design',
        level: 'Mid to Senior',
        employmentType: 'Full-Time / Contract',
        location: 'Dhaka, Bangladesh / Remote',
        status: 'closed',
        description:
            'Translate complex software and AI workflows into minimalist, accessible interfaces and reusable component design systems that pair seamlessly with engineering.',
        responsibilities: [
            'Map user flows, information architecture, and wireframes for SaaS platforms and web applications.',
            'Build clean, tokenized component libraries and responsive layouts in Figma.',
            'Partner closely with frontend engineers to preserve typography, spacing, and interaction quality in code.',
            'Review interfaces for practical WCAG accessibility, contrast, and mobile ergonomics.',
        ],
        requirements: [
            'Portfolio showcasing clean web applications, SaaS dashboards, or digital agency product design.',
            'Strong proficiency in Figma (auto-layout, variables, component systems).',
            'Working understanding of responsive HTML/CSS and modern frontend layout constraints.',
        ],
        bonusSkills: [
            'Experience designing interfaces for AI assistants, search tools, or workflow automation software.',
        ],
    },
    {
        slug: 'ai-research-scientist',
        title: 'AI & ML Systems Engineer',
        department: 'AI Engineering',
        level: 'Mid to Senior',
        employmentType: 'Talent Pool',
        location: 'Dhaka, Bangladesh / Remote',
        status: 'closed',
        description:
            'Design applied machine learning services, retrieval evaluation harnesses, and reliable Python inference backends integrated into customer-facing software.',
        responsibilities: [
            'Evaluate when foundation model integration, RAG, or custom ML models best fit a product problem.',
            'Build clean Python data preprocessing, evaluation, and FastAPI model-serving pipelines.',
            'Collaborate with software engineers to monitor latency, output quality, and safety boundaries.',
        ],
        requirements: [
            'Strong Python engineering fundamentals and experience with applied ML or LLM systems.',
            'Experience building evaluation datasets and diagnosing model or retrieval failure modes.',
        ],
        bonusSkills: [
            'Experience with Docker, PostgreSQL, and cloud inference deployments.',
        ],
    },
    {
        slug: 'growth-marketing-lead',
        title: 'Technical SEO & Content Strategist',
        department: 'Growth',
        level: 'Mid Level',
        employmentType: 'Talent Pool',
        location: 'Dhaka, Bangladesh / Remote',
        status: 'closed',
        description:
            'Partner with engineering to maintain technical SEO hygiene, publish authentic technical content, and improve organic discoverability for software and AI buyers.',
        responsibilities: [
            'Audit search visibility, site structure, internal linking, and technical metadata.',
            'Collaborate with engineers to turn real architecture insights into clear educational articles.',
            'Analyze search console and consent-gated analytics to guide content priorities.',
        ],
        requirements: [
            'Hands-on experience with B2B technology SEO, structured data, and editorial writing.',
            'Ability to communicate technical software concepts accurately without hype.',
        ],
        bonusSkills: [
            'Familiarity with Next.js metadata patterns and Core Web Vitals.',
        ],
    },
];

export function getCareerBySlug(slug) {
    return (
        careerRoles.find(
            (role) => role.slug === slug || (role.slugAliases && role.slugAliases.includes(slug))
        ) || null
    );
}

export function getAllCareerSlugs() {
    const slugs = [];
    careerRoles.forEach((role) => {
        slugs.push(role.slug);
        if (role.slugAliases) {
            role.slugAliases.forEach((alias) => slugs.push(alias));
        }
    });
    return slugs;
}

export function getOpenCareerSlugs() {
    const slugs = [];
    careerRoles
        .filter((role) => role.status === 'open')
        .forEach((role) => {
            slugs.push(role.slug);
            if (role.slugAliases) {
                role.slugAliases.forEach((alias) => slugs.push(alias));
            }
        });
    return slugs;
}
