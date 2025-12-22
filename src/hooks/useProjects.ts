import { useState, useEffect } from 'react';
import {
    collection,
    onSnapshot,
    addDoc,
    doc,
    query,
    orderBy,
    Timestamp,
    setDoc,
    deleteDoc,
    getCountFromServer,
    getDoc
} from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { db, storage } from '../lib/firebase';
import { useAuth } from '../context/AuthContext';

export interface Project {
    id: string;
    title: string;
    description: string;
    author: string;
    userId: string;
    url?: string;
    githubUrl?: string;
    votes: number;
    imageUrl?: string;
    createdAt?: any;
}

export function useProjects() {
    const [projects, setProjects] = useState<Project[]>([]);
    const [loading, setLoading] = useState(true);
    const { user } = useAuth();

    useEffect(() => {
        // Query projects without ordering by votes initially, as the field is not reliable/secure on the doc
        const q = query(collection(db, 'projects'));

        const unsubscribe = onSnapshot(q, async (snapshot) => {
            const projectsWithVotes = await Promise.all(snapshot.docs.map(async (docSnapshot) => {
                // Fetch the secure vote count from the subcollection
                const votesColl = collection(docSnapshot.ref, 'votes');
                const snapshot = await getCountFromServer(votesColl);

                return {
                    id: docSnapshot.id,
                    ...docSnapshot.data(),
                    votes: snapshot.data().count // Fix: count is a property, not a function
                } as Project;
            }));

            // Sort client-side by votes
            // Sort client-side by date added
            projectsWithVotes.sort((a, b) => {
                const dateA = a.createdAt?.toMillis ? a.createdAt.toMillis() : (a.createdAt?.seconds * 1000 || 0);
                const dateB = b.createdAt?.toMillis ? b.createdAt.toMillis() : (b.createdAt?.seconds * 1000 || 0);
                return dateB - dateA;
            });

            setProjects(projectsWithVotes);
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
            votes: 0, // Initial value, though we rely on subcollection count
            createdAt: Timestamp.now()
        });
    };

    const updateProject = async (id: string, data: Partial<Project>) => {
        const projectRef = doc(db, 'projects', id);
        // We do not allow updating 'votes' or 'userId' via this function as rules forbid it
        const { votes, userId, ...safeData } = data;

        try {
            await setDoc(projectRef, safeData, { merge: true });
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
        if (!user) return;

        const voteRef = doc(db, 'projects', projectId, 'votes', user.uid);

        try {
            const voteDoc = await getDoc(voteRef);
            if (voteDoc.exists()) {
                // Remove vote (toggle off)
                await deleteDoc(voteRef);
            } else {
                // Add vote (toggle on)
                // We also check ownership to prevent self-voting, although rules can also enforce this if needed.
                // However, reading the project to check owner requires an extra read. 
                // We'll rely on the UI hiding the button or the user being honest, OR we fetch project to check.
                // Strict rule implementation: rules allow creating vote if auth.uid == userId (of the vote). 
                // Self-voting check logic needs to be here or in rules. 
                // For now, let's keep the client-side check if possible, but we don't have the project data handy in this func without fetching.
                // Assuming the UI handles the "don't show vote button for own project".

                await setDoc(voteRef, {
                    votedAt: Timestamp.now(),
                    userId: user.uid
                });
            }

            // Note: The onSnapshot listener in useEffect will NOT automatically trigger when a subcollection changes!
            // We need to manually update local state or trigger a refresh.
            // For simplicity, we can just trigger a reload of the projects or manually update the local count.
            // Updating local state:
            setProjects(current => {
                return current.map(p => {
                    if (p.id === projectId) {
                        return {
                            ...p,
                            votes: voteDoc.exists() ? p.votes - 1 : p.votes + 1
                        };
                    }
                    return p;
                }).sort((a, b) => {
                    const dateA = a.createdAt?.toMillis ? a.createdAt.toMillis() : (a.createdAt?.seconds * 1000 || 0);
                    const dateB = b.createdAt?.toMillis ? b.createdAt.toMillis() : (b.createdAt?.seconds * 1000 || 0);
                    return dateB - dateA;
                });
            });

        } catch (e) {
            console.error("Voting failed: ", e);
            alert("Failed to vote. You might be voting on your own project or facing network issues.");
        }
    };

    return { projects, loading, addProject, updateProject, voteProject, uploadImage };
}
