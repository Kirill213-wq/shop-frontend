import { userApi } from "../../../entities/user/api/userApi";
import { baseApi } from "../../../shared/api/baseApi";
import type {
	LoginRequest,
	RegisterRequest,
	ResendVerificationRequest,
	VerifyEmailRequest,
} from "../types/auth";

export const authApi = baseApi.injectEndpoints({
	endpoints: (builder) => ({
		register: builder.mutation<void, RegisterRequest>({
			query: (body) => ({ url: "/auth/register", method: "POST", body }),
		}),
		resendVerification: builder.mutation<void, ResendVerificationRequest>({
			query: (body) => ({
				url: "/auth/resend-verification",
				method: "POST",
				body,
			}),
		}),
		verifyEmail: builder.mutation<void, VerifyEmailRequest>({
			query: (body) => ({ url: "/auth/verify-email", method: "POST", body }),
			// після успіху знову запитати GET /auth/me
			invalidatesTags: (_result, error) => (error ? [] : ["Me"]),
		}),
		login: builder.mutation<void, LoginRequest>({
			query: (body) => ({ url: "/auth/login", method: "POST", body }),
			invalidatesTags: (_result, error) => (error ? [] : ["Me"]),
		}),
		logout: builder.mutation<void, void>({
			query: () => ({ url: "/auth/logout", method: "POST" }),
			// після виходу очищаємо користувача, Header оновлюється одразу
			async onQueryStarted(_arg, { dispatch, queryFulfilled }) {
				try {
					await queryFulfilled;
					dispatch(
						userApi.util.updateQueryData("getMe", undefined, () => null),
					);
				} catch {
					// вийти не вдалося: користувач лишається в Header
				}
			},
		}),
	}),
});

export const {
	useRegisterMutation,
	useResendVerificationMutation,
	useVerifyEmailMutation,
	useLoginMutation,
	useLogoutMutation,
} = authApi;
