import { createApi } from "@reduxjs/toolkit/query/react";
import { fetchMainBaseQuery } from "@/core/store/utils/fetchMainBaseQuery";
import type { DeleteProjectsPayload, GetProjectsPayload, GetProjectsResponse } from "./types";
import type { ProjectModalFields } from "@/components/Projects/ProjectModal/types";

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

    insertProject: builder.mutation<void, ProjectModalFields>({
      query: (body) => ({
        url: "/insert-project",
        method: "POST",
        body,
      }),
    }),

    updateProject: builder.mutation<void, ProjectModalFields>({
      query: (body) => ({
        url: "/update-project",
        method: "PUT",
        body,
      }),
    }),

    deleteProject: builder.mutation<void, DeleteProjectsPayload>({
      query: (body) => ({
        url: "/delete-project",
        method: "DELETE",
        body,
      }),
    }),
  }),
});

export const {
  useGetProjectsQuery,
  useInsertProjectMutation,
  useLazyGetProjectsQuery,
  useUpdateProjectMutation,
  useDeleteProjectMutation,
} = projectsApi;
