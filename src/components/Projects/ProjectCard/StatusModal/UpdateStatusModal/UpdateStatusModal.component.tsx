import { useStatusUpdateMutation } from "@/containers/Projects/api";
import type { Project } from "@/containers/Projects/types";
import { REQUIRED_RULE } from "@/core/constants/form.constants";
import { Form, Input, Modal, type ModalProps } from "antd";
import { useForm } from "antd/es/form/Form";
import { useEffect, type FC } from "react";

export const UpdateStatusModal: FC<
  { project: Project; onCancel: () => void; refetch: () => void } & Omit<ModalProps, "onCancel">
> = ({ project, open, onCancel, refetch, ...props }) => {
  const [form] = useForm();
  const [updateStatus] = useStatusUpdateMutation();

  const handleUpdateStatus = async () => {
    const values = await form.validateFields();
    await updateStatus({ idp: project.idp, ...values });
    refetch();
    onCancel();
  };

  useEffect(() => {
    if (!open) {
      form.resetFields();
    }
  }, [open]);

  return (
    <Modal {...props} title="Обновление текущей стадии" onOk={handleUpdateStatus} open={open}>
      <Form form={form}>
        <Form.Item name="done_in_period" label="Что сделано за период" rules={REQUIRED_RULE}>
          <Input />
        </Form.Item>
        <Form.Item name="plans_next_period" label="Планы на следующий период" rules={REQUIRED_RULE}>
          <Input />
        </Form.Item>
        <Form.Item name="system_comment" label="Комментарий" rules={REQUIRED_RULE}>
          <Input />
        </Form.Item>
      </Form>
    </Modal>
  );
};
