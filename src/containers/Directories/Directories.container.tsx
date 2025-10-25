import DirectoriesComponent from "@/components/Directories/Directories.component";
import { useState } from "react";
import { modalsMap } from "./modalUtil";

const DirectoriesContainer = () => {
  const [activeModal, setActiveModal] = useState<string | null>(null);

  const handelSetActiveModal = (value: string) => {
    console.log(value)
    setActiveModal(value);
  };

  const handleCloseModal = () => {
    setActiveModal(null);
  };

  const ActiveModal = activeModal ? modalsMap[activeModal] : null;

  return (
    <>
      <DirectoriesComponent handelSetActiveModal={handelSetActiveModal} />;
      {ActiveModal && <ActiveModal onClose={handleCloseModal} open={!!activeModal}/>}
    </>
  );
};

export default DirectoriesContainer;
