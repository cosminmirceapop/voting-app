const firestore = {
    getFirestore: jest.fn(() => ({})),
    collection: jest.fn(() => 'mock-collection'),
    doc: jest.fn(() => 'mock-doc'),
    addDoc: jest.fn(() => Promise.resolve({ id: 'new-doc-id' })),
    setDoc: jest.fn(() => Promise.resolve()),
    deleteDoc: jest.fn(() => Promise.resolve()),
    updateDoc: jest.fn(() => Promise.resolve()),
    getDoc: jest.fn(() => Promise.resolve({ exists: () => true, data: () => ({}) })),
    getDocs: jest.fn(() => Promise.resolve({ docs: [] })),
    query: jest.fn(() => 'mock-query'),
    where: jest.fn(),
    orderBy: jest.fn(),
    limit: jest.fn(),
    onSnapshot: jest.fn((query, callback) => {
        // Simulate initial empty snapshot or let test trigger it
        return jest.fn(); // unsubscribe function
    }),
    Timestamp: {
        now: jest.fn(() => ({ seconds: 1234567890, nanoseconds: 0, toMillis: () => 1234567890000 })),
        fromDate: jest.fn((date) => ({ seconds: Math.floor(date.getTime() / 1000), nanoseconds: 0 })),
    },
    getCountFromServer: jest.fn(() => Promise.resolve({ data: () => ({ count: 5 }) })),
};

module.exports = firestore;
