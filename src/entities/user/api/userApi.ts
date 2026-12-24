import { baseApi } from "../../../shared/api/baseApi";
import type { User, UserResponse } from "../types/user";

export const userApi = baseApi.injectEndpoints({
	endpoints: (builder) => ({
		// null = користувач вийшов
		getMe: builder.query<User | null, void>({
			query: () => "/auth/me",
			transformResponse: (response: UserResponse) => response.user,
			providesTags: ["Me"],
		}),
	}),
});

export const { useGetMeQuery } = userApi;
