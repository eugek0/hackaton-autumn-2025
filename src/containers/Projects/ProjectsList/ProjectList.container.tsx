import { useEffect, useState, type FC } from "react";
import { ProjectList } from "@/components/Projects/ProjectsList";
import {
  useDeleteProjectMutation,
  useGetProjectsQuery,
  useInsertProjectMutation,
  useUpdateProjectMutation,
} from "../api";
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
import type { Project } from "../types";
import useModal from "antd/es/modal/useModal";

export const ProjectsListContainer: FC = () => {
  const [modal, setModal] = useState<ModalState<Project>>(MODAL_STATE);

  const [form] = useForm<ProjectModalFields>();
  const [antModal, context] = useModal();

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
  const [updateProject] = useUpdateProjectMutation();
  const [deleteProject] = useDeleteProjectMutation();

  const handleAddProject = async () => {
    const values = await form.validateFields();

    await insertProject(values);
    handleCloseModal();
    refetch();
  };

  const handleEditProject = async () => {
    const values = await form.validateFields();

    await updateProject({ ...modal.record, ...values });
    handleCloseModal();
    refetch();
  };

  const handleCloseModal = () => {
    form.resetFields();
    setModal(MODAL_STATE);
  };

  const handleDeleteProject = async (record: Project) => {
    const result = await antModal.confirm({
      title: "Внимание!",
      content: "Вы действительно хотите удалить проект?",
    });

    if (!result) return;

    await deleteProject({ idp: record.idp });
    refetch();
  };

  const handleClickAdd = () => {
    setModal({
      opened: true,
      record: null,
      mode: "add",
    });
  };

  const handleClickEdit = (record: Project) => {
    setModal({
      opened: true,
      mode: "edit",
      record,
    });
  };

  useEffect(() => {
    if (modal.record) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      form.setFieldsValue(modal.record as any);
    }
  }, [modal.record]);

  return (
    <>
      {context}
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
        onOk={modal.mode === "add" ? handleAddProject : handleEditProject}
        open={modal.opened}
        form={form}
      />
      <ProjectList
        onDeleteClick={handleDeleteProject}
        onEditClick={handleClickEdit}
        onAddClick={handleClickAdd}
        projects={projects?.result ?? []}
        loading={isProjectsFetching}
      />
    </>
  );
};
