import type { FC } from "react";
import { ProjectCard } from "@/components/Projects/ProjectCard";
import type { ProjectCardContainerProps } from "./types";

export const ProjectCardContainer: FC<ProjectCardContainerProps> = ({ ...props }) => {
  return <ProjectCard {...props} />;
};
