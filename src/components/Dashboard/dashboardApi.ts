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
  id: string;
  name: string;
  stage: string;
  manager: string;
  revenue: number;
}

export const dashboardApi = createApi({
  reducerPath: 'dashboardApi',
  baseQuery: fetchMainBaseQuery('', 'projects'),
  tagTypes: ['Dashboard'],
  endpoints: (builder) => ({
    getAllProjects: builder.query<ProjectData[], void>({
      query: () => 'get-analit-param',
    }),
  }),
});

export const {
  useGetAllProjectsQuery,
} = dashboardApi;