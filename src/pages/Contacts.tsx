import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import type { RootState } from '../store';
import { addContact, updateContact, removeContact } from '../store/slices/contactsSlice';
import { ContactForm } from '../components/Contacts/ContactForm';
import { ContactList } from '../components/Contacts/ContactList';
import type { Contact } from '../types';

// Тип для даних форми - такий самий як в ContactForm
type ContactFormData = {
    name: string;
    email: string;
    phone?: string;
    company?: string;
    position?: string;
    notes?: string;
};

export const Contacts: React.FC = () => {
    const { items: contacts } = useSelector((state: RootState) => state.contacts);
    const dispatch = useDispatch();
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [editingContact, setEditingContact] = useState<Contact | null>(null);

    const handleSubmit = (data: ContactFormData) => {
        const contactData: Contact = {
            ...data,
            id: editingContact?.id || Date.now().toString(),
            status: 'active',
            lastContact: new Date(),
            createdAt: editingContact?.createdAt || new Date(),
            updatedAt: new Date(),
            // Забезпечуємо значення за замовчуванням для обов'язкових полів
            phone: data.phone || '',
            company: data.company || '',
            position: data.position || '',
            notes: data.notes || '',
        };

        if (editingContact) {
            dispatch(updateContact(contactData));
        } else {
            dispatch(addContact(contactData));
        }

        setIsFormOpen(false);
        setEditingContact(null);
    };

    const handleEdit = (contact: Contact) => {
        setEditingContact(contact);
        setIsFormOpen(true);
    };

    const handleDelete = (contactId: string) => {
        if (confirm('Are you sure you want to delete this contact?')) {
            dispatch(removeContact(contactId));
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Contacts</h1>
                    <p className="text-gray-600">Manage your contacts</p>
                </div>
                <button
                    onClick={() => setIsFormOpen(true)}
                    className="bg-primary-600 text-white px-4 py-2 rounded-md hover:bg-primary-700"
                >
                    Add Contact
                </button>
            </div>

            {isFormOpen && (
                <div className="bg-white p-6 rounded-lg shadow-md">
                    <h2 className="text-lg font-semibold mb-4">
                        {editingContact ? 'Edit Contact' : 'Add New Contact'}
                    </h2>
                    <ContactForm
                        contact={editingContact || undefined}
                        onSubmit={handleSubmit}
                        onCancel={() => {
                            setIsFormOpen(false);
                            setEditingContact(null);
                        }}
                    />
                </div>
            )}

            <ContactList
                contacts={contacts}
                onEdit={handleEdit}
                onDelete={handleDelete}
            />
        </div>
    );
};