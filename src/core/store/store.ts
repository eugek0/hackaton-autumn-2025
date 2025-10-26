// src/core/store/store.ts
import { configureStore } from "@reduxjs/toolkit";
import { reducer } from "./reducers";
import { authApi } from "@/containers/Auth/api";
import { projectsApi } from "@/containers/Projects/api";
import { servicesCategoryApi } from "@/components/Directories/Modals/ServiceCategoryModal/api";
import { directoryApi } from "@/containers/Directories/api";
import { serviceApi } from "@/components/Directories/Modals/ServiceModal/api";
import { dashboardApi } from "@/components/Dashboard/dashboardApi";

export const store = configureStore({
  reducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware()
      .concat(projectsApi.middleware)
      .concat(servicesCategoryApi.middleware)
      .concat(directoryApi.middleware)
      .concat(serviceApi.middleware)
      .concat(dashboardApi.middleware)
      .concat(authApi.middleware)
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
