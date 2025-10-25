import type { ListProps } from "antd";
import type { Project } from "@/containers/Projects/types";
import type { MouseEventHandler } from "react";

export interface ProjectsListProps extends ListProps<Project> {
  projects: Project[];
  onAddClick?: MouseEventHandler<HTMLButtonElement>;
}
