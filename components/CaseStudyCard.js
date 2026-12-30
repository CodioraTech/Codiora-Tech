import ProjectCard from '@/components/ui/ProjectCard';

/**
 * Clean wrapper forwarding to the unified design system ProjectCard.
 */
export default function CaseStudyCard({ project, study }) {
    if (project) return <ProjectCard project={project} />;
    if (!study) return null;

    return (
        <div className="bg-white border border-line rounded-3xl p-7 shadow-soft">
            <h3 className="font-heading text-xl font-bold text-forest mb-2">{study.title}</h3>
            {study.problem && (
                <p className="text-sm text-ink-muted leading-relaxed mb-2">{study.problem}</p>
            )}
            {study.solution && (
                <p className="text-sm text-ink-secondary leading-relaxed">{study.solution}</p>
            )}
        </div>
    );
}
