import ExpensesModal from "@/components/Directories/Modals/Expenses/ExpensesModal";
import ExpensesStatusModal from "@/components/Directories/Modals/ExpensesStatusModal/ExpensesStatusModal";
import IndicatorsModal from "@/components/Directories/Modals/IndicatorsModal/IndicatorsModal";
import MarkModal from "@/components/Directories/Modals/MarkModal/MarkModal";
import RevenueStatusModal from "@/components/Directories/Modals/RevenueStatusModal/RevenueStatusModal";
import SegmentModal from "@/components/Directories/Modals/SegmentModal/SegmentModal";
import ServiceModal from "@/components/Directories/Modals/ServiceModal/ServiceModal";
import StagesModal from "@/components/Directories/Modals/StagesModal/StagesModal";
import ServiceCategoryModal from "@/components/Directories/Modals/ServiceCategoryModal/ServiceCategoryModal";
import { DirectoryModal } from "@/components/Directories/Modals/DirectoryModal";
import ProbabilityModal from "@/components/Directories/Modals/ProbabilityModal/ProbabilityModal";
import ExpensesCategoriesModal from "@/components/Directories/Modals/ExpensesCategoriesModal/ExpensesCategoriesModal";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const modalsMap: Record<string, any> = {
  services: ServiceModal,
  payment: DirectoryModal,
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
