import { useEffect, useState, type FC } from "react";
import { ProjectList } from "@/components/Projects/ProjectsList";
import { useGetProjectsQuery } from "../api";
import type { ModalState } from "@/core/types";
import { MODAL_STATE } from "@/core/constants";
import { ProjectModal } from "@/components/Projects/ProjectModal";
import { useForm } from "antd/es/form/Form";

export const ProjectsListContainer: FC = () => {
  const [modal, setModal] = useState<ModalState>(MODAL_STATE);

  const [form] = useForm();

  const { data: projects, isFetching: isProjectsFetching } = useGetProjectsQuery({
    idp: undefined,
    name: undefined,
  });

  const handleCloseModal = () => {
    setModal(MODAL_STATE);
  };

  const handleClickAdd = () => {
    setModal({
      opened: true,
      mode: "add",
    });
  };

  useEffect(() => {
    console.log(modal);
  }, [modal]);

  return (
    <>
      <ProjectModal onCancel={handleCloseModal} open={modal.opened} form={form} />
      <ProjectList
        onAddClick={handleClickAdd}
        projects={projects?.result ?? []}
        loading={isProjectsFetching}
      />
    </>
  );
};
