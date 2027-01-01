import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import TechBadge from './TechBadge';

export default function ProjectCard({ project, priority = false }) {
    if (!project) return null;

    return (
        <Link
            href={`/case-studies/${project.slug}`}
            className="group flex flex-col bg-white border border-line rounded-3xl overflow-hidden shadow-soft hover:border-forest/25 hover:shadow-card transition-all duration-300"
        >
            {/* Consistent 4:3 Visual Frame */}
            <div className="relative aspect-[4/3] w-full bg-surface-muted overflow-hidden border-b border-line">
                <Image
                    src={project.image}
                    alt={`${project.title}: ${project.category}`}
                    fill
                    priority={priority}
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className={`object-cover ${
                        project.imagePosition === 'center' ? 'object-center' : 'object-top'
                    } transition-transform duration-500 ease-out group-hover:scale-[1.03]`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest/45 via-transparent to-transparent pointer-events-none" />

                <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2 z-10">
                    <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-white/95 text-forest border border-line shadow-sm">
                        {project.category}
                    </span>
                    {project.projectType && (
                        <span className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-forest/85 text-lime-brand backdrop-blur-sm">
                            {project.projectType}
                        </span>
                    )}
                </div>
            </div>

            {/* Content */}
            <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                <div>
                    <div className="flex items-start justify-between gap-3 mb-2.5">
                        <h3 className="font-heading text-xl sm:text-2xl font-bold text-forest group-hover:text-sage transition-colors">
                            {project.title}
                        </h3>
                        <span className="w-8 h-8 rounded-full border border-line bg-surface-muted flex items-center justify-center text-forest group-hover:bg-forest group-hover:text-lime-brand group-hover:border-forest transition-colors shrink-0">
                            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                        </span>
                    </div>

                    <p className="text-sm text-ink-muted leading-relaxed mb-5 line-clamp-3">
                        {project.shortDescription}
                    </p>
                </div>

                <div>
                    <div className="flex flex-wrap gap-1.5 mb-5">
                        {(project.technologies || []).slice(0, 4).map((tech) => (
                            <TechBadge key={tech} variant="light">
                                {tech}
                            </TechBadge>
                        ))}
                    </div>

                    <div className="pt-4 border-t border-line flex items-center justify-between text-xs font-semibold text-forest">
                        <span>View Case Study</span>
                        <span className="text-sage group-hover:translate-x-0.5 transition-transform">
                            Read details →
                        </span>
                    </div>
                </div>
            </div>
        </Link>
    );
}
