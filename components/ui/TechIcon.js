import {
    Accessibility,
    Blocks,
    Bot,
    Braces,
    Cloud,
    Code2,
    Container,
    Database,
    FileCode2,
    Gauge,
    GitBranch,
    Layers,
    Link2,
    Server,
    Sparkles,
    Terminal,
    TestTube2,
    Webhook,
    Workflow,
    Zap,
} from 'lucide-react';

/**
 * Distinct crisp icons for every technology listed on Codiora Tech service pages.
 * Uses clean brand-recognizable marks where helpful and cohesive Lucide icons
 * for architectural concepts and tools.
 */
const SVG_MARKS = {
    'next.js': (
        <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" fill="none" aria-hidden="true">
            <circle cx="12" cy="12" r="10" fill="#17221B" />
            <path d="M8.5 16V8l7.5 9.8" stroke="#FFFFFF" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M15.5 8v4.5" stroke="#FFFFFF" strokeWidth="1.75" strokeLinecap="round" />
        </svg>
    ),
    react: (
        <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" fill="none" aria-hidden="true">
            <circle cx="12" cy="12" r="2" fill="#087EA4" />
            <ellipse cx="12" cy="12" rx="9" ry="3.8" stroke="#087EA4" strokeWidth="1.5" />
            <ellipse cx="12" cy="12" rx="9" ry="3.8" stroke="#087EA4" strokeWidth="1.5" transform="rotate(60 12 12)" />
            <ellipse cx="12" cy="12" rx="9" ry="3.8" stroke="#087EA4" strokeWidth="1.5" transform="rotate(120 12 12)" />
        </svg>
    ),
    typescript: (
        <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" fill="none" aria-hidden="true">
            <rect x="2.5" y="2.5" width="19" height="19" rx="3.5" fill="#3178C6" />
            <path d="M7 10h5m-2.5 0v7M17 11.4c-.5-.5-1.1-.8-1.9-.8-1 0-1.6.5-1.6 1.2 0 .8.6 1.1 1.7 1.5 1.3.4 2.1 1 2.1 2.1 0 1.2-1 2-2.4 2-1 0-1.8-.3-2.4-.9" stroke="#FFF" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
    ),
    javascript: (
        <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" fill="none" aria-hidden="true">
            <rect x="2.5" y="2.5" width="19" height="19" rx="3.5" fill="#F7DF1E" />
            <path d="M11 10.5v4.6c0 1.3-.7 2-1.9 2-.7 0-1.2-.3-1.6-.8M17.5 11.6c-.4-.5-1-.8-1.7-.8-.9 0-1.5.5-1.5 1.2 0 .7.5 1 1.6 1.4 1.2.4 1.9.9 1.9 1.9 0 1.1-.9 1.8-2.2 1.8-1 0-1.7-.3-2.2-1" stroke="#17221B" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
    ),
    mysql: (
        <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" fill="none" aria-hidden="true">
            <ellipse cx="12" cy="6.5" rx="7.5" ry="3" fill="#00758F" />
            <path d="M4.5 6.5v5.5c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3V6.5" stroke="#00758F" strokeWidth="1.6" />
            <path d="M4.5 12v5.5c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3V12" stroke="#F29111" strokeWidth="1.6" />
        </svg>
    ),
    mariadb: (
        <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" fill="none" aria-hidden="true">
            <ellipse cx="12" cy="6.5" rx="7.5" ry="3" fill="#003545" />
            <path d="M4.5 6.5v5.5c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3V6.5" stroke="#003545" strokeWidth="1.6" />
            <path d="M4.5 12v5.5c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3V12" stroke="#C0765A" strokeWidth="1.6" />
        </svg>
    ),
    graphql: (
        <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" fill="none" aria-hidden="true">
            <path d="M12 3L19.8 7.5v9L12 21l-7.8-4.5v-9L12 3z" stroke="#E10098" strokeWidth="1.5" />
            <path d="M12 3L19.8 16.5H4.2L12 3z" stroke="#E10098" strokeWidth="1.1" opacity="0.65" />
            <circle cx="12" cy="3" r="1.5" fill="#E10098" />
            <circle cx="19.8" cy="7.5" r="1.5" fill="#E10098" />
            <circle cx="19.8" cy="16.5" r="1.5" fill="#E10098" />
            <circle cx="12" cy="21" r="1.5" fill="#E10098" />
            <circle cx="4.2" cy="16.5" r="1.5" fill="#E10098" />
            <circle cx="4.2" cy="7.5" r="1.5" fill="#E10098" />
        </svg>
    ),
    'tailwind css': (
        <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" fill="none" aria-hidden="true">
            <path d="M6.8 10.6C7.6 7.8 9.4 6.5 12 6.5c3.8 0 4.3 2.8 6.2 3.3 1.3.3 2.4-.2 3.3-1.4-.8 2.8-2.6 4.1-5.2 4.1-3.8 0-4.3-2.8-6.2-3.3-1.3-.3-2.4.2-3.3 1.4zM2.5 15.8c.8-2.8 2.6-4.1 5.2-4.1 3.8 0 4.3 2.8 6.2 3.3 1.3.3 2.4-.2 3.3-1.4-.8 2.8-2.6 4.1-5.2 4.1-3.8 0-4.3-2.8-6.2-3.3-1.3-.3-2.4.2-3.3 1.4z" fill="#0EA5E9" />
        </svg>
    ),
    'node.js': (
        <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" fill="none" aria-hidden="true">
            <path d="M12 2.5L20.5 7.4v9.2L12 21.5 3.5 16.6V7.4L12 2.5z" fill="#3C873A" />
            <path d="M9.5 14.5V9.5l5 5v-5" stroke="#FFF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    ),
    python: (
        <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" fill="none" aria-hidden="true">
            <path d="M11.9 3C8.2 3 8.5 4.6 8.5 4.6V6.8h3.5v.8H6.5S3 7.2 3 11.4s3 4 3 4h1.8v-2s-.1-3 2.9-3h4.5s2.8 0 2.8-2.7V5.4S18.4 3 11.9 3z" fill="#3776AB" />
            <path d="M12.1 21c3.7 0 3.4-1.6 3.4-1.6v-2.2H12v-.8h5.5S21 16.8 21 12.6s-3-4-3-4h-1.8v2s.1 3-2.9 3H8.8s-2.8 0-2.8 2.7v2.3S5.6 21 12.1 21z" fill="#FFD43B" />
            <circle cx="10.2" cy="5.2" r="0.9" fill="#FFF" />
            <circle cx="13.8" cy="18.8" r="0.9" fill="#FFF" />
        </svg>
    ),
    fastapi: (
        <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" fill="none" aria-hidden="true">
            <circle cx="12" cy="12" r="10" fill="#009688" />
            <path d="M13 5.5L7.5 13h4l-.5 5.5L16.5 11h-4l.5-5.5z" fill="#FFF" />
        </svg>
    ),
    postgresql: (
        <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" fill="none" aria-hidden="true">
            <ellipse cx="12" cy="6.5" rx="7.5" ry="3" fill="#336791" />
            <path d="M4.5 6.5v5.5c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3V6.5" stroke="#336791" strokeWidth="1.6" />
            <path d="M4.5 12v5.5c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3V12" stroke="#336791" strokeWidth="1.6" />
        </svg>
    ),
    mongodb: (
        <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" fill="none" aria-hidden="true">
            <path d="M12 2.5s5.5 4.8 5.5 10.6c0 4.2-2.7 6.8-5.5 8.4-2.8-1.6-5.5-4.2-5.5-8.4C6.5 7.3 12 2.5 12 2.5z" fill="#47A248" />
            <path d="M12 7v14" stroke="#E8F5E9" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
    ),
    redis: (
        <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" fill="none" aria-hidden="true">
            <path d="M12 3.5l8.5 3.8L12 11 3.5 7.3 12 3.5z" fill="#DC382D" />
            <path d="M3.5 11.5L12 15.2l8.5-3.7" stroke="#B71C1C" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M3.5 15.8L12 19.5l8.5-3.7" stroke="#8E0000" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    ),
    docker: (
        <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" fill="none" aria-hidden="true">
            <rect x="4" y="9.5" width="3" height="2.6" rx="0.4" fill="#2496ED" />
            <rect x="7.7" y="9.5" width="3" height="2.6" rx="0.4" fill="#2496ED" />
            <rect x="11.4" y="9.5" width="3" height="2.6" rx="0.4" fill="#2496ED" />
            <rect x="7.7" y="6.3" width="3" height="2.6" rx="0.4" fill="#2496ED" />
            <rect x="11.4" y="6.3" width="3" height="2.6" rx="0.4" fill="#2496ED" />
            <path d="M2.5 13h14.8c1.4 0 2.5-.5 3.4-1.3-.2 4.1-3.3 7.3-8.5 7.3-5.6 0-9.1-2.5-9.7-6z" fill="#2496ED" />
        </svg>
    ),
    aws: (
        <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" fill="none" aria-hidden="true">
            <path d="M6 12.5L8.2 6h1.3l2.2 6.5M6.7 10.6h4.2M13.2 6l1.3 6.5L16 7.8l1.5 4.7L18.8 6" stroke="#232F3E" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M4.5 16.5c4.5 3 10.5 3 15 0" stroke="#FF9900" strokeWidth="1.9" strokeLinecap="round" />
            <path d="M18.2 15.6l1.8.6-.7 1.8" stroke="#FF9900" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    ),
    vercel: (
        <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" fill="none" aria-hidden="true">
            <path d="M12 4L21 19.5H3L12 4z" fill="#17221B" />
        </svg>
    ),
    nestjs: (
        <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" fill="none" aria-hidden="true">
            <path d="M12 3L4 7.5v9L12 21l8-4.5v-9L12 3z" fill="#E0234E" />
            <path d="M8.5 15V9l7 6V9" stroke="#FFF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    ),
};

const LUCIDE_MAP = {
    'express.js': { icon: Server, color: 'text-[#344038]' },
    'github actions': { icon: GitBranch, color: 'text-[#24292E]' },
    linux: { icon: Terminal, color: 'text-[#17221B]' },
    openapi: { icon: FileCode2, color: 'text-[#4F7D3E]' },
    'rest api': { icon: Webhook, color: 'text-[#3B6B4F]' },
    'rest apis': { icon: Webhook, color: 'text-[#3B6B4F]' },
    'ai agents': { icon: Bot, color: 'text-[#2E5D3B]' },
    'large language models': { icon: Sparkles, color: 'text-[#3E6B47]' },
    'rag architecture': { icon: Layers, color: 'text-[#2F5E4E]' },
    'cloud architecture': { icon: Cloud, color: 'text-[#2B6CB0]' },
    'framer motion': { icon: Zap, color: 'text-[#8B5CF6]' },
    'accessibility (wcag)': { icon: Accessibility, color: 'text-[#1D4ED8]' },
    'schema.org json-ld': { icon: Braces, color: 'text-[#3B6B4F]' },
    lighthouse: { icon: Gauge, color: 'text-[#D97706]' },
    playwright: { icon: TestTube2, color: 'text-[#2F855A]' },
    'semantic html': { icon: Code2, color: 'text-[#E34F26]' },
    'api integration': { icon: Link2, color: 'text-[#3B6B4F]' },
    workflow: { icon: Workflow, color: 'text-[#2F5E4E]' },
    database: { icon: Database, color: 'text-[#336791]' },
    container: { icon: Container, color: 'text-[#2496ED]' },
};

export default function TechIcon({ name }) {
    const key = String(name || '').trim().toLowerCase();
    if (SVG_MARKS[key]) {
        return SVG_MARKS[key];
    }
    const lucideEntry = LUCIDE_MAP[key];
    if (lucideEntry) {
        const Icon = lucideEntry.icon;
        return <Icon className={`w-4 h-4 shrink-0 ${lucideEntry.color}`} aria-hidden="true" />;
    }
    return <Blocks className="w-4 h-4 shrink-0 text-sage" aria-hidden="true" />;
}
