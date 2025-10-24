import { createApi } from "@reduxjs/toolkit/query/react";
import type { GetProfileResponse, LoginPayload, RegisterPayload } from "./types";
import { fetchMainBaseQuery } from "@/core/store/utils/fetchMainBaseQuery";

export const authApi = createApi({
  reducerPath: "auth",
  baseQuery: fetchMainBaseQuery("/auth"),
  endpoints: (builder) => ({
    register: builder.mutation<void, RegisterPayload>({
      query: (body) => ({
        url: "/register",
        method: "POST",
        body,
      }),
    }),

    login: builder.mutation<void, LoginPayload>({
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
  }),
});

export const { useLoginMutation, useRegisterMutation, useLazyGetProfileQuery } = authApi;
