export interface Contact {
    id: string;
    name: string;
    email: string;
    phone: string;
    company: string;
    position: string;
    status: 'active' | 'inactive';
    lastContact: Date;
    notes: string;
    createdAt: Date;
    updatedAt: Date;
}

export interface Deal {
    id: string;
    title: string;
    value: number;
    stage: PipelineStage;
    contactId: string;
    expectedClose: Date;
    probability: number;
    notes: string;
    createdAt: Date;
    updatedAt: Date;
}

export interface PipelineStage {
    id: string;
    name: string;
    order: number;
    probability: number;
    color: string;
}

export interface Task {
    id: string;
    title: string;
    description: string;
    dueDate: Date;
    priority: 'low' | 'medium' | 'high';
    status: 'pending' | 'in-progress' | 'completed';
    relatedTo: 'contact' | 'deal';
    relatedId: string;
    assignedTo: string;
    createdAt: Date;
}