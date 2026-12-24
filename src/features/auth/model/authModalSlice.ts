import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface AuthModalState {
	view: "login" | "register" | "checkEmail" | null; // null = вікно закрите
	email: string; // куди надіслали лист
	notice: string; // напр. «Сесія завершилася»
}

const initialState: AuthModalState = { view: null, email: "", notice: "" };

// яке вікно авторизації зараз відкрите
export const authModalSlice = createSlice({
	name: "authModal",
	initialState,
	reducers: {
		openLogin: (
			_state,
			action: PayloadAction<string | undefined>,
		): AuthModalState => ({
			...initialState,
			view: "login",
			notice: action.payload ?? "",
		}),
		openRegister: (): AuthModalState => ({
			...initialState,
			view: "register",
		}),
		openCheckEmail: (
			_state,
			action: PayloadAction<string>,
		): AuthModalState => ({
			...initialState,
			view: "checkEmail",
			email: action.payload,
		}),
		closeAuthModal: (): AuthModalState => initialState,
	},
	selectors: {
		selectAuthModal: (state) => state,
	},
});

export const { openLogin, openRegister, openCheckEmail, closeAuthModal } =
	authModalSlice.actions;
export const { selectAuthModal } = authModalSlice.selectors;
