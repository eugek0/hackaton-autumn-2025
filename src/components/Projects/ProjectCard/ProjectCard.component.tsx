import type { FC } from "react";
import type { ProjectCardProps } from "./types";
import { Card } from "antd";

export const ProjectCard: FC<ProjectCardProps> = ({ name, ...props }) => {
  return <Card {...props} title={name}></Card>;
};
