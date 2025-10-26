import { Button, Flex, Input, List, Modal, Typography } from "antd";
import { useState, type ChangeEventHandler, type FC } from "react";
import type { ActiveModalProps } from "../../types";
import { useCreatePaymentMutation, useGetPaymentQuery } from "../ServiceCategoryModal/api";

const PaymentModal: FC<ActiveModalProps> = ({ onClose, ...props }) => {
  const { data: payment, isFetching } = useGetPaymentQuery();
  const [createPaymentMutation] = useCreatePaymentMutation();

  const [name, setName] = useState<string>("");

  const handleChange: ChangeEventHandler<HTMLInputElement> = (event) => {
    setName(event.target.value);
  };

  return (
    <Modal onCancel={onClose} title="Справочник типов платежей" {...props}>
      <Flex gap={5} vertical>
        <Input onChange={handleChange} value={name} />
        <Button type="primary">Добавить</Button>
      </Flex>
      <List
        loading={isFetching}
        dataSource={payment ?? []}
        pagination={{
          pageSize: 5,
        }}
        renderItem={(item) => <Typography.Text>{item.name}</Typography.Text>}
      />
    </Modal>
  );
};

export default PaymentModal;
