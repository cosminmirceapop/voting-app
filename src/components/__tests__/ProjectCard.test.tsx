import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { ProjectCard } from '../ProjectCard';
import { Project } from '../../hooks/useProjects';

// Mock useAuth
const mockUser = { uid: 'user-123' };
jest.mock('../../context/AuthContext', () => ({
    useAuth: jest.fn(() => ({ user: mockUser })),
}));

// Mock next/image if needed, but ProjectCard uses regular <img> tag based on previous read. 
// Re-reading file... Step 29: Yes, it uses <img>.

const mockProject: Project = {
    id: 'proj-1',
    title: 'Test Project',
    description: 'A test project description',
    author: 'Test Author',
    userId: 'user-456', // Different from logged in user
    votes: 10,
    imageUrl: 'http://example.com/image.jpg',
    url: 'http://demo.com',
    githubUrl: 'http://github.com',
    createdAt: { seconds: 1000, nanoseconds: 0 }
};

describe('ProjectCard', () => {
    it('renders project details correctly', () => {
        render(<ProjectCard project={mockProject} onVote={jest.fn()} />);

        expect(screen.getByText('Test Project')).toBeInTheDocument();
        expect(screen.getByText('A test project description')).toBeInTheDocument();
        expect(screen.getByText('Test Author')).toBeInTheDocument();
        expect(screen.getByText('10')).toBeInTheDocument();
    });

    it('calls onVote when vote button is clicked', () => {
        const handleVote = jest.fn();
        render(<ProjectCard project={mockProject} onVote={handleVote} />);

        const voteButton = screen.getByTitle('Vote for this project');
        fireEvent.click(voteButton);

        expect(handleVote).toHaveBeenCalledWith('proj-1');
    });

    it('disables vote button for owner', () => {
        // Change mock auth user to be the owner
        const { useAuth } = require('../../context/AuthContext');
        useAuth.mockReturnValue({ user: { uid: 'user-456' } });

        render(<ProjectCard project={mockProject} onVote={jest.fn()} />);

        const voteButton = screen.getByTitle('You cannot vote on your own project');
        expect(voteButton).toBeDisabled();
    });

    it('shows edit button only for owner', () => {
        // Owner
        const { useAuth } = require('../../context/AuthContext');
        useAuth.mockReturnValue({ user: { uid: 'user-456' } }); // Owner

        const handleEdit = jest.fn();
        const { rerender } = render(<ProjectCard project={mockProject} onVote={jest.fn()} onEdit={handleEdit} />);

        expect(screen.getByTitle('Edit Project')).toBeInTheDocument();

        // Non-owner
        useAuth.mockReturnValue({ user: { uid: 'other-user' } });
        rerender(<ProjectCard project={mockProject} onVote={jest.fn()} onEdit={handleEdit} />);

        expect(screen.queryByTitle('Edit Project')).not.toBeInTheDocument();
    });
});
