import type { FC } from "react";
import { Button, Flex, List } from "antd";
import type { ProjectsListProps } from "./types";
import { ProjectCardContainer } from "@/containers/Projects/ProjectCard";
import { PlusOutlined } from "@ant-design/icons";

export const ProjectList: FC<ProjectsListProps> = ({
  onAddClick,
  onEditClick,
  onDeleteClick,
  handleOpenGannt,
  projects,
  ...props
}) => {
  return (
    <Flex>
      <Button onClick={onAddClick} icon={<PlusOutlined />} type="primary">
        Добавить
      </Button>
      <List
        dataSource={projects}
        renderItem={(project) => (
          <List.Item>
            <ProjectCardContainer
              onDeleteClick={onDeleteClick}
              onEditClick={onEditClick}
              project={project}
              handleOpenGannt={handleOpenGannt}
            />
          </List.Item>
        )}
        {...props}
      />
    </Flex>
  );
};
