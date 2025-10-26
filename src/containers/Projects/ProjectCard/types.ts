import type { ProjectCardProps } from "@/components/Projects/ProjectCard/types";

export type ProjectCardContainerProps = Pick<
  ProjectCardProps,
  "project" | "onEditClick" | "onDeleteClick" | 'handleOpenGannt'
>;
