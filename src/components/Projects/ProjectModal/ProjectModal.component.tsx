import type { FC } from "react";
import { Checkbox, DatePicker, Flex, Form, Input, InputNumber, Modal, Select } from "antd";
import type { ProjectModalFields, ProjectModalProps } from "./types";

export const ProjectModal: FC<ProjectModalProps> = ({ form, ...props }) => {
  return (
    <Modal width={1200} {...props}>
      <Form form={form}>
        <Flex gap={10}>
          <div>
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
            <Form.Item<ProjectModalFields>
              name="implementation_probability"
              label="Вероятность реализации"
            >
              <InputNumber />
            </Form.Item>
            <Form.Item<ProjectModalFields> name="realization_year" label="Год реализации">
              <DatePicker picker="year" />
            </Form.Item>
          </div>

          <div>
            <Form.Item<ProjectModalFields>
              name="industry_solution"
              label="Отраслевое решение"
              valuePropName="checked"
            >
              <Checkbox />
            </Form.Item>
            <Form.Item<ProjectModalFields>
              name="accepted_for_forecast"
              label="Принимаемый к прогнозу"
              valuePropName="checked"
            >
              <Checkbox />
            </Form.Item>
            <Form.Item<ProjectModalFields>
              name="implemented_through_dzo"
              label="Реализация через ДЗО"
              valuePropName="checked"
            >
              <Checkbox />
            </Form.Item>
            <Form.Item<ProjectModalFields>
              name="requires_management_control"
              label="Требуется контроль статуса на уровне руководства"
              valuePropName="checked"
            >
              <Checkbox />
            </Form.Item>
            <Form.Item<ProjectModalFields>
              name="accepted_for_evaluation"
              label="Принимаемый к оценке"
              valuePropName="checked"
            >
              <Checkbox />
            </Form.Item>
            {/** TODO: Если accepted_for_forecast */}
            <Form.Item<ProjectModalFields>
              name="accepted_for_evaluation"
              label="Принимаемый к оценке"
            >
              <Input />
            </Form.Item>
            <Form.Item<ProjectModalFields> name="industry_manager_id" label="Отраслевой менеджер">
              <Input />
            </Form.Item>
            <Form.Item<ProjectModalFields> name="project_number" label="Номер проекта">
              <Input />
            </Form.Item>
            <Form.Item<ProjectModalFields> name="current_status" label="Текущий статус по проекту">
              <Input />
            </Form.Item>
          </div>

          <div>
            <Form.Item<ProjectModalFields> name="done_in_period" label="Что сделано за период">
              <Input />
            </Form.Item>
            <Form.Item<ProjectModalFields>
              name="plans_next_period"
              label="Планы на следующий период"
            >
              <Input />
            </Form.Item>
            {/** TODO: Не понятно что за хуйня */}
            <Form.Item<ProjectModalFields> name="system_comment" label="Комментарий">
              <Input />
            </Form.Item>
          </div>
        </Flex>
        <Form.Item<ProjectModalFields>
          name="project_finances_cost"
          label="Информация по выручке проекта"
        >
          {/** TODO: Сделать хуйню */}
        </Form.Item>
        <Form.Item<ProjectModalFields>
          name="project_finances_revenue"
          label="Информация по затратам проекта"
        >
          {/** TODO: Сделать хуйню */}
        </Form.Item>
      </Form>
    </Modal>
  );
};
