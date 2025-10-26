import { fetchMainBaseQuery } from "@/core/store/utils/fetchMainBaseQuery";
import { createApi } from "@reduxjs/toolkit/query/react";
import type { CreateServiceCategoryPayload, GetAllServiceCategoryResponse } from "./types";


export const servicesCategoryApi = createApi({
    reducerPath: 'servicesCategoryApi',
    baseQuery: fetchMainBaseQuery('/service-category', 'directories'),
    endpoints: (builder) => ({
        getAllServiceCategory: builder.query<GetAllServiceCategoryResponse[], void>({
            query: () => ({
                url: '',
            })
        }),
        createServiceCategory: builder.mutation<void, CreateServiceCategoryPayload>({
            query: (body) => ({
                url: '',
                method: 'POST',
                body,
            })
        }),
    })
})

export const {
    useCreateServiceCategoryMutation,
    useLazyGetAllServiceCategoryQuery,
} = servicesCategoryApi