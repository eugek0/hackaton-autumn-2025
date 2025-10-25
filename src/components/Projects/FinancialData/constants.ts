import type { ProjectFinancesMonths } from "@/containers/Projects/types";
import type { ProjectMonth } from "./types";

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
