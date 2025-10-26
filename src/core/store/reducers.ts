import { directoryApi } from "@/components/Directories/Modals/DirectoryModal/api";
import { servicesCategoryApi } from "@/components/Directories/Modals/ServiceCategoryModal/api";
import { serviceApi } from "@/components/Directories/Modals/ServiceModal/api";
import { authApi } from "@/containers/Auth/api";
import { authSlice } from "@/containers/Auth/slice";
import { projectsApi } from "@/containers/Projects/api";
import { combineReducers } from "@reduxjs/toolkit";

export const reducer = combineReducers({
  [authSlice.name]: authSlice.reducer,
  [authApi.reducerPath]: authApi.reducer,
  [projectsApi.reducerPath]: projectsApi.reducer,
  [servicesCategoryApi.reducerPath]: servicesCategoryApi.reducer,
  [directoryApi.reducerPath]: directoryApi.reducer,
  [serviceApi.reducerPath]: serviceApi.reducer
});
