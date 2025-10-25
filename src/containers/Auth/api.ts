import { createApi } from "@reduxjs/toolkit/query/react";
import type { GetProfileResponse, LoginPayload, LoginResponse, RegisterPayload, RegisterResponse, VerifyEmailPayload } from "./types";
import { fetchMainBaseQuery } from "@/core/store/utils/fetchMainBaseQuery";

export const authApi = createApi({
  reducerPath: "auth",
  baseQuery: fetchMainBaseQuery("/auth"),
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
    verifyEmail: builder.mutation<void, VerifyEmailPayload>({
      query: (body) => ({
        url: '/verify-email',
        method: 'POST',
        body
      })
    })
  }),
});

export const { useLoginMutation, useRegisterMutation, useLazyGetProfileQuery, useVerifyEmailMutation } = authApi;
