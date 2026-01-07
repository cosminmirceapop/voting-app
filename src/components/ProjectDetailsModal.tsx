import React from 'react';
import { Project } from '@/hooks/useProjects';
import { useAuth } from '@/context/AuthContext';

interface ProjectDetailsModalProps {
    project: Project | null;
    isOpen: boolean;
    onClose: () => void;
    onVote: (id: string) => void;
    onEdit?: (project: Project) => void;
}

export function ProjectDetailsModal({ project, isOpen, onClose, onVote, onEdit }: ProjectDetailsModalProps) {
    const { user } = useAuth();

    if (!isOpen || !project) return null;

    const isOwner = user && project.userId === user.uid;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            <div
                className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
                onClick={onClose}
            />

            <div className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl bg-gradient-to-br from-secondary-dark to-primary-dark p-1 shadow-2xl border border-white/20">
                <div className="relative flex flex-col overflow-hidden rounded-[22px] bg-cabin-dark">

                    {/* Close Button */}
                    <button
                        onClick={onClose}
                        className="absolute right-4 top-4 z-20 rounded-full bg-black/20 p-2 text-white/70 backdrop-blur-md transition-all hover:bg-black/40 hover:text-white"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="18" y1="6" x2="6" y2="18"></line>
                            <line x1="6" y1="6" x2="18" y2="18"></line>
                        </svg>
                    </button>

                    {/* Image Section */}
                    {project.imageUrl && (
                        <div className="relative w-full aspect-video md:aspect-[21/9] overflow-hidden bg-black/50">
                            <img
                                src={project.imageUrl}
                                alt={project.title}
                                className="h-full w-full object-contain"
                            />
                        </div>
                    )}

                    {/* Content Section */}
                    <div className="p-6 md:p-8 space-y-6">
                        <div className="flex flex-col gap-4 space-y-4">
                            <div>
                                <h2 className="text-3xl font-bold text-white md:text-4xl mb-2">
                                    {project.title}
                                </h2>
                                <div className="flex items-center gap-3">
                                    <div className="h-10 w-10 rounded-full bg-gradient-to-br from-primary to-green-600 flex items-center justify-center text-sm font-bold text-white uppercase shadow-lg">
                                        {project.author.substring(0, 2)}
                                    </div>
                                    <div>
                                        <p className="text-sm text-blue-200">Created by</p>
                                        <p className="font-medium text-white">{project.author}</p>
                                    </div>
                                </div>
                            </div>

                            <div className="prose prose-invert max-w-none">
                                <p className="text-lg text-blue-100 leading-relaxed whitespace-pre-wrap">
                                    {project.description}
                                </p>
                            </div>

                            {/* Links */}
                            <div className="flex flex-wrap gap-4 pt-4">
                                {project.url && (
                                    <a
                                        href={project.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-2 rounded-full bg-white/10 px-5 py-2.5 font-medium text-white transition-all hover:bg-white hover:text-primary-dark"
                                    >
                                        <span>🔗</span> Live Demo
                                    </a>
                                )}
                                {project.githubUrl && (
                                    <a
                                        href={project.githubUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-2 rounded-full bg-white/10 px-5 py-2.5 font-medium text-white transition-all hover:bg-white/20"
                                    >
                                        <span>💻</span> View Code
                                    </a>
                                )}
                            </div>
                        </div>

                        {/* Footer Actions */}
                        <div className="flex items-center justify-between border-t border-white/10 pt-6 mt-8">
                            <div className="flex items-center gap-3">
                                <span className="text-sm text-blue-200">
                                    Added on {new Date(project.createdAt).toLocaleDateString()}
                                </span>
                            </div>

                            <div className="flex items-center gap-3">
                                {isOwner && onEdit && (
                                    <button
                                        onClick={() => {
                                            onEdit(project);
                                            onClose();
                                        }}
                                        className="flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 font-medium text-white transition-all hover:bg-white hover:text-primary-dark"
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"></path>
                                        </svg>
                                        Edit
                                    </button>
                                )}
                                <button
                                    onClick={() => {
                                        if (isOwner) return;
                                        onVote(project.id);
                                    }}
                                    disabled={!!isOwner}
                                    className={`flex items-center gap-2 rounded-full px-6 py-2.5 font-bold shadow-lg transition-all active:scale-95 ${isOwner
                                            ? 'bg-white/5 text-white/50 cursor-not-allowed'
                                            : 'bg-gradient-to-r from-accent-warm to-orange-600 text-white hover:brightness-110 hover:-translate-y-0.5'
                                        }`}
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                        <path d="M2 10.5a1.5 1.5 0 113 0v6a1.5 1.5 0 01-3 0v-6zM6 10.333v5.43a2 2 0 001.106 1.79l.05.025A4 4 0 008.943 18h5.416a2 2 0 001.962-1.608l1.2-6A2 2 0 0015.56 8H12V4a2 2 0 00-2-2 1 1 0 00-1 1v.667a4 4 0 01-.8 2.4L6.8 7.933a4 4 0 00-.8 2.4z" />
                                    </svg>
                                    <span>{project.votes} Votes</span>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
