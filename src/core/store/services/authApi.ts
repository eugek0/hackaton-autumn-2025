import { createApi } from "@reduxjs/toolkit/query/react";
import type {
  GetProfileResponse,
  LoginPayload,
  LoginResponse,
  RegisterPayload,
  RegisterResponse,
  ResetPasswordPayload,
  SendRequestResetPasswordPayload,
  SendRequestResetPasswordResponse,
  VerifyEmailPayload,
  VerifyEmailResponse,
} from "./types.ts";
import { fetchMainBaseQuery } from "@/core/store/utils/fetchMainBaseQuery";

export const authApi = createApi({
  reducerPath: "auth",
  baseQuery: fetchMainBaseQuery("/auth", "auth"),
  endpoints: (builder) => ({
    register: builder.mutation<RegisterResponse, RegisterPayload>({
      query: (body) => ({
        url: "/register",
        method: "POST",
        body,
      }),
    }),

    login: builder.mutation<LoginResponse, LoginPayload>({
      query: (body) => ({
        url: "/login",
        method: "POST",
        body,
      }),
    }),

    getProfile: builder.query<GetProfileResponse, void>({
      query: () => ({
        url: "/profile",
      }),
    }),

    verifyEmail: builder.mutation<VerifyEmailResponse, VerifyEmailPayload>({
      query: (body) => ({
        url: "/verify-email",
        method: "POST",
        body,
      }),
    }),

    sendRequestResetPassword: builder.mutation<
      SendRequestResetPasswordResponse,
      SendRequestResetPasswordPayload
    >({
      query: (body) => ({
        url: "/request-reset-password",
        method: "POST",
        body,
      }),
    }),

    resetPassword: builder.mutation<void, ResetPasswordPayload>({
      query: (body) => ({
        url: "/reset-password",
        method: "POST",
        body,
      }),
    }),
  }),
});

export const {
  useLoginMutation,
  useRegisterMutation,
  useGetProfileQuery,
  useLazyGetProfileQuery,
  useVerifyEmailMutation,
  useSendRequestResetPasswordMutation,
  useResetPasswordMutation,
} = authApi;

