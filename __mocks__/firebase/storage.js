const storage = {
    getStorage: jest.fn(() => ({})),
    ref: jest.fn(() => 'mock-ref'),
    uploadBytes: jest.fn(() => Promise.resolve({ ref: 'mock-ref' })),
    getDownloadURL: jest.fn(() => Promise.resolve('https://example.com/mock-image.jpg')),
};

module.exports = storage;
