import type { ProjectFinancesMonths } from "@/containers/Projects/types";
import type { ProjectMonth } from "./types";
import type { Rule } from "antd/es/form";
import { isEmpty } from "lodash";

export const FINANCIAL_DATA_MONTHS: ProjectMonth[] = [
  { rus: "Январь", eng: "january" },
  { rus: "Февраль", eng: "februaly" },
  { rus: "Март", eng: "march" },
  { rus: "Апрель", eng: "april" },
  { rus: "Май", eng: "may" },
  { rus: "Июнь", eng: "june" },
  { rus: "Июль", eng: "jule" },
  { rus: "Август", eng: "august" },
  { rus: "Сентябрь", eng: "september" },
  { rus: "Октябрь", eng: "october" },
  { rus: "Ноябрь", eng: "november" },
  { rus: "Декабрь", eng: "december" },
];

export const FINANCIAL_INITIAL_YEAR_INCOME = FINANCIAL_DATA_MONTHS.reduce(
  (accumulator, month) => ({
    ...accumulator,
    [month.eng]: { sum: null, status: null },
  }),
  {}
) as ProjectFinancesMonths;

export const FINANCIAL_INITIAL_YEAR_CONSUMPTION = FINANCIAL_DATA_MONTHS.reduce(
  (accumulator, month) => ({
    ...accumulator,
    [month.eng]: { sum: null, consumption_type: null, consumption_status: null },
  }),
  {}
) as ProjectFinancesMonths;

export const FINANCIAL_RULE: [Rule] = [
  {
    required: true,
    message: "Обязательное поле",
    validateTrigger: "onFinish",
    validator: (_, value) => {
      if (
        isEmpty(value) ||
        Object.values(value).every(
          (month) =>
            typeof month === "object" &&
            month !== null &&
            Object.values(month).every(
              (financial) =>
                typeof financial === "object" &&
                financial !== null &&
                Object.values(financial).every((input) => !input)
            )
        )
      )
        return Promise.reject();

      return Promise.resolve();
    },
  },
];
