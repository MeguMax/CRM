import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest'; // Додано beforeEach
import { ContactForm } from '../components/Contacts/ContactForm';

describe('ContactForm', () => {
    const mockOnSubmit = vi.fn();
    const mockOnCancel = vi.fn();

    beforeEach(() => {
        vi.clearAllMocks();
    });

    it('renders form fields', () => {
        render(<ContactForm onSubmit={mockOnSubmit} onCancel={mockOnCancel} />);

        expect(screen.getByLabelText(/name/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/phone/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/company/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/position/i)).toBeInTheDocument();

        expect(screen.getByRole('button', { name: /create contact/i })).toBeInTheDocument();
    });

    it('calls onCancel when cancel button is clicked', () => {
        render(<ContactForm onSubmit={mockOnSubmit} onCancel={mockOnCancel} />);

        fireEvent.click(screen.getByRole('button', { name: /cancel/i }));

        expect(mockOnCancel).toHaveBeenCalledTimes(1);
    });

    it('submits form with valid data', async () => {
        render(<ContactForm onSubmit={mockOnSubmit} onCancel={mockOnCancel} />);

        // Заповнюємо форму
        fireEvent.change(screen.getByLabelText(/name/i), {
            target: { value: 'John Doe' }
        });

        fireEvent.change(screen.getByLabelText(/email/i), {
            target: { value: 'john@example.com' }
        });

        fireEvent.change(screen.getByLabelText(/phone/i), {
            target: { value: '+1234567890' }
        });

        fireEvent.change(screen.getByLabelText(/company/i), {
            target: { value: 'Acme Inc' }
        });

        fireEvent.change(screen.getByLabelText(/position/i), {
            target: { value: 'CEO' }
        });

        // Відправляємо форму
        fireEvent.click(screen.getByRole('button', { name: /create contact/i }));

        await waitFor(() => {
            expect(mockOnSubmit).toHaveBeenCalled();
        });

        // Перевіряємо дані окремо - без поля notes, оскільки його немає в формі
        const submittedData = mockOnSubmit.mock.calls[0][0];
        expect(submittedData).toEqual({
            name: 'John Doe',
            email: 'john@example.com',
            phone: '+1234567890',
            company: 'Acme Inc',
            position: 'CEO'
        });
    });

    it('shows validation errors for required fields', async () => {
        render(<ContactForm onSubmit={mockOnSubmit} onCancel={mockOnCancel} />);

        // Спроба відправити пусту форму
        fireEvent.click(screen.getByRole('button', { name: /create contact/i }));

        // Чекаємо, що валідація спрацює
        await waitFor(() => {
            expect(screen.getByText(/name is required/i)).toBeInTheDocument();
        });

        expect(mockOnSubmit).not.toHaveBeenCalled();
    });
});