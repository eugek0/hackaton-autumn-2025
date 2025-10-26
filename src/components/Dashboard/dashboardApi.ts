import { createApi } from '@reduxjs/toolkit/query/react';
import { fetchMainBaseQuery } from '@/core/store/utils/fetchMainBaseQuery';

export interface DashboardMetrics {
  totalProjects: number;
  totalRevenue: number;
  revenueWithProbability: number;
  activeProjects: number;
}

export interface StageData {
  name: string;
  value: number;
  color: string;
}

export interface GanttTask {
  id: string;
  name: string;
  start: string;
  end: string;
  duration: number;
  percent: number;
  dependencies: string | null;
}

export interface ProjectData {
  circle_diag: Record<string, number>
  count_in_job: number
  count_projects: number
  // ganta_diag: Record<string, number>
  monthly_revenue: Record<string, number>
  total_revenue: number
  yearly_revenue: Record<string, number>
}

export const dashboardApi = createApi({
  reducerPath: 'dashboardApi',
  baseQuery: fetchMainBaseQuery('', 'projects'),
  tagTypes: ['Dashboard'],
  endpoints: (builder) => ({
    getAllProjects: builder.query<ProjectData, void>({
      query: () => 'get-analit-param',
    }),
     getGantaData: builder.query<any, {idp: string}>({
      query: (params) => ({
        url: 'get-ganta-data',
        params
      }),
    }),
  }),
});

export const {
  useGetAllProjectsQuery,
  useLazyGetGantaDataQuery,
} = dashboardApi;