import { configureStore, createListenerMiddleware } from "@reduxjs/toolkit";
import { userApi } from "../../entities/user/api/userApi";
import {
	authModalSlice,
	openLogin,
} from "../../features/auth/model/authModalSlice";
import { baseApi } from "../../shared/api/baseApi";
import { sessionExpired } from "../../shared/api/sessionExpired";

const sessionListener = createListenerMiddleware();

export const store = configureStore({
	reducer: {
		[baseApi.reducerPath]: baseApi.reducer,
		[authModalSlice.reducerPath]: authModalSlice.reducer,
	},
	middleware: (getDefaultMiddleware) =>
		getDefaultMiddleware()
			.prepend(sessionListener.middleware)
			.concat(baseApi.middleware),
});

type RootState = ReturnType<typeof store.getState>;

// refresh-токен недійсний: завершуємо сесію і пропонуємо увійти знову
sessionListener.startListening({
	actionCreator: sessionExpired,
	effect: (action, api) => {
		const { data: user } = userApi.endpoints.getMe.select()(
			api.getState() as RootState,
		);

		// гість, який ще не входив: вікно входу йому не показуємо
		if (!user && !action.payload.hadToken) {
			return;
		}

		store.dispatch(
			userApi.util.updateQueryData("getMe", undefined, () => null),
		);
		api.dispatch(openLogin("Сесія завершилася. Увійдіть знову"));
	},
});
