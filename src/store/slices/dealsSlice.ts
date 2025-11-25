import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { Deal } from '../../types';

interface DealsState {
    items: Deal[];
    loading: boolean;
    error: string | null;
}

const initialState: DealsState = {
    items: [],
    loading: false,
    error: null,
};

const dealsSlice = createSlice({
    name: 'deals',
    initialState,
    reducers: {
        setDeals: (state, action: PayloadAction<Deal[]>) => {
            state.items = action.payload;
        },
        addDeal: (state, action: PayloadAction<Deal>) => {
            state.items.push(action.payload);
        },
        updateDeal: (state, action: PayloadAction<Deal>) => {
            const index = state.items.findIndex(d => d.id === action.payload.id);
            if (index !== -1) {
                state.items[index] = action.payload;
            }
        },
        removeDeal: (state, action: PayloadAction<string>) => {
            state.items = state.items.filter(d => d.id !== action.payload);
        },
    },
});

export const { setDeals, addDeal, updateDeal, removeDeal } = dealsSlice.actions;
export default dealsSlice.reducer;