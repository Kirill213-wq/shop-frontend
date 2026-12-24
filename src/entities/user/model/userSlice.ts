import type { createSlice, PayloadAction } from '@reduxjs/toolkit'

import type { User } from "../types/user";

export interface UserState {
    data: User | null,
    status: userStatus,
    error: string | null
}

const initialState: UserState = {
    data: null,
    status: 'idle',
    error: null
};

export const userSlice = createSlice({
    name: 'user',
    initialState,
    reducers: {
        setUser(state, action: PayloadAction<User | null>) {
            state.data = action.payload;
            state.status = action.payload ? 'succeeded' : 'idle';
            state.error = null;
        }

        setUserLoading(state) {
            state.status = "loading";
            state.error = null;
        }

        setUserError(state, action: PayloadAction<string>) {
            state.status = "failed";
            state.error = action.payload;
        }

        clearUser(state) {
            state.status = "idle";
            state.data = null;
            state.error = null;
        }
    },
});

export const { setUser, setUserLoading, setUserError, clearUser} = userSlice.actions;
export default userSlice.reducer;