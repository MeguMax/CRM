import React, { useState, useMemo } from 'react';
import type { Contact } from '../../types';

interface ContactListProps {
    contacts: Contact[];
    onEdit: (contact: Contact) => void;
    onDelete: (contactId: string) => void;
}

export const ContactList: React.FC<ContactListProps> = ({
                                                            contacts,
                                                            onEdit,
                                                            onDelete
                                                        }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'inactive'>('all');

    const filteredContacts = useMemo(() => {
        return contacts.filter(contact => {
            const matchesSearch = contact.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                contact.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                contact.company.toLowerCase().includes(searchTerm.toLowerCase());
            const matchesStatus = statusFilter === 'all' || contact.status === statusFilter;
            return matchesSearch && matchesStatus;
        });
    }, [contacts, searchTerm, statusFilter]);

    return (
        <div className="space-y-4">
            {/* Пошук та фільтри */}
            <div className="flex space-x-4">
                <div className="flex-1">
                    <input
                        type="text"
                        placeholder="Search contacts..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                    />
                </div>
                <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value as any)}
                    className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                >
                    <option value="all">All Status</option>
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                </select>
            </div>

            {/* Список контактів */}
            <div className="bg-white shadow overflow-hidden sm:rounded-md">
                <ul className="divide-y divide-gray-200">
                    {filteredContacts.map((contact) => (
                        <li key={contact.id}>
                            <div className="px-4 py-4 flex items-center justify-between hover:bg-gray-50">
                                <div className="flex items-center">
                                    <div className="flex-shrink-0 h-10 w-10 bg-primary-500 rounded-full flex items-center justify-center">
                    <span className="text-white font-medium">
                      {contact.name.split(' ').map(n => n[0]).join('')}
                    </span>
                                    </div>
                                    <div className="ml-4">
                                        <div className="flex items-center">
                                            <p className="text-sm font-medium text-gray-900">{contact.name}</p>
                                            <span className={`ml-2 px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                                                contact.status === 'active'
                                                    ? 'bg-green-100 text-green-800'
                                                    : 'bg-red-100 text-red-800'
                                            }`}>
                        {contact.status}
                      </span>
                                        </div>
                                        <p className="text-sm text-gray-500">{contact.email}</p>
                                        <p className="text-sm text-gray-500">
                                            {contact.position} at {contact.company}
                                        </p>
                                    </div>
                                </div>
                                <div className="flex space-x-2">
                                    <button
                                        onClick={() => onEdit(contact)}
                                        className="text-primary-600 hover:text-primary-900 px-3 py-1 border border-primary-600 rounded text-sm"
                                    >
                                        Edit
                                    </button>
                                    <button
                                        onClick={() => onDelete(contact.id)}
                                        className="text-red-600 hover:text-red-900 px-3 py-1 border border-red-600 rounded text-sm"
                                    >
                                        Delete
                                    </button>
                                </div>
                            </div>
                        </li>
                    ))}
                </ul>

                {filteredContacts.length === 0 && (
                    <div className="text-center py-8">
                        <p className="text-gray-500">No contacts found</p>
                    </div>
                )}
            </div>
        </div>
    );
};