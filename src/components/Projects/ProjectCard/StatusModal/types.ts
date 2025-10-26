import type { Project } from "@/containers/Projects/types";
import type { ModalProps } from "antd";

export interface StatusModalProps extends ModalProps {
  project: Project;
}
