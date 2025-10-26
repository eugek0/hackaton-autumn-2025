import type { FC } from "react";
import { Checkbox, DatePicker, Flex, Form, Input, InputNumber, Modal, Select, Tabs } from "antd";
import type { ProjectModalFields, ProjectModalProps } from "./types";
import { FinancialData } from "../FinancialData/FinancialData.component";
import styles from "./styles.module.scss";
import { REQUIRED_RULE } from "@/core/constants/form.constants";
import { FINANCIAL_RULE } from "../FinancialData/constants";
import { FORM_INITIAL_VALUES, PROJECT_SELECT_PROPS } from "./constants";
import dayjs from "dayjs";

export const ProjectModal: FC<ProjectModalProps> = ({ options, form, hidden, ...props }) => {
  return (
    <Modal width={1200} centered {...props}>
      <Form form={form} initialValues={FORM_INITIAL_VALUES}>
        <Tabs
          items={[
            {
              key: "general",
              label: "Основная информация",
              forceRender: true,
              children: (
                <Flex gap={10}>
                  <div>
                    <Form.Item<ProjectModalFields> rules={REQUIRED_RULE} name="name" label="Проект">
                      <Input />
                    </Form.Item>
                    <Form.Item<ProjectModalFields> name="description" label="Описание">
                      <Input />
                    </Form.Item>
                    <Form.Item<ProjectModalFields> rules={REQUIRED_RULE} name="inn" label="ИНН">
                      <Input />
                    </Form.Item>
                    <Form.Item<ProjectModalFields>
                      rules={REQUIRED_RULE}
                      name="segment_id"
                      label="Сегмент"
                    >
                      <Select {...PROJECT_SELECT_PROPS} options={options.segments} />
                    </Form.Item>
                    <Form.Item<ProjectModalFields>
                      rules={REQUIRED_RULE}
                      name="stage_id"
                      label="Стадия"
                    >
                      <Select {...PROJECT_SELECT_PROPS} options={options.stages} />
                    </Form.Item>
                    <Form.Item<ProjectModalFields> name="manager" label="Менеджер">
                      <Input />
                    </Form.Item>
                    {
                      // <Form.Item<ProjectModalFields> name="service_id" label="Сервис">
                      //   <Select />
                      // </Form.Item>
                    }
                    <Form.Item<ProjectModalFields> name="payment_type_id" label="Тип оплаты">
                      <Select {...PROJECT_SELECT_PROPS} options={options.payments} />
                    </Form.Item>
                    <Form.Item<ProjectModalFields>
                      name="implementation_probability"
                      label="Вероятность реализации"
                    >
                      <InputNumber />
                    </Form.Item>
                  </div>

                  <div>
                    <Form.Item<ProjectModalFields>
                      name="realization_year"
                      label="Год реализации"
                      getValueProps={(value) => ({ value: value && dayjs(Number(value)) })}
                      normalize={(value) => value && `${dayjs(value).valueOf()}`}
                    >
                      <DatePicker picker="year" />
                    </Form.Item>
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
                    {/** TODO: Если accepted_for_forecast */}
                    {!hidden.accepted_for_evaluation && (
                      <Form.Item<ProjectModalFields>
                        name="accepted_for_evaluation"
                        label="Принимаемый к оценке"
                      >
                        <Input />
                      </Form.Item>
                    )}
                    {!hidden.industry_manager && (
                      <Form.Item<ProjectModalFields>
                        name="industry_manager"
                        label="Отраслевой менеджер"
                      >
                        <Input />
                      </Form.Item>
                    )}
                    {!hidden.project_number && (
                      <Form.Item<ProjectModalFields> name="project_number" label="Номер проекта">
                        <Input />
                      </Form.Item>
                    )}
                  </div>

                  <div>
                    <Form.Item<ProjectModalFields>
                      name="current_status"
                      label="Текущий статус по проекту"
                    >
                      <Input />
                    </Form.Item>
                    <Form.Item<ProjectModalFields>
                      name="done_in_period"
                      label="Что сделано за период"
                    >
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
                    <Form.Item<ProjectModalFields>
                      rules={REQUIRED_RULE}
                      name="organization_name"
                      label="Имя организации"
                    >
                      <Input />
                    </Form.Item>
                  </div>
                </Flex>
              ),
            },
            {
              key: "financial",
              label: "Финансовая информация",
              forceRender: true,
              children: (
                <Flex gap={15}>
                  <Form.Item<ProjectModalFields>
                    rules={FINANCIAL_RULE}
                    name="project_finances_cost"
                    noStyle
                  >
                    <FinancialData
                      className={styles["financial-data"]}
                      mode="income"
                      title="Информация о выручке проекта"
                    />
                  </Form.Item>
                  <Form.Item<ProjectModalFields>
                    rules={FINANCIAL_RULE}
                    name="project_finances_revenue"
                    noStyle
                  >
                    <FinancialData
                      className={styles["financial-data"]}
                      mode="consumption"
                      title="Информация по затратам проекта"
                    />
                  </Form.Item>
                </Flex>
              ),
            },
          ]}
        />
      </Form>
    </Modal>
  );
};
