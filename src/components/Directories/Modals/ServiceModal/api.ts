import { fetchMainBaseQuery } from "@/core/store/utils/fetchMainBaseQuery";
import { createApi } from "@reduxjs/toolkit/query/react";
import type { GetAllServiceCategoryResponse } from "../ServiceCategoryModal/types";
import type {
    CreateExpenseCategory,
  CreateProbabilityPayload,
  CreateServicePayload,
  ExpenseCategoriesResponse,
  ExpenseTypeResponse,
  GetAllProbabilityResponse,
  GetAllServicesResponse,
  GetAllStagesResponse,
} from "./types";

export const serviceApi = createApi({
  reducerPath: "serviceApi",
  baseQuery: fetchMainBaseQuery("", "directories"),
  endpoints: (builder) => ({
    getAllServices: builder.query<GetAllServicesResponse[], void>({
      query: () => ({
        url: "service",
      }),
    }),
    getAllServicesCategory: builder.query<{ value: string; label: string }[], void>({
      query: () => ({
        url: "service-category",
      }),
      transformResponse: (response: GetAllServiceCategoryResponse[]) => {
        return response.map((item) => ({
          value: item.id,
          label: item.name,
        }));
      },
    }),
    createService: builder.mutation<void, CreateServicePayload>({
      query: (body) => ({
        url: "/service",
        method: "POST",
        body,
      }),
    }),
    getAllStages: builder.query<{ label: string; value: string }[], void>({
      query: () => ({
        url: "/stage",
      }),
      transformResponse: (response: GetAllStagesResponse[]) => {
        return response.map((item) => ({
          value: item.id,
          label: item.name,
        }));
      },
    }),
    getAllProbability: builder.query<GetAllProbabilityResponse[], void>({
      query: () => ({
        url: "/probability",
      }),
    }),
    createProbability: builder.mutation<void, CreateProbabilityPayload>({
      query: (body) => ({
        url: "/probability",
        method: "POST",
        body,
      }),
    }),
    getAllExpenseTypes: builder.query<{ value: string; label: string }[], void>({
      query: () => ({
        url: "/expense-type",
      }),
      transformResponse: (response: ExpenseTypeResponse[]) => {
        return response.map((item) => ({
          value: item.id,
          label: item.name,
        }));
      },
    }),
    getAllExpenseCategories: builder.query<ExpenseCategoriesResponse[], void>({
      query: () => ({
        url: "/expense-category",
      }),
    }),
    createExpenseCategories: builder.mutation<void, CreateExpenseCategory>({
        query: (body) => ({
            url: '/expense-category',
            method: "POST",
            body,
        })
    })
  }),
});

export const {
  useLazyGetAllServicesCategoryQuery,
  useLazyGetAllServicesQuery,
  useCreateServiceMutation,
  useLazyGetAllStagesQuery,
  useLazyGetAllProbabilityQuery,
  useCreateProbabilityMutation,
  useLazyGetAllExpenseTypesQuery,
  useCreateExpenseCategoriesMutation,
  useLazyGetAllExpenseCategoriesQuery,
} = serviceApi;
