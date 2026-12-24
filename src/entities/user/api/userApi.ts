import { baseApi } from "../../../shared/api/baseApi";
import type { UserResponse } from "../types/user";

const userApi = baseApi.injectEndpoints(endpoints: (builder) => {return {
        getMe: builder.query<UserResponse, void>({
            query: () => "/user/me",
            providesTags: ["Me"]
        })
    }
});

export const { useGetMeQuery } = userApi;