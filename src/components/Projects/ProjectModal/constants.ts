import type { NullableRecord } from "@/core/generics";
import type { ProjectModalFields } from "./types";
import type { SelectProps } from "antd";

export const PROJECT_SELECT_PROPS: SelectProps = {
  fieldNames: { label: "name", value: "id" },
};

export const FORM_INITIAL_VALUES: Omit<NullableRecord<ProjectModalFields>, "idp"> = {
  name: null,
  organization_name: null,
  description: null,
  segment_id: null,
  stage_id: null,
  manager: null,
  service_id: null,
  payment_type_id: null,
  implementation_probability: null,
  realization_year: null,
  industry_solution: false,
  accepted_for_forecast: false,
  implemented_through_dzo: false,
  requires_management_control: false,
  accepted_for_evaluation: null,
  industry_manager: null,
  project_number: null,
  project_finances_cost: {},
  project_finances_revenue: {},
  current_status: null,
  done_in_period: null,
  plans_next_period: null,
  system_comment: null,
  created_at: null,
  updated_at: null,
  user_create: null,
  user_update: null,
};
