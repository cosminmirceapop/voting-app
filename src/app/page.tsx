'use client';

import { useState } from 'react';
import { useProjects } from '@/hooks/useProjects';
import { useAuth } from '@/context/AuthContext';
import { ProjectCard } from '@/components/ProjectCard';
import { SubmitModal } from '@/components/SubmitModal';
import { ProjectDetailsModal } from '@/components/ProjectDetailsModal';

export default function Home() {
    const { projects, loading: projectsLoading, addProject, updateProject, voteProject, uploadImage } = useProjects();
    const { user, loading: authLoading, signInWithGoogle, logout } = useAuth();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingProject, setEditingProject] = useState<any>(null); // Type 'Project' would be better but requires import
    const [expandedProject, setExpandedProject] = useState<any>(null);

    const isLoading = projectsLoading || authLoading;

    const handleVote = (projectId: string) => {
        if (!user) {
            signInWithGoogle();
            return;
        }
        voteProject(projectId);
    };

    const handleNewProposal = () => {
        if (!user) {
            signInWithGoogle();
            return;
        }
        setEditingProject(null);
        setIsModalOpen(true);
    };

    const handleEditProject = (project: any) => {
        setEditingProject(project);
        setIsModalOpen(true);
    };

    const handleExpandProject = (project: any) => {
        setExpandedProject(project);
    };

    return (
        <main className="min-h-screen p-8">
            <div className="mx-auto max-w-7xl">
                <header
                    className="mb-12 flex flex-col items-center justify-between gap-6 rounded-2xl md:flex-row relative text-white"
                > {/* Subtle overlay for text readability if needed */}

                    <div className="relative z-10">
                        <h1 className="font-serif text-5xl font-extrabold text-cabin-dark tracking-wide">
                            Winter Project Challenge
                        </h1>
                        <p className="mt-2 text-lg text-primary font-medium">
                            Vote for your favorite projects
                        </p>
                    </div>

                    <div className="flex items-center gap-4">
                        {user ? (
                            <div className="flex items-center gap-4">
                                <div className="flex items-center gap-2 rounded-full bg-white/50 px-4 py-2 backdrop-blur-sm">
                                    {user.photoURL ? (
                                        <img src={user.photoURL} alt={user.displayName || 'User'} className="h-8 w-8 rounded-full" />
                                    ) : (
                                        <div className="h-8 w-8 rounded-full bg-primary text-white flex items-center justify-center font-bold">
                                            {user.displayName?.[0] || 'U'}
                                        </div>
                                    )}
                                    <span className="font-medium text-cabin-dark hidden sm:block">
                                        {user.displayName}
                                    </span>
                                </div>
                                <button
                                    onClick={() => logout()}
                                    className="rounded-full bg-white/30 px-4 py-2 text-sm font-semibold text-cabin-dark hover:bg-white/50 transition-colors"
                                >
                                    Log Out
                                </button>
                            </div>
                        ) : (
                            <button
                                onClick={() => signInWithGoogle()}
                                className="rounded-full bg-white px-6 py-2 font-bold text-primary shadow-lg transition-all hover:bg-gray-50 hover:scale-105 active:scale-95"
                            >
                                Sign In
                            </button>
                        )}

                        <button
                            onClick={handleNewProposal}
                            className="group relative inline-flex items-center justify-center overflow-hidden rounded-full bg-primary p-4 font-bold text-white shadow-xl transition-all hover:bg-primary-light hover:scale-105 active:scale-95"
                        >
                            <span className="mr-2 text-xl">❄️</span>
                            <span className="mr-2">New Proposal</span>
                            <div className="absolute inset-0 -z-10 bg-gradient-to-r from-primary to-blue-600 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                        </button>
                    </div>
                </header>



                {isLoading ? (
                    <div className="flex justify-center pt-20">
                        <div className="h-12 w-12 animate-spin rounded-full border-4 border-white/20 border-t-blue-500" />
                    </div>
                ) : user ? (
                    <div className="space-y-12">
                        {/* My Projects Section */}
                        {projects.some(p => p.userId === user.uid) && (
                            <section>
                                <h2 className="mb-6 font-serif text-3xl font-bold text-white">
                                    My Projects
                                </h2>
                                <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                                    {projects
                                        .filter(p => p.userId === user.uid)
                                        .map((project) => (
                                            <ProjectCard
                                                key={project.id}
                                                project={project}
                                                onVote={handleVote}
                                                onEdit={handleEditProject}
                                                onExpand={handleExpandProject}
                                            />
                                        ))}
                                </div>
                            </section>
                        )}

                        {/* All Projects Section */}
                        <section>
                            <h2 className="mb-6 font-serif text-3xl font-bold text-white">
                                All Projects
                            </h2>
                            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                                {projects
                                    .filter(p => p.userId !== user.uid)
                                    .map((project) => (
                                        <ProjectCard
                                            key={project.id}
                                            project={project}
                                            onVote={handleVote}
                                            onEdit={handleEditProject}
                                            onExpand={handleExpandProject}
                                        />
                                    ))}
                            </div>
                        </section>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                        {projects.map((project) => (
                            <ProjectCard
                                key={project.id}
                                project={project}
                                onVote={handleVote}
                                onEdit={handleEditProject}
                                onExpand={handleExpandProject}
                            />
                        ))}
                    </div>
                )}
            </div>

            <SubmitModal
                isOpen={isModalOpen}
                onClose={() => {
                    setIsModalOpen(false);
                    setEditingProject(null);
                }}
                onSubmit={addProject}
                onEdit={updateProject}
                onUpload={uploadImage}
                initialData={editingProject}
            />

            <ProjectDetailsModal
                project={expandedProject}
                isOpen={!!expandedProject}
                onClose={() => setExpandedProject(null)}
                onVote={handleVote}
                onEdit={handleEditProject}
            />
        </main>
    );
}
