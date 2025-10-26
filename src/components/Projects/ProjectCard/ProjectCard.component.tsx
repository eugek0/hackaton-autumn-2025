import type { FC } from "react";
import { Button, Card, Flex } from "antd";
import type { ProjectCardProps } from "./types";
import { DeleteOutlined, EditOutlined, EyeOutlined } from "@ant-design/icons";
import styles from "./styles.module.scss";

export const ProjectCard: FC<ProjectCardProps> = ({
  onEditClick,
  onDeleteClick,
  handleOpenGannt,
  project,
  ...props
}) => {
  const { name } = project;

  return (
    <Card
      {...props}
      className={styles["body"]}
      title={name}
      extra={
        <Flex align="center" gap={10}>
          <Button type="text" icon={<EyeOutlined/>} onClick={() => handleOpenGannt?.(project.idp)}/>
          <Button onClick={() => onEditClick?.(project)} type="text" icon={<EditOutlined />} />
          <Button
            onClick={() => onDeleteClick?.(project)}
            type="text"
            icon={<DeleteOutlined />}
            danger
          />
        </Flex>
      }
    ></Card>
  );
};
