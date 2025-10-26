import { useState, type FC } from "react";
import type { StatusModalProps } from "./types";
import { Button, Flex, List, Modal, Typography } from "antd";
import { useGetStatusesQuery } from "@/containers/Projects/api";
import { ArrowLeftOutlined, ArrowRightOutlined, UndoOutlined } from "@ant-design/icons";
import { UpdateStatusModal } from "./UpdateStatusModal/UpdateStatusModal.component";
import { MODAL_STATE } from "@/core/constants";
import type { Project } from "@/containers/Projects/types";
import type { ModalState } from "@/core/types";
import { DownStatusModal } from "./DownStatusModal/DownStatusModal.component";
import { UpStatusModal } from "./UpStatusModal/UpStatusModal.component";

export const StatusModal: FC<StatusModalProps> = ({ project, ...props }) => {
  const [updateModal, setUpdateModal] = useState<ModalState<Project>>(MODAL_STATE);
  const [downModal, setDownModal] = useState<ModalState<Project>>(MODAL_STATE);
  const [upModal, setUpModal] = useState<ModalState<Project>>(MODAL_STATE);

  const handleOpenUpdateModal = () => {
    setUpdateModal({
      ...MODAL_STATE,
      opened: true,
    });
  };

  const handleCloseUpdateModal = () => {
    setUpdateModal({
      ...MODAL_STATE,
      opened: false,
    });
  };
  const handleOpenDownModal = () => {
    setDownModal({
      ...MODAL_STATE,
      opened: true,
    });
  };

  const handleCloseDownModal = () => {
    setDownModal({
      ...MODAL_STATE,
      opened: false,
    });
  };
  const handleOpenUpModal = () => {
    setUpModal({
      ...MODAL_STATE,
      opened: true,
    });
  };

  const handleCloseUpModal = () => {
    setUpModal({
      ...MODAL_STATE,
      opened: false,
    });
  };

  const { data: statuses, refetch } = useGetStatusesQuery({ ids: project.ids });

  const first = statuses?.result[0];

  return (
    <Modal {...props} width={800} title="Просмотр статуса">
      <List
        dataSource={statuses?.result ?? []}
        bordered
        size="small"
        renderItem={(status) => (
          <List.Item>
            <Flex gap={10} align="center" justify="space-between">
              <Flex gap={10} align="center">
                <Typography.Text style={{ fontWeight: 600 }}>
                  {status.current_status}
                </Typography.Text>
                <div
                  style={{ width: 3, height: 3, borderRadius: "100%", backgroundColor: "#000" }}
                />
                <Typography.Text>{status.done_in_period}</Typography.Text>
                <Typography.Text>{status.plans_next_period}</Typography.Text>
                <Typography.Text>{status.implementation_probability}</Typography.Text>
              </Flex>
              <Typography.Text>{status.system_comment}</Typography.Text>
            </Flex>
          </List.Item>
        )}
      />
      <div style={{ marginTop: 30 }}>
        <Flex align="center" justify="space-between">
          <DownStatusModal
            project={project}
            onCancel={handleCloseDownModal}
            open={downModal.opened}
            refetch={refetch}
            {...downModal}
          />
          <Button onClick={handleOpenDownModal} icon={<ArrowLeftOutlined />} type="primary">
            Откатиться на предыдущую стадию
          </Button>
          <UpdateStatusModal
            project={project}
            refetch={refetch}
            onCancel={handleCloseUpdateModal}
            open={updateModal.opened}
            {...updateModal}
          />
          <Button onClick={handleOpenUpdateModal} icon={<UndoOutlined />} type="primary">
            Обновить текущую
          </Button>
          <UpStatusModal
            refetch={refetch}
            project={project}
            onCancel={handleCloseUpModal}
            open={upModal.opened}
            project_finances_cost={first?.project_finances_cost}
            organization_name={first?.organization_name}
            project_finances_revenue={first?.project_finances_revenue}
            name={first?.name}
            segment_id={first?.segment_id}
            inn={first?.inn}
          />
          <Button onClick={handleOpenUpModal} icon={<ArrowRightOutlined />} type="primary">
            Добавить следующую стадию
          </Button>
        </Flex>
      </div>
    </Modal>
  );
};
