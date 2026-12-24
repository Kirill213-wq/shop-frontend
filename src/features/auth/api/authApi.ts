import { baseApi } from '../../../shared/api/baseApi';
import type {
  LoginRequest,
  RegisterRequest,
  ResendVerificationRequest,
  VerifyEmailRequest,
} from '../types/auth';

export const authApi = baseApi.injectEndpoints({
  endpoints: (build: { mutation: }) => ({
    register: build.mutation<void, RegisterRequest>({
      query: (body: any) => ({ url: '/auth/register', method: 'POST', body }),
    }),
    resendVerification: build.mutation<void, ResendVerificationRequest>({
      query: (body: any) => ({ url: '/auth/resend-verification', method: 'POST', body }),
    }),
    verifyEmail: build.mutation<void, VerifyEmailRequest>({
      query: (body: any) => ({ url: '/auth/verify-email', method: 'POST', body }),
      invalidatesTags: (_result: any, error: any) => (error ? [] : ['User']),
    }),
    login: build.mutation<void, LoginRequest>({
      query: (body: any) => ({ url: '/auth/login', method: 'POST', body }),
      invalidatesTags: (_result: any, error: any) => (error ? [] : ['User']),
    }),
    logout: build.mutation<void, void>({
      query: () => ({ url: '/auth/logout', method: 'POST' }),
      async onQueryStarted(_arg: any, { dispatch, queryFulfilled }: any) {
        try {
          await queryFulfilled;
          dispatch(baseApi.util.resetApiState());
        } catch {
        }
      },
    }),
  }),
});

export const {
  useLoginMutation
  useRegisterMutation
}