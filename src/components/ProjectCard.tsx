import React from 'react';
import { Project } from '@/hooks/useProjects';
import { useAuth } from '@/context/AuthContext';

interface ProjectCardProps {
    project: Project;
    onVote: (id: string) => void;
    onEdit?: (project: Project) => void;
    onExpand: (project: Project) => void;
}

export function ProjectCard({ project, onVote, onEdit, onExpand }: ProjectCardProps) {
    const { user } = useAuth();

    // Check ownership: strictly by userId
    const isOwner = user && project.userId === user.uid;

    return (
        <div
            onClick={() => onExpand(project)}
            className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-secondary-dark to-primary-dark p-6 shadow-xl transition-all duration-300 hover:scale-[1.02] hover:from-primary hover:to-primary-light border border-white/10 cursor-pointer"
        >
            <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-primary-light/20 blur-3xl transition-all group-hover:bg-accent/20" />

            <div className="relative z-10 flex flex-col h-full justify-between">
                <div>
                    {project.imageUrl && (
                        <div className="mb-4 aspect-video w-full overflow-hidden rounded-lg">
                            <img
                                src={project.imageUrl}
                                alt={project.title}
                                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
                            />
                        </div>
                    )}
                    <h3 className="mb-2 text-2xl font-bold text-white">
                        {project.title}
                    </h3>
                    <p className="mb-4 text-sm text-blue-100 line-clamp-3">
                        {project.description}
                    </p>

                    <div className="mb-4 flex flex-wrap gap-3">
                        {project.url && (
                            <a
                                href={project.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={(e) => e.stopPropagation()}
                                className="flex items-center gap-1 text-xs font-medium text-blue-200 hover:text-white"
                            >
                                <span>🔗</span> Demo
                            </a>
                        )}
                        {project.githubUrl && (
                            <a
                                href={project.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={(e) => e.stopPropagation()}
                                className="flex items-center gap-1 text-xs font-medium text-blue-200 hover:text-white"
                            >
                                <span>💻</span> GitHub
                            </a>
                        )}
                    </div>
                </div>

                <div className="flex items-center justify-between border-t border-gray-200/20 pt-4 dark:border-white/10">
                    <div className="flex items-center gap-2">
                        <div className="h-8 w-8 rounded-full bg-gradient-to-br from-primary to-green-600 flex items-center justify-center text-xs font-bold text-white uppercase">
                            {project.author.substring(0, 2)}
                        </div>
                        <span className="text-xs font-medium text-blue-200 group-hover:text-white">
                            {project.author}
                        </span>
                    </div>

                    <div className="flex items-center gap-2">
                        {isOwner && onEdit && (
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    onEdit(project);
                                }}
                                className="rounded-full bg-white/10 p-2 text-white/70 hover:bg-white hover:text-primary-dark transition-colors"
                                title="Edit Project"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"></path>
                                </svg>
                            </button>
                        )}
                        <button
                            onClick={(e: React.MouseEvent) => {
                                e.stopPropagation();
                                if (isOwner) return; // Prevent voting if owner
                                onVote(project.id);
                            }}
                            disabled={!!isOwner}
                            className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${isOwner
                                ? 'bg-white/5 text-white/50 cursor-not-allowed'
                                : 'bg-white/10 hover:bg-white hover:text-primary-dark active:scale-95'
                                }`}
                            title={isOwner ? "You cannot vote on your own project" : "Vote for this project"}
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className={`h-5 w-5 ${isOwner ? 'text-white/50' : 'text-accent-warm group-hover:text-primary-dark'}`} viewBox="0 0 20 20" fill="currentColor">
                                <path d="M2 10.5a1.5 1.5 0 113 0v6a1.5 1.5 0 01-3 0v-6zM6 10.333v5.43a2 2 0 001.106 1.79l.05.025A4 4 0 008.943 18h5.416a2 2 0 001.962-1.608l1.2-6A2 2 0 0015.56 8H12V4a2 2 0 00-2-2 1 1 0 00-1 1v.667a4 4 0 01-.8 2.4L6.8 7.933a4 4 0 00-.8 2.4z" />
                            </svg>
                            <span className={isOwner ? 'text-white/50' : 'text-accent-warm group-hover:text-primary-dark'}>{project.votes}</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
