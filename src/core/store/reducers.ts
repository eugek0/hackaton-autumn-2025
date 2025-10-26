// src/core/store/reducers.ts
import { combineReducers } from "@reduxjs/toolkit";
import { authApi } from "@/containers/Auth/api";
import { projectsApi } from "@/containers/Projects/api";
import { dashboardApi } from "@/api/dashboardApi";
import { authSlice } from "@/containers/Auth/slice";

export const reducer = combineReducers({
  auth: authSlice.reducer, // имя в state будет state.auth
  [authApi.reducerPath]: authApi.reducer,
  [projectsApi.reducerPath]: projectsApi.reducer,
  [dashboardApi.reducerPath]: dashboardApi.reducer,
});
