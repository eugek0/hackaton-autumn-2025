import DirectoriesComponent from "@/components/Directories/Directories.component";
import { useState } from "react";
import ServiceModal from "@/components/Directories/Modals/ServiceModal/ServiceModal";
import { DirectoryModal } from "@/components/Directories/Modals/DirectoryModal";
import ExpensesCategoriesModal from "@/components/Directories/Modals/ExpensesCategoriesModal/ExpensesCategoriesModal";
import ProbabilityModal from "@/components/Directories/Modals/ProbabilityModal/ProbabilityModal";

const DirectoriesContainer = () => {
  const [activeModal, setActiveModal] = useState<string | null>(null);

  const handelSetActiveModal = (value: string) => {
    setActiveModal(value);
  };

  const handleCloseModal = () => {
    setActiveModal(null);
  };

  const props = {
    onClose: handleCloseModal,
    onCancel: handleCloseModal,
    open: !!activeModal,
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const modalsMap: Record<string, any> = {
    stages: <DirectoryModal {...props} title="Справочник этапов" url="/stage" />,
    services: <ServiceModal {...props} />,
    payment: <DirectoryModal {...props} title="Справочник типов оплаты" url="/payments" />,
    segment: <DirectoryModal {...props} title="Справочник сегментов" url="/segment" />,
    mark: <DirectoryModal {...props} title="Справочник оценок" url="/marks" />,
    indicators: <DirectoryModal {...props} title="Справочник индикаторов" url="/indicators" />,
    expensesCategories: <ExpensesCategoriesModal {...props} />,
    expensesTypes: (
      <DirectoryModal {...props} title="Справочник видов затрат" url="/expense-type" />
    ),
    "revenue-status": (
      <DirectoryModal
        {...props}
        title="Справочник статуса исчисления выручки"
        url="/revenue-status"
      />
    ),
    "expenses-status": (
      <DirectoryModal
        {...props}
        title="Справочник статуса отражения затрат"
        url="/expense-status"
      />
    ),
    servicesCategory: (
      <DirectoryModal {...props} title="Справочник услуг крупно" url="/service-category" />
    ),
    probability: <ProbabilityModal {...props} />,
  };

  const ActiveModal = activeModal ? modalsMap[activeModal] : null;

  return (
    <>
      <DirectoriesComponent handelSetActiveModal={handelSetActiveModal} />
      {ActiveModal}
    </>
  );
};

export default DirectoriesContainer;
