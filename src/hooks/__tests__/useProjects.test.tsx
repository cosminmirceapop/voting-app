import { renderHook, act, waitFor } from '@testing-library/react';
import { useProjects } from '../useProjects';
import * as firestoreInteractions from 'firebase/firestore';

// Mock firebase lib
jest.mock('../../lib/firebase');
// Mock AuthContext
jest.mock('../../context/AuthContext', () => ({
    useAuth: () => ({ user: { uid: 'test-uid' } })
}));

describe('useProjects', () => {
    it('fetches projects and sorts them', async () => {
        // We rely on the mock implementation in __mocks__/firebase/firestore.js
        // But we might need to customize it specifically for this test if the default mock isn't enough.
        // The default mock for onSnapshot returns a unsubscribe function and doesn't explicitly call callback unless we make it.

        // Let's override onSnapshot for this test
        const mockProjects = [
            { id: '1', data: () => ({ title: 'P1', createdAt: { seconds: 100 } }), ref: {} },
            { id: '2', data: () => ({ title: 'P2', createdAt: { seconds: 200 } }), ref: {} }
        ];

        (firestoreInteractions.onSnapshot as jest.Mock).mockImplementation((query, callback) => {
            callback({
                docs: mockProjects
            });
            return jest.fn();
        });

        // Mock getCountFromServer for the subcollection votes
        (firestoreInteractions.getCountFromServer as jest.Mock).mockResolvedValue({
            data: () => ({ count: 5 })
        });

        const { result } = renderHook(() => useProjects());

        // Wait for loading to finish
        await waitFor(() => expect(result.current.loading).toBe(false));

        expect(result.current.projects).toHaveLength(2);
        // Check sorting: P2 (200s) should be before P1 (100s)
        expect(result.current.projects[0].id).toBe('2');
        expect(result.current.projects[1].id).toBe('1');
    });

    it('adds a project', async () => {
        const { result } = renderHook(() => useProjects());

        await act(async () => {
            await result.current.addProject('New Title', 'Desc', 'Author', 'uid', undefined);
        });

        expect(firestoreInteractions.addDoc).toHaveBeenCalled();
    });
});
