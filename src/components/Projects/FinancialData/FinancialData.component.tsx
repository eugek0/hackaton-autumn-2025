import { useEffect, useState, type FC } from "react";
import { Button, DatePicker, Flex, InputNumber, Select, Typography } from "antd";
import type { FinancialDataProps } from "./types";
import styles from "./styles.module.scss";
import {
  FINANCIAL_DATA_MONTHS,
  FINANCIAL_INITIAL_YEAR_CONSUMPTION,
  FINANCIAL_INITIAL_YEAR_INCOME,
} from "./constants";
import type { ProjectFinancesYears } from "@/containers/Projects/types";
import { DeleteFilled, PlusOutlined } from "@ant-design/icons";
import { Dayjs } from "dayjs";
import type { DatePickerProps } from "antd/lib";
import type { Nullable } from "@/core/generics";
import { omit } from "lodash";
import useModal from "antd/es/modal/useModal";
import type { Month } from "@/core/types";
import { useGetExpenseStatusQuery, useGetRevenueStatusQuery } from "@/containers/Directories/api";
import { PROJECT_SELECT_PROPS } from "../ProjectModal/constants";

const { Text } = Typography;

export const FinancialData: FC<FinancialDataProps> = ({
  onChange: foreignOnChange,
  value: foreignValue,
  className,
  mode,
  title,
}) => {
  const [value, setValue] = useState<ProjectFinancesYears>({});
  const [isEdit, setIsEdit] = useState<boolean>(false);
  const [disabled, setDisabled] = useState<boolean>(true);
  const [year, setYear] = useState<Nullable<Dayjs>>(null);
  const [modal, context] = useModal();

  const { data: revenueStatus } = useGetRevenueStatusQuery();
  const { data: expenseStatus } = useGetExpenseStatusQuery();
  const { data: expensesTypes } = useGetExpenseStatusQuery();

  const handleTriggerChange = (value: ProjectFinancesYears) => {
    foreignOnChange?.(value);
    setValue(value);
  };

  const handleChangeYear: DatePickerProps["onChange"] = (year) => {
    setYear(year);

    if (Object.keys(value).includes(year.format("YYYY"))) {
      setIsEdit(true);
      setDisabled(false);
    } else {
      setIsEdit(false);
      setDisabled(true);
    }
  };

  const handleAddYear = () => {
    if (!year) return;

    handleTriggerChange({
      ...value,
      [year?.format("YYYY")]:
        mode === "income" ? FINANCIAL_INITIAL_YEAR_INCOME : FINANCIAL_INITIAL_YEAR_CONSUMPTION,
    });
    setIsEdit(true);
    setDisabled(false);
  };

  const handleDeleteYear = async () => {
    if (!year) return;

    const result = await modal.confirm({
      title: "Внимание!",
      content: "Вы действительно хотите удалить этот год?",
    });

    if (!result) return;

    handleTriggerChange(omit(value, year.format("YYYY")));

    setDisabled(true);
    setIsEdit(false);
  };

  const handleChangeMonthInput = (
    month: Month,
    varKey: "sum" | "status" | "consumption_type" | "consumption_status",
    variable: unknown
  ) => {
    if (!year) return;

    const yearKey = year.format("YYYY");

    handleTriggerChange({
      ...value,
      [yearKey]: {
        ...value[yearKey],
        [month]: { ...value[yearKey][month], [varKey]: variable },
      },
    });
  };

  useEffect(() => {
    setValue(foreignValue ?? {});
  }, [foreignValue]);

  return (
    <>
      {context}
      <Flex className={className} gap={30} vertical>
        <Text className={styles["title"]}>{title}</Text>
        <Flex gap={15} vertical>
          <Flex gap={30} align="center">
            <Text>Год</Text>
            <Flex gap={5}>
              <DatePicker onChange={handleChangeYear} picker="year" allowClear={false} />
              {!isEdit && (
                <Button
                  onClick={handleAddYear}
                  icon={<PlusOutlined />}
                  disabled={!year}
                  type="primary"
                >
                  Добавить
                </Button>
              )}
              {isEdit && (
                <Button onClick={handleDeleteYear} icon={<DeleteFilled />} type="primary" danger />
              )}
            </Flex>
          </Flex>
          <Flex gap={15} vertical>
            <Flex align="center">
              <Text className={styles["label"]}>Месяц</Text>
              <Text className={styles["label"]}>Сумма</Text>
              <Text className={styles["select"]}>
                {mode === "income" ? "Статус" : "Вид затрат"}
              </Text>
              {mode === "consumption" && (
                <Text className={styles["select"]}>Статус отражения затрат</Text>
              )}
            </Flex>
            {FINANCIAL_DATA_MONTHS.map((month) => (
              <Flex gap={5} align="center" key={month.eng}>
                <Text className={styles["label"]}>{month.rus}</Text>
                <InputNumber
                  onChange={(value) => handleChangeMonthInput(month.eng, "sum", value)}
                  value={value[year?.format("YYYY") ?? ""]?.[month.eng]?.sum ?? null}
                  disabled={disabled}
                />
                <Select
                  {...PROJECT_SELECT_PROPS}
                  onChange={(value) =>
                    handleChangeMonthInput(
                      month.eng,
                      mode === "income" ? "status" : "consumption_type",
                      value
                    )
                  }
                  options={mode === "income" ? (revenueStatus ?? []) : (expensesTypes ?? [])}
                  value={
                    mode === "income"
                      ? (value[year?.format("YYYY") ?? ""]?.[month.eng]?.status ?? null)
                      : (value[year?.format("YYYY") ?? ""]?.[month.eng]?.consumption_type ?? null)
                  }
                  className={mode === "income" ? styles["select-big"] : styles["select"]}
                  disabled={disabled}
                />
                {mode === "consumption" && (
                  <Select
                    {...PROJECT_SELECT_PROPS}
                    className={styles["select"]}
                    options={expenseStatus}
                    onChange={(value) =>
                      handleChangeMonthInput(month.eng, "consumption_status", value)
                    }
                    value={
                      value[year?.format("YYYY") ?? ""]?.[month.eng]?.consumption_status ?? null
                    }
                    disabled={disabled}
                  />
                )}
              </Flex>
            ))}
          </Flex>
        </Flex>
      </Flex>
    </>
  );
};
