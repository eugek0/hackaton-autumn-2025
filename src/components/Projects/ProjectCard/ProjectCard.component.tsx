import { useState, type FC } from "react";
import { Button, Card, Flex, Tooltip } from "antd";
import type { ProjectCardProps } from "./types";
import {
  DeleteOutlined,
  EditOutlined,
  HeatMapOutlined,
  EyeOutlined,
  FileExcelOutlined,
} from "@ant-design/icons";
import styles from "./styles.module.scss";
import { StatusModal } from "./StatusModal/StatusModal.component";
import type { ModalState } from "@/core/types";
import { MODAL_STATE } from "@/core/constants";
import type { Project } from "@/containers/Projects/types";
import { useLazyGetExcelQuery } from "@/containers/Projects/api";

export const ProjectCard: FC<ProjectCardProps> = ({
  onEditClick,
  onDeleteClick,
  handleOpenGannt,
  project,
  ...props
}) => {
  const [modal, setModal] = useState<ModalState<Project>>(MODAL_STATE);
  const [getExcel] = useLazyGetExcelQuery();

  const { name } = project;

  const handleDownloadExcel = async () => {
    const blob = await getExcel({ ids: project.ids }).unwrap();

    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "файл.xlsx";
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleOpenModal = () => {
    setModal({
      opened: true,
      record: project,
      mode: "edit",
    });
  };

  const handleCloseModal = () => {
    setModal(MODAL_STATE);
  };

  return (
    <>
      <StatusModal {...modal} open={modal.opened} onCancel={handleCloseModal} project={project} />
      <Card
        {...props}
        className={styles["body"]}
        title={name}
        extra={
          <Flex align="center" gap={10}>
            <Tooltip title="Скачать excel файл">
              <Button type="text" icon={<FileExcelOutlined />} onClick={handleDownloadExcel} />
            </Tooltip>
            <Tooltip title="Посмотреть диаграмму">
              <Button
                type="text"
                icon={<EyeOutlined />}
                onClick={() => handleOpenGannt?.(project.idp)}
              />
            </Tooltip>
            <Tooltip title="Просмотреть статус">
              <Button onClick={handleOpenModal} type="text" icon={<HeatMapOutlined />} />
            </Tooltip>
            <Tooltip title="Редактировать">
              <Button onClick={() => onEditClick?.(project)} type="text" icon={<EditOutlined />} />
            </Tooltip>
            <Tooltip title="Удалить">
              <Button
                onClick={() => onDeleteClick?.(project)}
                type="text"
                icon={<DeleteOutlined />}
                danger
              />
            </Tooltip>
          </Flex>
        }
      ></Card>
    </>
  );
};
