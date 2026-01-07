import React, { useState, useEffect } from 'react';
import { Project } from '@/hooks/useProjects';
import { useAuth } from '@/context/AuthContext';

interface SubmitModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (title: string, desc: string, author: string, userId: string, imageUrl?: string, url?: string, githubUrl?: string) => Promise<void> | void;
    onEdit?: (id: string, data: Partial<Project>) => Promise<void> | void;
    onUpload: (file: File) => Promise<string>;
    initialData?: Project | null;
}

export function SubmitModal({ isOpen, onClose, onSubmit, onEdit, onUpload, initialData }: SubmitModalProps) {
    const { user } = useAuth();
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [author, setAuthor] = useState('');
    const [url, setUrl] = useState('');
    const [githubUrl, setGithubUrl] = useState('');
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [errorMessage, setErrorMessage] = useState('');
    const [isUploading, setIsUploading] = useState(false);

    useEffect(() => {
        if (isOpen) {
            if (initialData) {
                setTitle(initialData.title);
                setDescription(initialData.description);
                setAuthor(initialData.author);
                setUrl(initialData.url || '');
                setGithubUrl(initialData.githubUrl || '');
            } else {
                setTitle('');
                setDescription('');
                setAuthor(user?.displayName || '');
                setUrl('');
                setGithubUrl('');
            }
            setSelectedFile(null);
            setErrorMessage('');
        }
    }, [isOpen, initialData, user]);

    if (!isOpen) return null;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        // Input Validation & Sanitization
        const cleanTitle = title.trim();
        const cleanDescription = description.trim();
        const cleanAuthor = author.trim();
        const cleanUrl = url.trim();
        const cleanGithubUrl = githubUrl.trim();

        if (cleanTitle.length === 0) {
            setErrorMessage('Title is required');
            return;
        }
        if (cleanTitle.length > 100) {
            setErrorMessage('Project title must be 100 characters or less');
            return;
        }

        if (cleanDescription.length === 0) {
            setErrorMessage('Description is required');
            return;
        }
        if (cleanDescription.length > 600) {
            setErrorMessage('Description must be 600 characters or less');
            return;
        }

        if (cleanAuthor.length === 0) {
            setErrorMessage('Author name is required');
            return;
        }
        if (cleanAuthor.length > 100) {
            setErrorMessage('Author name must be 100 characters or less');
            return;
        }

        const isValidUrl = (str: string) => {
            try {
                new URL(str);
                return true;
            } catch {
                return false;
            }
        };

        if (cleanUrl) {
            if (cleanUrl.length > 256) {
                setErrorMessage('URL must be 256 characters or less');
                return;
            }
            if (!isValidUrl(cleanUrl)) {
                setErrorMessage('Please enter a valid URL (e.g., https://example.com)');
                return;
            }
        }

        if (cleanGithubUrl) {
            if (cleanGithubUrl.length > 256) {
                setErrorMessage('Github URL must be 256 characters or less');
                return;
            }
            if (!isValidUrl(cleanGithubUrl)) {
                setErrorMessage('Please enter a valid Github URL (e.g., https://github.com/user/repo)');
                return;
            }
        }

        setIsUploading(true);
        setErrorMessage('');

        console.log(initialData ? "Starting update..." : "Starting submission...");
        try {
            let imageUrl = initialData?.imageUrl; // Keep existing image by default

            if (selectedFile) {
                console.log("Uploading file:", selectedFile.name);
                imageUrl = await onUpload(selectedFile);
                console.log("File uploaded, URL:", imageUrl);
            }

            if (initialData && onEdit) {
                await onEdit(initialData.id, {
                    title: cleanTitle,
                    description: cleanDescription,
                    author: cleanAuthor,
                    url: cleanUrl,
                    githubUrl: cleanGithubUrl,
                    imageUrl
                });
                alert("Project updated successfully!");
            } else {
                if (!user) throw new Error("You must be logged in to submit a project.");
                await onSubmit(cleanTitle, cleanDescription, cleanAuthor, user.uid, imageUrl, cleanUrl, cleanGithubUrl);
                alert("Project submitted successfully!");
            }

            onClose();
            // Reset form
            setTitle('');
            setDescription('');
            setAuthor('');
            setUrl('');
            setGithubUrl('');
            setSelectedFile(null);
            setErrorMessage('');
        } catch (error: any) {
            console.error("Error submitting project:", error);
            setErrorMessage(`Failed to save project: ${error.message || error}`);
        } finally {
            setIsUploading(false);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
            <div className="w-full max-w-md overflow-hidden rounded-2xl bg-white p-6 shadow-2xl dark:bg-zinc-900 border border-white/10">
                <h2 className="mb-6 text-2xl font-bold dark:text-white">
                    {initialData ? 'Edit Project' : 'Submit Project'}
                </h2>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
                            Project Title
                        </label>
                        <input
                            type="text"
                            required
                            maxLength={100}
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            className="w-full rounded-lg border border-gray-300 bg-transparent px-4 py-2 focus:border-primary focus:outline-none dark:border-gray-700 dark:text-white"
                            placeholder="My Awesome App"
                        />
                    </div>

                    <div>
                        <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
                            Description
                        </label>
                        <textarea
                            required
                            rows={3}
                            maxLength={600}
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            className="w-full rounded-lg border border-gray-300 bg-transparent px-4 py-2 focus:border-primary focus:outline-none dark:border-gray-700 dark:text-white"
                            placeholder="What does it do?"
                        />
                    </div>

                    <div>
                        <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
                            URL
                        </label>
                        <input
                            type="url"
                            value={url}
                            maxLength={256}
                            onChange={(e) => setUrl(e.target.value)}
                            className="w-full rounded-lg border border-gray-300 bg-transparent px-4 py-2 focus:border-primary focus:outline-none dark:border-gray-700 dark:text-white"
                            placeholder="https://myproject.com"
                        />
                    </div>

                    <div>
                        <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
                            Github URL
                        </label>
                        <input
                            type="url"
                            value={githubUrl}
                            maxLength={256}
                            onChange={(e) => setGithubUrl(e.target.value)}
                            className="w-full rounded-lg border border-gray-300 bg-transparent px-4 py-2 focus:border-primary focus:outline-none dark:border-gray-700 dark:text-white"
                            placeholder="https://github.com/username/project"
                        />
                    </div>

                    <div>
                        <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
                            Author
                        </label>
                        <input
                            type="text"
                            required
                            maxLength={100}
                            value={author}
                            onChange={(e) => setAuthor(e.target.value)}
                            className="w-full rounded-lg border border-gray-300 bg-transparent px-4 py-2 focus:border-primary focus:outline-none dark:border-gray-700 dark:text-white"
                            placeholder="Your Name"
                        />
                    </div>

                    <div>
                        <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
                            Project Thumbnail
                        </label>
                        {initialData?.imageUrl && (
                            <div className="mb-2 relative w-20 h-20 rounded-lg overflow-hidden border border-gray-300">
                                <img src={initialData.imageUrl} alt="Current" className="w-full h-full object-cover" />
                            </div>
                        )}
                        <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => {
                                const file = e.target.files?.[0];
                                if (file) {
                                    if (!file.type.startsWith('image/')) {
                                        setErrorMessage('Only image files are allowed');
                                        setSelectedFile(null);
                                        e.target.value = ''; // Reset input
                                        return;
                                    }

                                    if (file.size > 10 * 1024 * 1024) { // 10MB
                                        setErrorMessage('Image size must be less than 10MB');
                                        setSelectedFile(null);
                                        e.target.value = ''; // Reset input
                                        return;
                                    }

                                    setErrorMessage('');
                                    setSelectedFile(file);
                                }
                            }}
                            className="w-full text-sm text-gray-500 file:mr-4 file:rounded-full file:border-0 file:bg-primary/10 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-primary hover:file:bg-primary/20 dark:text-gray-300"
                        />
                        {errorMessage && (
                            <p className="mt-2 text-sm text-red-500 dark:text-red-400">
                                {errorMessage}
                            </p>
                        )}
                    </div>

                    <div className="mt-6 flex gap-3">
                        <button
                            type="button"
                            onClick={onClose}
                            className="flex-1 rounded-lg bg-gray-100 py-2 font-medium text-gray-700 transition-colors hover:bg-gray-200 dark:bg-zinc-800 dark:text-gray-300 dark:hover:bg-zinc-700"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={isUploading}
                            className="flex-1 rounded-lg bg-primary py-2 font-medium text-white transition-colors hover:bg-primary-light disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {isUploading ? (initialData ? 'Updating...' : 'Submitting...') : (initialData ? 'Update' : 'Submit')}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
