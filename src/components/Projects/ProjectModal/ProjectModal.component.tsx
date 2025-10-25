import type { FC } from "react";
import { Form, Input, Modal, Select } from "antd";
import type { ProjectModalFields, ProjectModalProps } from "./types";

export const ProjectModal: FC<ProjectModalProps> = ({ form, ...props }) => {
  return (
    <Modal {...props}>
      <Form form={form}>
        <Form.Item<ProjectModalFields> name="name" label="Проект">
          <Input />
        </Form.Item>
        <Form.Item<ProjectModalFields> name="description" label="Описание">
          <Input />
        </Form.Item>
        <Form.Item<ProjectModalFields> name="segment_id" label="Сегмент">
          <Select />
        </Form.Item>
        <Form.Item<ProjectModalFields> name="stage_id" label="Стадия">
          <Select />
        </Form.Item>
        <Form.Item<ProjectModalFields> name="manager_id" label="Менеджер">
          <Select />
        </Form.Item>
        <Form.Item<ProjectModalFields> name="service_id" label="Сервис">
          <Select />
        </Form.Item>
        <Form.Item<ProjectModalFields> name="payment_type_id" label="Тип оплаты">
          <Select />
        </Form.Item>
      </Form>
    </Modal>
  );
};
