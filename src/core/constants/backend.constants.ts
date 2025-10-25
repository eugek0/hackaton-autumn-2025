import type { BackendService } from "../types/api.types";
import { AUTH_BASE_URL, DIRECTORIES_BASE_URL, PROJECTS_BASE_URL } from "./env.constants";

export const BACKEND_SERVICES_DICT: Record<BackendService, string> = {
  auth: AUTH_BASE_URL,
  projects: PROJECTS_BASE_URL,
  directories: DIRECTORIES_BASE_URL,
};
