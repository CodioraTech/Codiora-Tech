import { Cloud, Cpu, Database, Lock, ShieldCheck, Workflow } from 'lucide-react';
import SEO from '@/components/SEO';
import PageHeader from '@/components/ui/PageHeader';
import SectionHeader from '@/components/ui/SectionHeader';
import Button from '@/components/ui/Button';
import CtaSection from '@/components/ui/CtaSection';

const ARCHITECTURE_LAYERS = [
    {
        icon: Workflow,
        title: 'Application & Interface Layer',
        desc: 'Modular React and Next.js web applications built with responsive design systems, semantic markup, and predictable state management.',
    },
    {
        icon: Cpu,
        title: 'API & AI Orchestration Layer',
        desc: 'Validated Node.js and Python FastAPI endpoints coordinating domain logic, LLM integrations, RAG retrieval, and background task queues.',
    },
    {
        icon: Database,
        title: 'Data & Caching Layer',
        desc: 'Structured PostgreSQL, MongoDB, or MySQL databases paired with Redis for rate limiting, session state, and low-latency caching.',
    },
    {
        icon: Cloud,
        title: 'Deployment & Observability Layer',
        desc: 'Docker containers, automated CI/CD checks, structured error logging, health endpoints, and backup routines on AWS or Vercel.',
    },
];

const SECURITY_PRACTICES = [
    {
        icon: Lock,
        title: 'Environment & Secret Hygiene',
        desc: 'Private API keys and credentials remain server-side in environment variables, never committed to Git or leaked into client bundles.',
    },
    {
        icon: ShieldCheck,
        title: 'Defense-in-Depth Controls',
        desc: 'Strict Content-Security-Policy headers, input validation, request size caps, and Redis-backed rate limiting on public API routes.',
    },
];

export default function Platform() {
    return (
        <>
            <SEO
                title="Engineering Platform & Architecture | Codiora Tech"
                description="How Codiora Tech layers frontend applications, APIs, AI orchestration, databases, security controls, and cloud infrastructure."
                canonicalPath="/platform"
                breadcrumbs={[{ label: 'Platform Architecture', href: '/platform' }]}
            />

            <PageHeader
                eyebrow="Architecture"
                title="How we structure resilient software & AI systems."
                description="A clean separation of concerns across UI, API orchestration, data persistence, and cloud security keeps products adaptable as requirements evolve."
                breadcrumbs={[{ label: 'Platform Architecture', href: '/platform' }]}
                actions={
                    <>
                        <Button href="/portfolio" variant="primary" size="md" arrow>
                            Explore Our Work
                        </Button>
                        <Button href="/services/cloud-engineering" variant="secondary" size="md">
                            Cloud Engineering
                        </Button>
                    </>
                }
            />

            <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-canvas">
                <div className="max-w-7xl mx-auto space-y-20">
                    <div>
                        <SectionHeader
                            eyebrow="System Layers"
                            title="Four clean architectural layers."
                            className="mb-10"
                        />
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {ARCHITECTURE_LAYERS.map((layer) => {
                                const Icon = layer.icon;
                                return (
                                    <div
                                        key={layer.title}
                                        className="bg-white border border-line rounded-3xl p-7 shadow-soft"
                                    >
                                        <div className="w-11 h-11 rounded-2xl bg-lime-soft border border-lime-border text-forest flex items-center justify-center mb-5">
                                            <Icon className="w-5 h-5" aria-hidden="true" />
                                        </div>
                                        <h3 className="font-heading text-xl font-bold text-forest mb-2">
                                            {layer.title}
                                        </h3>
                                        <p className="text-sm text-ink-muted leading-relaxed">
                                            {layer.desc}
                                        </p>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    <div className="bg-forest text-white rounded-3xl p-8 sm:p-12 border border-forest-soft">
                        <SectionHeader
                            eyebrow="Security Baseline"
                            title="Practical security built into every layer."
                            dark
                            className="mb-8"
                        />
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {SECURITY_PRACTICES.map((item) => {
                                const Icon = item.icon;
                                return (
                                    <div
                                        key={item.title}
                                        className="bg-white/[0.06] border border-white/15 rounded-2xl p-6"
                                    >
                                        <Icon
                                            className="w-5 h-5 text-lime-brand mb-4"
                                            aria-hidden="true"
                                        />
                                        <h3 className="font-heading text-lg font-bold text-white mb-2">
                                            {item.title}
                                        </h3>
                                        <p className="text-sm text-white/75 leading-relaxed">
                                            {item.desc}
                                        </p>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </section>

            <CtaSection
                title="Need an architectural review for your platform?"
                description="Share your current stack or product blueprint and let's evaluate the cleanest path forward."
                primaryLabel="Start a Conversation"
                primaryHref="/contact"
                secondaryLabel="Our Process"
                secondaryHref="/process"
            />
        </>
    );
}
