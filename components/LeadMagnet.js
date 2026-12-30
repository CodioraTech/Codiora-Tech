import Button from '@/components/ui/Button';

export default function LeadMagnet() {
    return (
        <div className="bg-forest text-white border border-forest-soft rounded-3xl p-8 sm:p-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
            <div>
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-lime-brand">
                    Technical Scoping
                </span>
                <h3 className="font-heading text-2xl font-bold text-white mt-1.5">
                    Planning a software or AI initiative?
                </h3>
                <p className="text-sm text-white/75 mt-1 max-w-xl">
                    Share your goals and technical constraints to receive a structured discovery response from our engineering team.
                </p>
            </div>
            <Button href="/contact" variant="lime" size="md" arrow className="shrink-0">
                Start a Conversation
            </Button>
        </div>
    );
}
