import { configureStore } from "@reduxjs/toolkit";
import { reducer } from "./reducers";
import { authApi } from "@/containers/Auth/api";
import { projectsApi } from "@/containers/Projects/api";
import { servicesCategoryApi } from "@/components/Directories/Modals/ServiceCategoryModal/api";
import { directoryApi } from "@/components/Directories/Modals/DirectoryModal/api";
import { serviceApi } from "@/components/Directories/Modals/ServiceModal/api";

export const store = configureStore({
  reducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware()
      .concat(authApi.middleware)
      .concat(projectsApi.middleware)
      .concat(servicesCategoryApi.middleware)
      .concat(directoryApi.middleware)
      .concat(serviceApi.middleware),
});
