import { createAction } from "@reduxjs/toolkit";

// hadToken = refresh-токен був, але сервер його не прийняв
export const sessionExpired = createAction<{ hadToken: boolean }>(
	"session/expired",
);
