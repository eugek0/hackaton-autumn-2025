// src/core/store/reducers.ts
import { combineReducers } from "@reduxjs/toolkit";
import { servicesCategoryApi } from "@/components/Directories/Modals/ServiceCategoryModal/api";
import { serviceApi } from "@/components/Directories/Modals/ServiceModal/api";
import { authApi } from "@/containers/Auth/api";
import { authSlice } from "@/containers/Auth/slice";
import { directoryApi } from "@/containers/Directories/api";
import { projectsApi } from "@/containers/Projects/api";
import { dashboardApi } from "@/components/Dashboard/dashboardApi";

export const reducer = combineReducers({
  auth: authSlice.reducer, // имя в state будет state.auth
  [projectsApi.reducerPath]: projectsApi.reducer,
  [servicesCategoryApi.reducerPath]: servicesCategoryApi.reducer,
  [directoryApi.reducerPath]: directoryApi.reducer,
  [serviceApi.reducerPath]: serviceApi.reducer,
  [dashboardApi.reducerPath]: dashboardApi.reducer,
  [authApi.reducerPath]: authApi.reducer,
});
