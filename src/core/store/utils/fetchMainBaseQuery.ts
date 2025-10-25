import {
  fetchBaseQuery,
  type BaseQueryFn,
  type FetchArgs,
  type FetchBaseQueryError,
} from "@reduxjs/toolkit/query/react";
import { AUTH_BASE_URL } from "@/core/constants";
import { isNotification } from "@/core/typeguards";
import type { RefreshResponse } from "@/containers/Auth/types";

const baseQuery = fetchBaseQuery({
  prepareHeaders: (headers) => {
    const access = localStorage.getItem("accessToken");

    if (access) {
      headers.set("authorization", `Bearer ${access}`);
    }

    return headers;
  },
});

export const fetchMainBaseQuery =
  (basePath: string): BaseQueryFn<string | FetchArgs, unknown, FetchBaseQueryError> =>
  async (args, api, extraOptions) => {
    const updatedArgs: string | FetchArgs =
      typeof args === "string"
        ? `${AUTH_BASE_URL}${basePath}${args.startsWith("/") ? args : `/${args}`}`
        : {
            ...args,
            url: `${AUTH_BASE_URL}${basePath}${
              args.url.startsWith("/") ? args.url : `/${args.url}`
            }`,
          };

    let result = await baseQuery(updatedArgs, api, extraOptions);

    if (result.error && result.error.status === 401) {
      const refreshResponse = await baseQuery(`${AUTH_BASE_URL}/auth/refresh`, api, extraOptions);
      if (!refreshResponse.error) {
        const data = refreshResponse.data as RefreshResponse;
        localStorage.setItem("refreshToken", data.refresh_token);
        localStorage.setItem("accessToken", data.access_token);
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
