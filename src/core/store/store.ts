import { configureStore } from "@reduxjs/toolkit";
import { reducer } from "./reducers";
import { authApi } from "@/containers/Auth/api";
import { projectsApi } from "@/containers/Projects/api";
import { servicesCategoryApi } from "@/components/Directories/Modals/ServiceCategoryModal/api";
import { directoryApi } from "@/containers/Directories/api";

export const store = configureStore({
  reducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat([
      authApi.middleware,
      projectsApi.middleware,
      servicesCategoryApi.middleware,
      directoryApi.middleware,
    ]),
});
