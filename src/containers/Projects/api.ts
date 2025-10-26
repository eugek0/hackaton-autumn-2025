import { createApi } from "@reduxjs/toolkit/query/react";
import { fetchMainBaseQuery } from "@/core/store/utils/fetchMainBaseQuery";
import type {
  DeleteProjectsPayload,
  GetProjectsPayload,
  GetProjectsResponse,
  GetStatusesPayload,
  GetStatusesResponse,
  StatusDownPayload,
  StatusUpPayload,
} from "./types";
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

    getStatuses: builder.query<GetStatusesResponse, GetStatusesPayload>({
      query: (params) => ({
        url: "/status-list",
        params,
      }),
    }),

    statusDown: builder.mutation<void, StatusDownPayload>({
      query: (body) => ({
        url: "/status-down",
        method: "DELETE",
        body,
      }),
    }),

    statusUp: builder.mutation<void, StatusUpPayload>({
      query: (body) => ({
        url: "/status-up",
        method: "POST",
        body,
      }),
    }),

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    statusUpdate: builder.mutation<any, any>({
      query: (body) => ({
        url: "/status-update",
        method: "PUT",
        body,
      }),
    }),

    getExcel: builder.query<Blob, { ids: string }>({
      query: (params) => ({
        url: "/report",
        params,
        responseHandler: (response) => response.blob(),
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
  useGetStatusesQuery,
  useStatusDownMutation,
  useStatusUpMutation,
  useStatusUpdateMutation,
  useLazyGetExcelQuery,
} = projectsApi;
