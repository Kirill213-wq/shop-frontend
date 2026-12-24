import { configureStore } from '@reduxjs/toolkit'
import { authModalSlice, openAuthModal } from '../../features/auth/model/authModalSlice'
import { userSlice, clearUser } from '../../entities/user/model/userSlice';

export const store = configureStore({
    reducer: {
        [authModalSlice.name]: authModalSlice.reducer,
        [userSlice.name]: userSlice.reducer
    }
});

export const handleInvalidRefresh = () => {
    store.dispatch(clearUser());
    store.dispatch(openAuthModal());
};

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch
