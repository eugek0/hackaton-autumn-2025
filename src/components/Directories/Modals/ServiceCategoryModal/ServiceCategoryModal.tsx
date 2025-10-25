import type { ModalProps } from "@/containers/Directories/types";
import { Button, Form, Input, List, Modal, Typography } from "antd";
import { useForm } from "antd/es/form/Form";
import { type FC } from "react";
import type { ServicesCategoryForm } from "./types";
import { useCreateServiceCategoryMutation, useGetAllServiceCategoryQuery } from "./api";

const ServiceCategoryModal: FC<ModalProps> = ({ open, onClose }) => {
  const [form] = useForm<ServicesCategoryForm>();
  const { data: servicesCategory } = useGetAllServiceCategoryQuery();
  const [createServiceCategory] = useCreateServiceCategoryMutation();

  const handleCreateServiceCategory = async () => {
    await form.validateFields();
    const values = form.getFieldsValue();
    createServiceCategory(values.name);
  };

  return (
    <Modal
      open={open}
      title="Справочник услуг крупно"
      okButtonProps={{ hidden: true }}
      cancelText="Закрыть"
      onCancel={onClose}
    >
      <Form form={form}>
        <Form.Item<ServicesCategoryForm>
          rules={[{ required: true, message: "Это обязательное поле" }]}
          label="Название"
          name="name"
        >
          <Input />
        </Form.Item>
        <Button type="primary">Добавить</Button>
      </Form>
      <List
        dataSource={servicesCategory ?? []}
        pagination={{
          pageSize: 5,
        }}
        renderItem={(item) => <Typography.Text>{item.name}</Typography.Text>}
      />
    </Modal>
  );
};

export default ServiceCategoryModal;
