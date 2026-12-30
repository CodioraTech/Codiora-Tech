import { CheckCircle2 } from 'lucide-react';
import Button from '@/components/ui/Button';

const MODELS = [
    {
        name: 'Milestone Project Delivery',
        badge: 'Best for Defined Products',
        description:
            'A structured engagement scoped around clearly defined deliverables, architecture milestones, and acceptance criteria, ideal for new web platforms, MVPs, or bounded automation builds.',
        points: [
            'Written discovery brief & architecture plan up front',
            'Milestone-linked progress reviews and staging builds',
            'Clear scope change process with zero surprise fees',
            'Full source code and handover documentation',
        ],
        featured: false,
    },
    {
        name: 'Dedicated Engineering Retainer',
        badge: 'Best for Evolving Products',
        description:
            'Ongoing software, AI, and cloud engineering capacity embedded alongside your product roadmap, well suited for SaaS teams shipping iterative features and continuous improvements.',
        points: [
            'Direct collaboration with dedicated engineers',
            'Iterative sprint cadence with weekly staging updates',
            'Flexible backlog reprioritization as requirements evolve',
            'Continuous maintenance, security patches & optimization',
        ],
        featured: true,
    },
    {
        name: 'Technical Audit & AI Advisory',
        badge: 'Best for Scoping & Modernization',
        description:
            'A focused technical review of your existing codebase, infrastructure, or AI automation opportunity that delivers an actionable roadmap before committing to full implementation.',
        points: [
            'Codebase, architecture & security hygiene review',
            'Honest evaluation of AI / RAG vs. standard software options',
            'Prioritized refactoring or automation implementation plan',
            'Clear engineering effort and milestone guidance',
        ],
        featured: false,
    },
];

export default function PricingModels() {
    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {MODELS.map((model) => (
                <div
                    key={model.name}
                    className={`rounded-3xl p-7 sm:p-8 border flex flex-col justify-between transition-all ${
                        model.featured
                            ? 'bg-forest text-white border-forest-soft shadow-card'
                            : 'bg-white text-forest border-line shadow-soft'
                    }`}
                >
                    <div>
                        <span
                            className={`inline-block px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wider mb-5 ${
                                model.featured
                                    ? 'bg-white/10 text-lime-brand'
                                    : 'bg-lime-soft text-forest border border-lime-border'
                            }`}
                        >
                            {model.badge}
                        </span>
                        <h3
                            className={`font-heading text-2xl font-bold mb-3 ${
                                model.featured ? 'text-white' : 'text-forest'
                            }`}
                        >
                            {model.name}
                        </h3>
                        <p
                            className={`text-sm leading-relaxed mb-6 ${
                                model.featured ? 'text-white/75' : 'text-ink-muted'
                            }`}
                        >
                            {model.description}
                        </p>

                        <ul className="space-y-3 mb-8">
                            {model.points.map((point) => (
                                <li
                                    key={point}
                                    className={`flex items-start gap-2.5 text-sm ${
                                        model.featured ? 'text-white/85' : 'text-ink-secondary'
                                    }`}
                                >
                                    <CheckCircle2
                                        className={`w-4 h-4 shrink-0 mt-0.5 ${
                                            model.featured ? 'text-lime-brand' : 'text-sage'
                                        }`}
                                        aria-hidden="true"
                                    />
                                    <span>{point}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <Button
                        href={`/contact?service=${encodeURIComponent(model.name)}`}
                        variant={model.featured ? 'lime' : 'primary'}
                        size="md"
                        arrow
                        className="w-full"
                    >
                        Request Scoping Call
                    </Button>
                </div>
            ))}
        </div>
    );
}
