import type { ModalProps } from "@/containers/Directories/types";
import { Button, Card, Form, InputNumber, List, Modal, Select, Space, Typography } from "antd";
import { useForm } from "antd/es/form/Form";
import { useEffect, type FC } from "react";
import {
  useCreateProbabilityMutation,
  useLazyGetAllProbabilityQuery,
  useLazyGetAllStagesQuery,
} from "../ServiceModal/api";
import styles from "./styles.module.scss";
import { useAppSelector } from "@/core/hooks";
import { userSelector } from "@/containers/Auth/selectors";

interface ProbabilityFormI {
  stageId: string;
  value: number;
}

const ProbabilityModal: FC<ModalProps> = ({ onClose, open }) => {
  const [form] = useForm<ProbabilityFormI>();
  const [getAllStages, { data: stages }] = useLazyGetAllStagesQuery();
  const [getAllProbability, { data: probability, isLoading }] = useLazyGetAllProbabilityQuery();
  const user = useAppSelector(userSelector);
  const [createProbability] = useCreateProbabilityMutation();

  useEffect(() => {
    getAllStages();
    getAllProbability();
  }, []);

  const handleCreate = async () => {
    await form.validateFields();
    const values = form.getFieldsValue();

    if (user) {
      await createProbability({
        value: values.value,
        user_create: user?.id,
        stageId: values.stageId,
      });
      await getAllProbability();
      form.resetFields();
    }
  };

  const findStage = (stageId: string) => {
    console.log(stages, stageId);
    if (stages?.length) {
      return stages.find((item) => item.value === stageId)?.label;
    }
  };
  return (
    <Modal
      okButtonProps={{ hidden: true }}
      cancelText="Закрыть"
      title="Вероятности"
      onCancel={onClose}
      open={open}
    >
      <Form form={form}>
        <Form.Item<ProbabilityFormI> name="value" label="Вероятность">
          <InputNumber min={10} max={100} step={10} />
        </Form.Item>
        <Form.Item<ProbabilityFormI> name="stageId" label="Этап">
          <Select options={stages ?? []} />
        </Form.Item>
        <Button onClick={handleCreate} type="primary">
          Добавить
        </Button>
      </Form>
      <div className={styles.listWrapper}>
        <Typography.Title level={5}>Список вероятностей</Typography.Title>

        <List
          dataSource={probability ?? []}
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
                  Вероятность: {item.value}
                </Typography.Text>
                <Typography.Text className={styles.itemCategory}>
                  Этап: {findStage(item.stageId)}
                </Typography.Text>
              </Space>
            </Card>
          )}
        />
      </div>
    </Modal>
  );
};

export default ProbabilityModal;
