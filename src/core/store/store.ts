// src/core/store/store.ts
import { configureStore } from "@reduxjs/toolkit";
import { reducer } from "./reducers";
import { authApi } from "@/containers/Auth/api";
import { projectsApi } from "@/containers/Projects/api";
import { dashboardApi } from "@/api/dashboardApi";

export const store = configureStore({
  reducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware()
      .concat(authApi.middleware)
      .concat(projectsApi.middleware)
      .concat(dashboardApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
