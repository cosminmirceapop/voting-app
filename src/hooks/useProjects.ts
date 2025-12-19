import { useState, useEffect } from 'react';
import {
    collection,
    onSnapshot,
    addDoc,
    runTransaction,
    doc,
    query,
    orderBy,
    Timestamp
} from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { db, storage } from '../lib/firebase';

export interface Project {
    id: string;
    title: string;
    description: string;
    author: string;
    userId?: string;
    url?: string;
    githubUrl?: string;
    votes: number;
    imageUrl?: string;
    createdAt?: any; // Firestore Timestamp
}

import { useAuth } from '../context/AuthContext';

export function useProjects() {
    const [projects, setProjects] = useState<Project[]>([]);
    const [loading, setLoading] = useState(true);
    const { user } = useAuth(); // Get current user

    useEffect(() => {
        const q = query(collection(db, 'projects'), orderBy('votes', 'desc'));
        const unsubscribe = onSnapshot(q, (snapshot) => {
            const projectsData = snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            })) as Project[];
            setProjects(projectsData);
            setLoading(false);
        });

        return () => unsubscribe();
    }, []);

    const addProject = async (title: string, description: string, author: string, userId: string, imageUrl?: string, url?: string, githubUrl?: string) => {
        await addDoc(collection(db, 'projects'), {
            title,
            description,
            author,
            userId,
            url: url || "",
            githubUrl: githubUrl || "",
            imageUrl: imageUrl || null,
            votes: 0,
            createdAt: Timestamp.now()
        });
    };

    const updateProject = async (id: string, data: Partial<Project>) => {
        const projectRef = doc(db, 'projects', id);
        try {
            await runTransaction(db, async (transaction) => {
                const projectDoc = await transaction.get(projectRef);
                if (!projectDoc.exists()) {
                    throw new Error("Project does not exist!");
                }
                transaction.update(projectRef, data);
            });
        } catch (e) {
            console.error("Update failed: ", e);
            throw e;
        }
    };

    const uploadImage = async (file: File): Promise<string> => {
        if (!file) return '';
        const storageRef = ref(storage, `project-thumbnails/${Date.now()}_${file.name}`);
        const snapshot = await uploadBytes(storageRef, file);
        return await getDownloadURL(snapshot.ref);
    };

    const voteProject = async (projectId: string) => {
        if (!user) return; // Authentication check

        const projectRef = doc(db, 'projects', projectId);
        try {
            await runTransaction(db, async (transaction) => {
                const projectDoc = await transaction.get(projectRef);
                if (!projectDoc.exists()) {
                    throw new Error("Project does not exist!");
                }

                const projectData = projectDoc.data();

                // Double check ownership
                if (projectData.userId === user.uid) {
                    console.warn("User attempted to vote on their own project");
                    return;
                    // Alternatively throw an error, but logging/returning is safe for now as the UI also blocks it.
                }

                const newVotes = (projectData.votes || 0) + 1;
                transaction.update(projectRef, { votes: newVotes });
            });
        } catch (e) {
            console.error("Transaction failed: ", e);
        }
    };

    return { projects, loading, addProject, updateProject, voteProject, uploadImage };
}
