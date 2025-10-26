import { createApi } from "@reduxjs/toolkit/query/react";
import { fetchMainBaseQuery } from "@/core/store/utils/fetchMainBaseQuery";
import type { GetProjectsPayload, GetProjectsResponse } from "./types";

export const projectsApi = createApi({
  reducerPath: "projectsApi",
  baseQuery: fetchMainBaseQuery("", "projects"),
  endpoints: (builder) => ({
    getProjects: builder.query<GetProjectsResponse, GetProjectsPayload>({
      query: (params) => ({
        url: "/project-list",
        params,
      }),
    }),
  }),
});

export const { useGetProjectsQuery } = projectsApi;
