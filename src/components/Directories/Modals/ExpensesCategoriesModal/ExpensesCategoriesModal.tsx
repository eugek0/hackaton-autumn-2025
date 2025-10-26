import type { ModalProps } from "@/containers/Directories/types";
import { Button, Card, Form, Input, List, Modal, Select, Space, Typography } from "antd";
import { useForm } from "antd/lib/form/Form";
import { useEffect, type FC } from "react";
import {
  useCreateExpenseCategoriesMutation,
  useLazyGetAllExpenseCategoriesQuery,
  useLazyGetAllExpenseTypesQuery,
} from "../ServiceModal/api";
import { useAppSelector } from "@/core/hooks";
import { userSelector } from "@/containers/Auth/selectors";
import styles from "./style.module.scss";

interface ExpensesCategoriesForm {
  name: string;
  typeId: string;
}

const ExpensesCategoriesModal: FC<ModalProps> = ({ open, onClose }) => {
  const [form] = useForm<ExpensesCategoriesForm>();

  const [getAllExpenseTypes, { data: expenseTypes }] = useLazyGetAllExpenseTypesQuery();
  const [getAllExpenseCategories, { data: expenseCategories, isLoading }] =
    useLazyGetAllExpenseCategoriesQuery();
  const [createExpenseCategories] = useCreateExpenseCategoriesMutation();

  const user = useAppSelector(userSelector);

  const handleCreate = async () => {
    await form.validateFields();
    const values = form.getFieldsValue();

    if (user) {
      await createExpenseCategories({ name: values.name, user_create: user?.id, typeId: values.typeId });
      await getAllExpenseCategories();
      form.resetFields();
    }
  };

  useEffect(() => {
    getAllExpenseTypes();
    getAllExpenseCategories();
  }, []);

  const findType = (typeId: string) => {
    if (expenseTypes?.length) {
      return expenseTypes.find((item) => item.value === typeId)?.label;
    }
  };

  return (
    <Modal
      okButtonProps={{ hidden: true }}
      cancelText="Закрыть"
      title="Справочник статей затрат"
      open={open}
      onCancel={onClose}
    >
      <Form form={form}>
        <Form.Item<ExpensesCategoriesForm> name="name" label="Название">
          <Input />
        </Form.Item>
        <Form.Item<ExpensesCategoriesForm> name="typeId" label="Тип затрат">
          <Select options={expenseTypes ?? []} />
        </Form.Item>
        <Button onClick={handleCreate} type="primary">
          Добавить
        </Button>
      </Form>
      <div className={styles.listWrapper}>
        <Typography.Title level={5}>Список вероятностей</Typography.Title>

        <List
          dataSource={expenseCategories ?? []}
          locale={{ emptyText: "Нет добавленных категорий" }}
          pagination={{
            pageSize: 5,
            size: "small",
          }}
          loading={isLoading}
          renderItem={(item) => (
            <Card size="small" className={styles.card}>
              <Space direction="vertical" className={styles.cardContent}>
                <Typography.Text className={styles.itemName}>
                    Статья затрат: {item.name}
                </Typography.Text>
                <Typography.Text className={styles.itemCategory}>
                  Вид затрат: {findType(item.typeId)}
                </Typography.Text>
              </Space>
            </Card>
          )}
        />
      </div>
    </Modal>
  );
};

export default ExpensesCategoriesModal;
