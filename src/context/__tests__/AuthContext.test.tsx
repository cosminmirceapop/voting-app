import React from 'react';
import { render, screen, act, waitFor, cleanup } from '@testing-library/react';
import { AuthProvider, useAuth } from '../AuthContext';
import { onAuthStateChanged, signInWithPopup, signOut } from 'firebase/auth';

// Mock firebase/auth
jest.mock('firebase/auth');
jest.mock('../../lib/firebase');

const TestComponent = () => {
    const { user, loading, signInWithGoogle, logout } = useAuth();
    if (loading) return <div>Loading...</div>;
    return (
        <div>
            <div data-testid="user-id">{user ? user.uid : 'No User'}</div>
            <button onClick={signInWithGoogle}>Login</button>
            <button onClick={logout}>Logout</button>
        </div>
    );
};

describe('AuthContext', () => {
    beforeEach(() => {
        jest.clearAllMocks();
        cleanup();
    });

    it('provides user state and handles login/logout', async () => {
        let authCallback: any;
        (onAuthStateChanged as jest.Mock).mockImplementation((auth, callback) => {
            authCallback = callback;
            // Initially null (logged out)
            callback(null);
            return jest.fn();
        });

        render(
            <AuthProvider>
                <TestComponent />
            </AuthProvider>
        );

        // Wait for Loading... to disappear
        await waitFor(() => expect(screen.queryByText('Loading...')).not.toBeInTheDocument());

        expect(screen.getByText('No User')).toBeInTheDocument();

        // Simulate login interactions
        (signInWithPopup as jest.Mock).mockResolvedValue({});
        const loginButton = screen.getByText('Login');

        await act(async () => {
            loginButton.click();
        });

        expect(signInWithPopup).toHaveBeenCalled();

        // Manually trigger the auth state change that Firebase would do after login
        act(() => {
            if (authCallback) {
                authCallback({ uid: 'test-user-123' });
            }
        });

        const userDiv = await screen.findByTestId('user-id');
        expect(userDiv).toHaveTextContent('test-user-123');
    });

    it('handles logout', async () => {
        let authCallback: any;
        (onAuthStateChanged as jest.Mock).mockImplementation((auth, callback) => {
            authCallback = callback;
            callback({ uid: 'test-user-123' });
            return jest.fn();
        });

        render(
            <AuthProvider>
                <TestComponent />
            </AuthProvider>
        );

        // Wait for loading to finish
        const userDiv = await screen.findByTestId('user-id');
        expect(userDiv).toHaveTextContent('test-user-123');

        const logoutButton = screen.getByText('Logout');
        await act(async () => {
            logoutButton.click();
        });

        expect(signOut).toHaveBeenCalled();
    });
});
