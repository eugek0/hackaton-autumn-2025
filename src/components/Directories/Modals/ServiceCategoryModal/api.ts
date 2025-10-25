import { fetchMainBaseQuery } from "@/core/store/utils/fetchMainBaseQuery";
import { createApi } from "@reduxjs/toolkit/query/react";
import type { GetAllPaymentResponse, GetAllServiceCategoryResponse } from "./types";

export const servicesCategoryApi = createApi({
  reducerPath: "servicesCategoryApi",
  baseQuery: fetchMainBaseQuery("", "directories"),
  endpoints: (builder) => ({
    getAllServiceCategory: builder.query<GetAllServiceCategoryResponse[], void>({
      query: () => ({
        url: "/service-category",
      }),
    }),
    createServiceCategory: builder.mutation<void, unknown>({
      query: (body) => ({
        url: "/service-category",
        method: "POST",
        body,
      }),
    }),

    getPayment: builder.query<GetAllPaymentResponse[], void>({
      query: () => ({
        url: "/payments",
      }),
    }),
    createPayment: builder.mutation({
      query: (body) => ({
        url: "/payments",
        method: "POST",
        body,
      }),
    }),
  }),
});

export const {
  useGetAllServiceCategoryQuery,
  useCreateServiceCategoryMutation,
  useGetPaymentQuery,
  useCreatePaymentMutation,
} = servicesCategoryApi;

