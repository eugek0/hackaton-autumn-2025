import DirectoriesComponent from "@/components/Directories/Directories.component";
import { useState } from "react";
import ServiceModal from "@/components/Directories/Modals/ServiceModal/ServiceModal";
import { DirectoryModal } from "@/components/Directories/Modals/DirectoryModal";
import StagesModal from "@/components/Directories/Modals/StagesModal/StagesModal";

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
    stages: <StagesModal />,
    services: <ServiceModal {...props} />,
    payment: <DirectoryModal {...props} title="Справочник типов оплаты" url="/payments" />,
    segment: <DirectoryModal {...props} title="Справочник сегментов" url="/segment" />,
    mark: <DirectoryModal {...props} title="Справочник оценок" url="/marks" />,
    indicators: <DirectoryModal {...props} title="Справочник индикаторов" url="/indicators" />,
    // TODO: Expenses делится на два
    expenses: <DirectoryModal {...props} title="Справочник затрат" url="/expenses" />,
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
