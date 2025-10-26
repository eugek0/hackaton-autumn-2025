import type { ModalProps } from "@/containers/Directories/types";
import { Button, Card, Form, Input, List, Modal, Space, Typography } from "antd";
import { useForm } from "antd/es/form/Form";
import { useEffect, type FC } from "react";
import type { ServicesCategoryForm } from "./types";
import { useCreateServiceCategoryMutation, useLazyGetAllServiceCategoryQuery } from "./api";
import { useAppSelector } from "@/core/hooks";
import { userSelector } from "@/containers/Auth/selectors";
import styles from "./styles.module.scss";

const ServiceCategoryModal: FC<ModalProps> = ({ open, onClose }) => {
  const [form] = useForm<ServicesCategoryForm>();
  const [getAllServiceCategory, { data: servicesCategory, isLoading }] =
    useLazyGetAllServiceCategoryQuery();
  const [createServiceCategory] = useCreateServiceCategoryMutation();
  const user = useAppSelector(userSelector);

  const handleCreateServiceCategory = async () => {
    await form.validateFields();
    const values = form.getFieldsValue();

    if (user) {
      await createServiceCategory({ name: values.name, user_create: user?.id });
      await getAllServiceCategory();
      form.resetFields();
    }
  };

  useEffect(() => {
    getAllServiceCategory();
  }, []);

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
        <Button type="primary" onClick={handleCreateServiceCategory}>
          Добавить
        </Button>
      </Form>
      <div className={styles.listWrapper}>
        <Typography.Title level={5}>Список категорий</Typography.Title>

        <List
          dataSource={servicesCategory ?? []}
          locale={{ emptyText: "Нет добавленных категорий" }}
          pagination={{
            pageSize: 5,
            size: "small",
          }}
          loading={isLoading}
          renderItem={(item) => (
            <Card size="small" className={styles.card}>
              <Space direction="horizontal" align="center" className={styles.cardContent}>
                <Typography.Text className={styles.itemName}>{item.name}</Typography.Text>
              </Space>
            </Card>
          )}
        />
      </div>
    </Modal>
  );
};

export default ServiceCategoryModal;
