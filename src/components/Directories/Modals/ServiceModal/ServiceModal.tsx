import type { ModalProps } from "@/containers/Directories/types";
import { Button, Card, Form, Input, List, Modal, Select, Space, Typography } from "antd";
import { useForm } from "antd/es/form/Form";
import { useEffect, type FC } from "react";
import type { ServiceFormI } from "./types";
import {
  useCreateServiceMutation,
  useLazyGetAllServicesCategoryQuery,
  useLazyGetAllServicesQuery,
} from "./api";
import { useAppSelector } from "@/core/hooks";
import { userSelector } from "@/containers/Auth/selectors";
import styles from "./styles.module.scss";

const ServiceModal: FC<ModalProps> = ({ open, onClose }) => {
  const [form] = useForm<ServiceFormI>();
  const [getAllServicesCategory, { data: servicesCategories }] =
    useLazyGetAllServicesCategoryQuery();
  const [getAllServices, { data: services, isLoading }] = useLazyGetAllServicesQuery();
  const [createService] = useCreateServiceMutation();

  const user = useAppSelector(userSelector);

  const handleCreate = async () => {
    await form.validateFields();
    const values = form.getFieldsValue();

    if (user) {
      await createService({
        name: values.name,
        categoryId: values.categoryId,
        user_create: user.id,
      });
      form.resetFields();
      await getAllServices();
    }
  };

  useEffect(() => {
    getAllServicesCategory();
    getAllServices();
  }, []);

  const findCategory = (categoryId: string) => {
    if (servicesCategories?.length) {
      return servicesCategories.find((item) => item.value === categoryId)?.label;
    }
  };

  return (
    <Modal
      okButtonProps={{ hidden: true }}
      cancelText="Закрыть"
      title="Услуги"
      open={open}
      onCancel={onClose}
    >
      <Form form={form}>
        <Form.Item<ServiceFormI> label="Название" name="name">
          <Input />
        </Form.Item>
        <Form.Item<ServiceFormI> label="Услуги крупно" name="categoryId">
          <Select options={servicesCategories ?? []} />
        </Form.Item>
        <Button onClick={handleCreate} type="primary">
          Добавить
        </Button>
      </Form>
      <div className={styles.listWrapper}>
        <Typography.Title level={5}>Список услуг</Typography.Title>

        <List
          dataSource={services ?? []}
          locale={{ emptyText: "Нет добавленных услуг" }}
          pagination={{
            pageSize: 5,
            size: "small",
          }}
          loading={isLoading}
          renderItem={(item) => (
            <Card size="small" className={styles.card}>
              <Space direction="vertical" className={styles.cardContent}>
                <Typography.Text className={styles.itemName}>услуга: {item.name}</Typography.Text>
                <Typography.Text className={styles.itemCategory}>
                  услуга крупно: {findCategory(item.categoryId) ?? ""}
                </Typography.Text>
              </Space>
            </Card>
          )}
        />
      </div>
    </Modal>
  );
};

export default ServiceModal;
