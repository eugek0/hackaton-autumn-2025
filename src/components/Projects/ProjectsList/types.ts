import type { ListProps } from "antd";
import type { Project } from "@/containers/Projects/types";

export interface ProjectsListProps extends ListProps<Project> {
  projects: Project[];
}
