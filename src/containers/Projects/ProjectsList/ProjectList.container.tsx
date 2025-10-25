import { useEffect, useState, type FC } from "react";
import { ProjectList } from "@/components/Projects/ProjectsList";
import { useGetProjectsQuery } from "../api";
import type { ModalState } from "@/core/types";
import { MODAL_STATE } from "@/core/constants";
import { ProjectModal } from "@/components/Projects/ProjectModal";
import { useForm, useWatch } from "antd/es/form/Form";

export const ProjectsListContainer: FC = () => {
  const [modal, setModal] = useState<ModalState>(MODAL_STATE);

  const [form] = useForm();

  const accepted_for_forecast = useWatch("accepted_for_forecast", form);
  const industry_solution = useWatch("industry_solution", form);

  const values = useWatch([], form);

  useEffect(() => {
    console.log(values);
  }, [values]);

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

  return (
    <>
      <ProjectModal
        onCancel={handleCloseModal}
        hidden={{
          accepted_for_evaluation: !accepted_for_forecast,
          project_number: !industry_solution,
          industry_manager_id: !industry_solution,
        }}
        open={modal.opened}
        form={form}
      />
      <ProjectList
        onAddClick={handleClickAdd}
        projects={projects?.result ?? []}
        loading={isProjectsFetching}
      />
    </>
  );
};
