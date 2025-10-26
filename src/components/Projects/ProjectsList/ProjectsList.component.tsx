import type { FC } from "react";
import { Button, Flex, List, Row, Col, Card } from "antd";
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
    <Flex vertical align="center" gap="middle" style={{ width: '100%' }}>
      <Flex justify="flex-start" style={{ width: '100%', padding: 15 }}>
        <Button 
          onClick={onAddClick} 
          icon={<PlusOutlined />} 
          type="primary"
          size="large"
        >
          Добавить проект
        </Button>
      </Flex>

      <Flex align="center" justify="center">
        <Row gutter={[20, 20]}>
        {projects.map((project) => (
          <Col xs={24} sm={12} key={project.idp}>
            <ProjectCardContainer
              onDeleteClick={onDeleteClick}
              onEditClick={onEditClick}
              project={project}
              handleOpenGannt={handleOpenGannt}
              {...props}
            />
          </Col>
        ))}
      </Row>

      </Flex>
      {projects.length === 0 && (
        <Card style={{ textAlign: 'center', padding: '40px' }}>
          <p style={{ margin: 0, color: '#999' }}>Проектов пока нет</p>
        </Card>
      )}
    </Flex>
  );
};