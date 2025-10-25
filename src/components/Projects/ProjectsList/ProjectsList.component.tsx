import type { FC } from "react";
import { List } from "antd";
import type { ProjectsListProps } from "./types";
import { ProjectCard } from "../ProjectCard";

export const ProjectList: FC<ProjectsListProps> = ({ projects, ...props }) => {
  return (
    <List
      dataSource={projects}
      renderItem={(project) => (
        <List.Item>
          <ProjectCard {...project} />
        </List.Item>
      )}
      {...props}
    />
  );
};
