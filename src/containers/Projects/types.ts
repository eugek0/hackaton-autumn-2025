import type { Notification } from "@/core/types";

export interface Project {
  idp: string;
  name: string;
  [key: string]: unknown;
}

export interface GetProjectsPayload {
  idp?: string;
  name?: string;
}

export interface GetProjectsResponse extends Notification {
  result: Project[];
}
