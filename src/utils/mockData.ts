import type { Contact, Deal, Task, PipelineStage } from '../types';

export const mockStages: PipelineStage[] = [
    { id: '1', name: 'Lead', order: 1, probability: 10, color: 'bg-gray-200' },
    { id: '2', name: 'Contacted', order: 2, probability: 30, color: 'bg-blue-200' },
    { id: '3', name: 'Proposal', order: 3, probability: 50, color: 'bg-yellow-200' },
    { id: '4', name: 'Negotiation', order: 4, probability: 80, color: 'bg-orange-200' },
    { id: '5', name: 'Closed Won', order: 5, probability: 100, color: 'bg-green-200' },
];

export const mockContacts: Contact[] = [
    {
        id: '1',
        name: 'John Doe',
        email: 'john@example.com',
        phone: '+1234567890',
        company: 'Acme Inc',
        position: 'CEO',
        status: 'active',
        lastContact: new Date(),
        notes: 'Important client',
        createdAt: new Date(),
        updatedAt: new Date(),
    },
];

export const mockDeals: Deal[] = [
    {
        id: '1',
        title: 'Website Redesign',
        value: 15000,
        stage: mockStages[2],
        contactId: '1',
        expectedClose: new Date('2024-12-31'),
        probability: 50,
        notes: 'High priority project',
        createdAt: new Date(),
        updatedAt: new Date(),
    },
];

export const mockTasks: Task[] = [
    {
        id: '1',
        title: 'Follow up with John',
        description: 'Discuss project requirements',
        dueDate: new Date('2024-11-30'),
        priority: 'high',
        status: 'pending',
        relatedTo: 'contact',
        relatedId: '1',
        assignedTo: 'user1',
        createdAt: new Date(),
    },
];