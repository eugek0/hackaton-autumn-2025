import { useStatusDownMutation } from "@/containers/Projects/api";
import type { Project } from "@/containers/Projects/types";
import { REQUIRED_RULE } from "@/core/constants/form.constants";
import { Form, Input, InputNumber, Modal, type ModalProps } from "antd";
import { useForm } from "antd/es/form/Form";
import { useEffect, type FC } from "react";

export const DownStatusModal: FC<
  { project: Project; onCancel: () => void; refetch: () => void } & Omit<ModalProps, "onCancel">
> = ({ project, onCancel, open, refetch, ...props }) => {
  const [form] = useForm();
  const [downStatus] = useStatusDownMutation();

  const handleUpdateStatus = async () => {
    const values = await form.validateFields();
    await downStatus({ idp_delete: project.idp, ids: project.ids, ...values });
    refetch();
    onCancel();
  };

  useEffect(() => {
    if (!open) {
      form.resetFields();
    }
  }, [open]);

  return (
    <Modal
      {...props}
      onCancel={onCancel}
      title="Откат на предыдущую стадию"
      onOk={handleUpdateStatus}
      open={open}
    >
      <Form form={form}>
        <Form.Item name="current_status" label="Текущий статус по проекту" rules={REQUIRED_RULE}>
          <Input />
        </Form.Item>
        <Form.Item name="done_in_period" label="Что сделано за период" rules={REQUIRED_RULE}>
          <Input />
        </Form.Item>
        <Form.Item name="plans_next_period" label="Планы на следующий период" rules={REQUIRED_RULE}>
          <Input />
        </Form.Item>
        <Form.Item name="system_comment" label="Комментарий" rules={REQUIRED_RULE}>
          <Input />
        </Form.Item>
        <Form.Item
          name="implementation_probability"
          label="Вероятность реализации"
          rules={REQUIRED_RULE}
        >
          <InputNumber />
        </Form.Item>
      </Form>
    </Modal>
  );
};
