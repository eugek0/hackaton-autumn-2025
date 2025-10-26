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
  }),
});

export const { useGetDirectoryQuery, useCreateDirectoryRecordMutation } = directoryApi;
