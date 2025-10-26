import type { Project } from "@/containers/Projects/types";
import type { CardProps } from "antd";

export interface ProjectCardProps extends CardProps {
  project: Project;
}
