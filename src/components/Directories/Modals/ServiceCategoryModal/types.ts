export interface ServicesCategoryForm {
    name: string
}

export interface GetAllServiceCategoryResponse {
    id: string
    name: string
    user_create: string
}

export interface CreateServiceCategoryPayload {
    user_create: number;
    name: string
}