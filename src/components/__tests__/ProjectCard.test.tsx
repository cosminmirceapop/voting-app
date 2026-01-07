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
        render(<ProjectCard project={mockProject} onVote={jest.fn()} onExpand={jest.fn()} />);

        expect(screen.getByText('Test Project')).toBeInTheDocument();
        expect(screen.getByText('A test project description')).toBeInTheDocument();
        expect(screen.getByText('Test Author')).toBeInTheDocument();
        expect(screen.getByText('10')).toBeInTheDocument();
    });

    it('calls onVote when vote button is clicked', () => {
        const handleVote = jest.fn();
        const handleExpand = jest.fn(); // Ensure expand doesn't fire if stopPropagation works, though we can't easily test stopPropagation with just fireEvent on the button unless we check if parent click fired.
        render(<ProjectCard project={mockProject} onVote={handleVote} onExpand={handleExpand} />);

        const voteButton = screen.getByTitle('Vote for this project');
        fireEvent.click(voteButton);

        expect(handleVote).toHaveBeenCalledWith('proj-1');
        expect(handleExpand).not.toHaveBeenCalled();
    });

    it('disables vote button for owner', () => {
        // Change mock auth user to be the owner
        const { useAuth } = require('../../context/AuthContext');
        useAuth.mockReturnValue({ user: { uid: 'user-456' } });

        render(<ProjectCard project={mockProject} onVote={jest.fn()} onExpand={jest.fn()} />);

        const voteButton = screen.getByTitle('You cannot vote on your own project');
        expect(voteButton).toBeDisabled();
    });

    it('shows edit button only for owner', () => {
        // Owner
        const { useAuth } = require('../../context/AuthContext');
        useAuth.mockReturnValue({ user: { uid: 'user-456' } }); // Owner

        const handleEdit = jest.fn();
        const { rerender } = render(<ProjectCard project={mockProject} onVote={jest.fn()} onEdit={handleEdit} onExpand={jest.fn()} />);

        expect(screen.getByTitle('Edit Project')).toBeInTheDocument();

        // Non-owner
        useAuth.mockReturnValue({ user: { uid: 'other-user' } });
        rerender(<ProjectCard project={mockProject} onVote={jest.fn()} onEdit={handleEdit} onExpand={jest.fn()} />);

        expect(screen.queryByTitle('Edit Project')).not.toBeInTheDocument();
    });

    it('calls onExpand when card is clicked', () => {
        const handleExpand = jest.fn();
        render(<ProjectCard project={mockProject} onVote={jest.fn()} onExpand={handleExpand} />);

        const cardTitle = screen.getByText('Test Project');
        // Click the closest common ancestor or just the element itself since event bubbles
        fireEvent.click(cardTitle);

        expect(handleExpand).toHaveBeenCalledWith(mockProject);
    });
});
