import type { ProjectFinancesYears } from "@/containers/Projects/types";
import type { Month } from "@/core/types";

export type FinancialDataMode = "income" | "consumption";

export interface ProjectMonth {
  rus: string;
  eng: Month;
}

export interface FinancialDataProps {
  value?: ProjectFinancesYears;
  onChange?: (value: ProjectFinancesYears) => void;
  title: string;
  mode: FinancialDataMode;
  className?: string;
}
