import {
  fetchBaseQuery,
  type BaseQueryFn,
  type FetchArgs,
  type FetchBaseQueryError,
} from "@reduxjs/toolkit/query/react";
import { AUTH_BASE_URL } from "@/core/constants";
import { isNotification } from "@/core/typeguards";
import type { BackendService } from "@/core/types/api.types";
import { BACKEND_SERVICES_DICT } from "@/core/constants/backend.constants";

const baseQuery = fetchBaseQuery({
  credentials: "include",
});

export const fetchMainBaseQuery =
  (
    basePath: string,
    service: BackendService
  ): BaseQueryFn<string | FetchArgs, unknown, FetchBaseQueryError> =>
  async (args, api, extraOptions) => {
    const base = BACKEND_SERVICES_DICT[service];

    const updatedArgs: string | FetchArgs =
      typeof args === "string"
        ? `${base}${basePath}${args.startsWith("/") ? args : `/${args}`}`
        : {
            ...args,
            url: `${base}${basePath}${args.url.startsWith("/") ? args.url : `/${args.url}`}`,
          };

    let result = await baseQuery(updatedArgs, api, extraOptions);

    if (result.error && result.error.status === 401) {
      const refreshResponse = await baseQuery(`${AUTH_BASE_URL}/auth/refresh`, api, extraOptions);
      if (!refreshResponse.error) {
        result = await baseQuery(updatedArgs, api, extraOptions);
      }
    }

    const data = result.error?.data ?? result.data;
    if (isNotification(data)) {
      // TODO: Сделать нормальный вывод уведов
      console.log(data);
    }

    return result;
  };
