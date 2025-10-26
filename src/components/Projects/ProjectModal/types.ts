import type { DirectoryRecord } from "@/containers/Directories/types";
import type { Project } from "@/containers/Projects/types";
import type { ModalProps } from "antd";
import type { FormInstance } from "antd/lib";

export interface ProjectModalProps extends ModalProps {
  form: FormInstance;
  hidden: Record<keyof Project, boolean>;
  options: ProjectModalOptions;
}

export type ProjectModalDropdown = "segments" | "payments" | "stages";

export type ProjectModalOptions = Record<ProjectModalDropdown, DirectoryRecord[]>;

export type ProjectModalFields = Project;
