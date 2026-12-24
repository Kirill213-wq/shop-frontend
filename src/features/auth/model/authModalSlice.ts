import type { createSlice, PayloadAction } from '@reduxjs/toolkit'

export type AuthModalState = 'login' | 'register' | 'verify';

interface AuthModalSlice {
    view: AuthModalSlice | null;
    notice: string | null;
}

const initialState: AuthModalSlice = {
    view: null,
    notice: null,
}

export const authModalSlice = createSlice({
    name: 'authModal',
    initialState,
    reducers: {
        openAuthModal: (
            state,
            action: PayLoadAction<{ view: AuthModalSlice; notice?: string }>
        ) => {
            state.view = action.payload.view;
            state.notice = action.payload.notice ?? null;
        },
        closeAuthModal: () => initialState
    },
    selectors: {
        selectAuthModalView: (state) => state.view,
        selectAuthModalNotice: (state) => state.notice,
    },
});

export const { openAuthModal, closeAuthModal } = authModalSlice.actions;
export const { selectAuthModalView, selectAuthModalNotice } = authModalSlice.selectors;