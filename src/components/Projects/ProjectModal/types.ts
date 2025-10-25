import type { Project } from "@/containers/Projects/types";
import type { ModalProps } from "antd";
import type { FormInstance } from "antd/lib";

export interface ProjectModalProps extends ModalProps {
  form: FormInstance;
  hidden: Record<keyof Project, boolean>;
}

export type ProjectModalFields = Project;
