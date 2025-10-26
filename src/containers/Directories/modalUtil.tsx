import ExpensesModal from "@/components/Directories/Modals/Expenses/ExpensesModal";
import ExpensesStatusModal from "@/components/Directories/Modals/ExpensesStatusModal/ExpensesStatusModal";
import IndicatorsModal from "@/components/Directories/Modals/IndicatorsModal/IndicatorsModal";
import MarkModal from "@/components/Directories/Modals/MarkModal/MarkModal";
import PaymentModal from "@/components/Directories/Modals/PaymentModal/PaymentModal";
import RevenueStatusModal from "@/components/Directories/Modals/RevenueStatusModal/RevenueStatusModal";
import SegmentModal from "@/components/Directories/Modals/SegmentModal/SegmentModal";
import ServiceModal from "@/components/Directories/Modals/ServiceModal/ServiceModal";
import StagesModal from "@/components/Directories/Modals/StagesModal/StagesModal";
import type { FC } from "react";
import type { ModalProps } from "./types";
import ServiceCategoryModal from "@/components/Directories/Modals/ServiceCategoryModal/ServiceCategoryModal";
import ProbabilityModal from "@/components/Directories/Modals/ProbabilityModal/ProbabilityModal";
import ExpensesCategoriesModal from "@/components/Directories/Modals/ExpensesCategoriesModal/ExpensesCategoriesModal";

export const modalsMap: Record<string, FC<ModalProps>> = {
  services: ServiceModal,
  payment: PaymentModal,
  segment: SegmentModal,
  mark: MarkModal,
  indicators: IndicatorsModal,
  stages: StagesModal,
  expenses: ExpensesModal,
  revenueStatus: RevenueStatusModal,
  expensesStatus: ExpensesStatusModal,
  servicesCategory: ServiceCategoryModal,
  probability: ProbabilityModal,
  expensesCategories: ExpensesCategoriesModal 
};
