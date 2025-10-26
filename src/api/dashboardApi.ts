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
    // ⬇️⬇️⬇️ ИСПРАВЬ НА ОТНОСИТЕЛЬНЫЙ ПУТЬ ⬇️⬇️⬇️
    getAllProjects: builder.query<ProjectData[], void>({
      query: () => 'get-analit-param', // ← ТОЛЬКО ЭТА ЧАСТЬ!
    }),

    // Остальные endpoints без изменений
    getMetrics: builder.query<DashboardMetrics, void>({
      query: () => 'dashboard/metrics',
    }),
    getStages: builder.query<StageData[], void>({
      query: () => 'dashboard/stages',
    }),
    getRevenueByMonth: builder.query<Array<{ month: string; revenue: number }>, void>({
      query: () => 'dashboard/revenue-by-month',
    }),
    getTopManagers: builder.query<Array<{ name: string; projects: number }>, void>({
      query: () => 'dashboard/top-managers',
    }),
    getRecentChanges: builder.query<
      Array<{
        id: number;
        type: 'new' | 'stage' | 'revenue' | 'removed';
        project: string;
        from?: string;
        to?: string;
        change?: string;
      }>,
      void
    >({
      query: () => 'dashboard/recent-changes',
    }),
    getGantt: builder.query<GanttTask[], void>({
      query: () => 'dashboard/gantt',
    }),
  }),
});

export const {
  useGetAllProjectsQuery,
  useGetMetricsQuery,
  useGetStagesQuery,
  useGetRevenueByMonthQuery,
  useGetTopManagersQuery,
  useGetRecentChangesQuery,
  useGetGanttQuery,
} = dashboardApi;