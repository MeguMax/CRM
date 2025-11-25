import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { Contact } from '../../types';

interface ContactsState {
    items: Contact[];
    loading: boolean;
    error: string | null;
}

const initialState: ContactsState = {
    items: [],
    loading: false,
    error: null,
};

const contactsSlice = createSlice({
    name: 'contacts',
    initialState,
    reducers: {
        setContacts: (state, action: PayloadAction<Contact[]>) => {
            state.items = action.payload;
        },
        addContact: (state, action: PayloadAction<Contact>) => {
            state.items.push(action.payload);
        },
        updateContact: (state, action: PayloadAction<Contact>) => {
            const index = state.items.findIndex(c => c.id === action.payload.id);
            if (index !== -1) {
                state.items[index] = action.payload;
            }
        },
        removeContact: (state, action: PayloadAction<string>) => {
            state.items = state.items.filter(c => c.id !== action.payload);
        },
    },
});

export const { setContacts, addContact, updateContact, removeContact } = contactsSlice.actions;
export default contactsSlice.reducer;