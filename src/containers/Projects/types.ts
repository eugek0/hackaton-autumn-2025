import type { Nullable } from "@/core/generics";
import type { Month, Notification } from "@/core/types";

export interface Project {
  idp: string;
  ids: string;
  name: string;
  inn: string;
  organization_name: string;
  description: Nullable<string>;
  segment_id: string;
  stage_id: Nullable<string>;
  manager: Nullable<string>;
  service_id: Nullable<string>;
  payment_type_id: Nullable<string>;
  implementation_probability: Nullable<number>;
  realization_year: Nullable<string>;
  industry_solution: boolean;
  accepted_for_forecast: boolean;
  implemented_through_dzo: boolean;
  requires_management_control: boolean;
  accepted_for_evaluation: Nullable<string>; // Если accepted_for_forecast = true
  industry_manager: Nullable<string>; // Если industry_solution = true
  project_number: Nullable<string>; // Если industry_solution = true
  project_finances_cost: ProjectFinancesYears;
  project_finances_revenue: ProjectFinancesYears;
  current_status: Nullable<string>;
  done_in_period: Nullable<string>;
  plans_next_period: Nullable<string>;
  system_comment: Nullable<string>;
  created_at: string;
  updated_at: string;
  user_create: string;
  user_update: string;
  [key: string]: unknown;
}

export type ProjectFinancesYears = Record<string, ProjectFinancesMonths>;

export type ProjectFinancesMonths = Record<Month, ProjectFinances>;

export interface ProjectFinances {
  sum: Nullable<number>;
  status: Nullable<string>;
  consumption_type: Nullable<string>;
  consumption_status: Nullable<string>;
}

export interface GetProjectsPayload {
  idp?: string;
  name?: string;
}

export interface GetProjectsResponse extends Notification {
  result: Nullable<Project[]>;
}

export interface DeleteProjectsPayload {
  idp: string;
}
