import { useStatusUpMutation } from "@/containers/Projects/api";
import { REQUIRED_RULE } from "@/core/constants/form.constants";
import { Form, Input, InputNumber, Modal } from "antd";
import { useForm } from "antd/es/form/Form";
import { useEffect, type FC } from "react";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const UpStatusModal: FC<any> = ({
  project,
  onCancel,
  open,
  project_finances_revenue,
  organization_name,
  project_finances_cost,
  segment_id,
  refetch,
  name,
  inn,
  ...props
}) => {
  const [form] = useForm();
  const [upStatus] = useStatusUpMutation();

  const handleUpdateStatus = async () => {
    const values = await form.validateFields();
    await upStatus({
      ids: project.ids,
      idp: project.idp,
      project_finances_revenue,
      organization_name,
      project_finances_cost,
      segment_id,
      name,
      inn,
      ...values,
    });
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
