import {
	type BaseQueryFn,
	createApi,
	type FetchArgs,
	type FetchBaseQueryError,
	fetchBaseQuery,
} from "@reduxjs/toolkit/query/react";
import { Mutex } from "async-mutex";
import { getErrorCode } from "./getErrorCode";
import { sessionExpired } from "./sessionExpired";

const mutex = new Mutex();
let refreshCount = 0; // скільки разів уже оновлювали сесію

const baseQuery = fetchBaseQuery({
	baseUrl: import.meta.env.VITE_API_URL,
	credentials: "include", // надсилати HttpOnly cookie
});

const baseQueryWithReauth: BaseQueryFn<
	string | FetchArgs,
	unknown,
	FetchBaseQueryError
> = async (args, api, extraOptions) => {
	await mutex.waitForUnlock();
	const countBefore = refreshCount;
	const result = await baseQuery(args, api, extraOptions);

	// 401 на вході = неправильний пароль, а не прострочений токен
	const url = typeof args === "string" ? args : args.url;
	if (result.error?.status !== 401 || url === "/auth/login") {
		return result;
	}

	const isRefreshed = await mutex.runExclusive(async () => {
		// поки чекали, сесію вже оновив інший запит
		if (refreshCount !== countBefore) {
			return true;
		}

		const refreshResult = await baseQuery(
			{ url: "/auth/refresh", method: "POST" },
			api,
			extraOptions,
		);

		if (refreshResult.error) {
			if (refreshResult.error.status === 401) {
				const code = getErrorCode(refreshResult.error);
				api.dispatch(
					sessionExpired({ hadToken: code !== "REFRESH_TOKEN_INVALID" }),
				);
			}
			return false;
		}

		refreshCount += 1;
		return true;
	});

	// повторюємо початковий запит тільки один раз
	return isRefreshed ? baseQuery(args, api, extraOptions) : result;
};

export const baseApi = createApi({
	reducerPath: "api",
	tagTypes: ["Me"],
	baseQuery: baseQueryWithReauth,
	endpoints: () => ({}),
});
