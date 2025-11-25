import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest'; // Додано явний імпорт
import App from '../App';

describe('App', () => {
    it('renders CRM system', () => {
        render(<App />);
        const headingElement = screen.getByText(/CRM System/i);
        expect(headingElement).toBeInTheDocument();
    });
});