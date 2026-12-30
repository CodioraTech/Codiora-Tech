import TechBadge from '@/components/ui/TechBadge';

/**
 * Clean local technology badge collection (replaces external CDN icon hotlinking).
 */
export default function TechMarquee({ technologies = [] }) {
    if (!technologies || technologies.length === 0) return null;

    return (
        <div className="flex flex-wrap items-center justify-center gap-2.5 py-4">
            {technologies.map((tech) => (
                <TechBadge key={tech} variant="white" className="px-4 py-2 text-sm">
                    {tech}
                </TechBadge>
            ))}
        </div>
    );
}
