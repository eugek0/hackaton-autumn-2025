import type { Nullable } from "@/core/generics";
import type { Month, Notification } from "@/core/types";

export interface Project {
  idp: string;
  name: string;
  inn: string;
  segment_id: string;
  description: Nullable<string>;
  project_finances: Record<string, unknown>;
  stage_id: string;
  manager_id: string;
  service_id: string;
  payment_type_id: string;
  created_at: string;
  updated_at: string;
  user_create: string;
  user_update: string;
  [key: string]: unknown;
}

export type ProjectFInancesYears = Record<string, ProjectFinancesMonths>;

export type ProjectFinancesMonths = Record<Month, ProjectFinances>;

export interface ProjectFinances {
  sum: number;
  status: string;
}

export interface GetProjectsPayload {
  idp?: string;
  name?: string;
}

export interface GetProjectsResponse extends Notification {
  result: Nullable<Project[]>;
}
