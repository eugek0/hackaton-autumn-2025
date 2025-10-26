import { useState, type FC } from "react";
import { ProjectList } from "@/components/Projects/ProjectsList";
import { useGetProjectsQuery, useInsertProjectMutation } from "../api";
import type { ModalState } from "@/core/types";
import { MODAL_STATE } from "@/core/constants";
import { ProjectModal } from "@/components/Projects/ProjectModal";
import { useForm, useWatch } from "antd/es/form/Form";
import type { ProjectModalFields } from "@/components/Projects/ProjectModal/types";
import {
  useGetPaymentsQuery,
  useGetSegmentsQuery,
  useGetStagesQuery,
} from "@/containers/Directories/api";

export const ProjectsListContainer: FC = () => {
  const [modal, setModal] = useState<ModalState>(MODAL_STATE);

  const [form] = useForm<ProjectModalFields>();

  const accepted_for_forecast = useWatch("accepted_for_forecast", form);
  const industry_solution = useWatch("industry_solution", form);

  const { data: stages } = useGetStagesQuery();
  const { data: payments } = useGetPaymentsQuery();
  const { data: segments } = useGetSegmentsQuery();
  const {
    data: projects,
    isFetching: isProjectsFetching,
    refetch,
  } = useGetProjectsQuery({
    idp: undefined,
    name: undefined,
  });

  const [insertProject] = useInsertProjectMutation();

  const handleFinish = async () => {
    const values = await form.validateFields();

    await insertProject(values);
    refetch();
  };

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
        options={{
          segments: segments ?? [],
          payments: payments ?? [],
          stages: stages ?? [],
        }}
        hidden={{
          accepted_for_evaluation: !accepted_for_forecast,
          project_number: !industry_solution,
          industry_manager: !industry_solution,
        }}
        onOk={handleFinish}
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
