import { fetchMainBaseQuery } from "@/core/store/utils/fetchMainBaseQuery";
import { createApi } from "@reduxjs/toolkit/query/react";
import type { CreateDirectoryRecordOptions, GetDirectoryResponse } from "./types";

export const directoryApi = createApi({
  reducerPath: "directoryApi",
  baseQuery: fetchMainBaseQuery("", "directories"),
  endpoints: (builder) => ({
    getDirectory: builder.query<GetDirectoryResponse, string>({
      query: (url) => ({
        url,
      }),
    }),

    createDirectoryRecord: builder.mutation<void, CreateDirectoryRecordOptions>({
      query: ({ url, body }) => ({
        url,
        method: "POST",
        body,
      }),
    }),

    getSegments: builder.query<GetDirectoryResponse, void>({
      query: () => ({
        url: "/segment",
      }),
    }),

    getPayments: builder.query<GetDirectoryResponse, void>({
      query: () => ({
        url: "/payments",
      }),
    }),

    getRevenueStatus: builder.query<GetDirectoryResponse, void>({
      query: () => ({
        url: "/revenue-status",
      }),
    }),

    getExpenseStatus: builder.query<GetDirectoryResponse, void>({
      query: () => ({
        url: "/expense-status",
      }),
    }),

    getExpensesType: builder.query<GetDirectoryResponse, void>({
      query: () => ({
        url: "/expense-type",
      }),
    }),

    getStages: builder.query<GetDirectoryResponse, void>({
      query: () => ({
        url: "/stage",
      }),
    }),
  }),
});

export const {
  useGetDirectoryQuery,
  useCreateDirectoryRecordMutation,
  useGetSegmentsQuery,
  useGetPaymentsQuery,
  useGetRevenueStatusQuery,
  useGetExpenseStatusQuery,
  useGetExpensesTypeQuery,
  useGetStagesQuery,
} = directoryApi;
