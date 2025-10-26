export interface ServiceFormI {
  name: string;
  categoryId: string;
}

export interface CreateServicePayload {
  name: string;
  categoryId: string;
  user_create: number;
}

export interface GetAllServicesResponse {
  name: string;
  categoryId: string;
}

export interface GetAllProbabilityResponse {
  id: string;
  stageId: string;
  value: string;
  user_create: string;
}

export interface GetAllStagesResponse {
  id: string;
  name: string;
  user_create: number;
}

export interface CreateProbabilityPayload {
  value: number;
  user_create: number;
  stageId: string;
}

export interface ExpenseTypeResponse {
  id: string;
  name: string;
  user_create: number;
}

export interface ExpenseCategoriesResponse {
    name: string
    user_create: number
    typeId: string
}

export interface CreateExpenseCategory {
    name: string
    user_create: number
    typeId: string
}