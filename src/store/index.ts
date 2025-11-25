import { configureStore } from '@reduxjs/toolkit';
import contactsSlice from './slices/contactsSlice';
import dealsSlice from './slices/dealsSlice';
import tasksSlice from './slices/tasksSlice';
import { mockContacts, mockDeals, mockTasks } from '../utils/mockData';

// Ініціалізація з мок-даними для демонстрації
const preloadedState = {
    contacts: {
        items: mockContacts,
        loading: false,
        error: null,
    },
    deals: {
        items: mockDeals,
        loading: false,
        error: null,
    },
    tasks: {
        items: mockTasks,
        loading: false,
        error: null,
    },
};

export const store = configureStore({
    reducer: {
        contacts: contactsSlice,
        deals: dealsSlice,
        tasks: tasksSlice,
    },
    preloadedState,
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;