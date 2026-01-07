const auth = {
    getAuth: jest.fn(() => ({})),
    GoogleAuthProvider: jest.fn(),
    signInWithPopup: jest.fn(() => Promise.resolve({ user: { uid: '123', email: 'test@example.com' } })),
    signOut: jest.fn(() => Promise.resolve()),
    onAuthStateChanged: jest.fn((auth, callback) => {
        callback(null); // Simulate no user initially
        return jest.fn(); // unsubscribe
    }),
};

module.exports = auth;
