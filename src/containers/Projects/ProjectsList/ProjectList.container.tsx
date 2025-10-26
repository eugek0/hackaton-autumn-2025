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
import { useLazyGetGantaDataQuery } from "@/components/Dashboard/dashboardApi";
import { Modal } from "antd";
import Chart from "react-google-charts";

// Функция для преобразования данных в формат Gantt
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const transformToGanttData = (gantaDiag: any[]) => {
  if (!gantaDiag || !Array.isArray(gantaDiag) || gantaDiag.length === 0) {
    return [];
  }

  // Базовый заголовок для Gantt chart
  const headers = [
    { type: "string", label: "Task ID" },
    { type: "string", label: "Task Name" },
    { type: "date", label: "Start Date" },
    { type: "date", label: "End Date" },
    { type: "number", label: "Duration" },
    { type: "number", label: "Percent Complete" },
    { type: "string", label: "Dependencies" },
  ];

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const data: any = [headers];

  // Преобразуем массив этапов в данные для Gantt
  gantaDiag.forEach((stage, index) => {
    // Пропускаем элементы без статуса
    if (!stage.status) return;

    // Рассчитываем процент завершения на основе суммы
    const percentComplete = stage.sum ? Math.min(Math.round((stage.sum / 1000) * 100), 100) : 0;

    // Создаем понятное название для задачи
    const monthNames: { [key: string]: string } = {
      january: "Январь",
      february: "Февраль",
      march: "Март",
      april: "Апрель",
      may: "Май",
      june: "Июнь",
      july: "Июль",
      august: "Август",
      september: "Сентябрь",
      october: "Октябрь",
      november: "Ноябрь",
      december: "Декабрь",
    };

    const monthName = monthNames[stage.month] || stage.month;
    const year = new Date(stage.date_start).getFullYear();

    data.push([
      `task_${index}`, // Task ID (string)
      `${monthName} ${year}`, // Task Name (string)
      new Date(stage.date_start), // Start Date (date)
      new Date(stage.date_end), // End Date (date)
      null, // Duration (автоматически рассчитывается)
      percentComplete, // Percent Complete
      null, // Dependencies (string) - может быть null
    ]);
  });

  // Если нет активных этапов, возвращаем только заголовки
  return data.length > 1 ? data : [];
};

export const ProjectsListContainer: FC = () => {
  const [modal, setModal] = useState<ModalState<Project>>(MODAL_STATE);
  const [isGanntModalOpen, setIsGanntModalOpen] = useState<boolean>(false);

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

  const [getGantaData, { data: ganttData, isLoading: isGanttLoading }] = useLazyGetGantaDataQuery();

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

  const handleOpenGannt = async (idp: string) => {
    setIsGanntModalOpen(true);
    await getGantaData({ idp });
  };

  const handleCloseGannt = () => {
    setIsGanntModalOpen(false);
  };

  // Преобразуем данные для диаграммы Ганта
  const transformedGanttData = transformToGanttData(ganttData?.ganta_diag || []);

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
        handleOpenGannt={handleOpenGannt}
      />
      <Modal
        open={isGanntModalOpen}
        onCancel={handleCloseGannt}
        okButtonProps={{ hidden: true }}
        cancelText="Закрыть"
        title="Диаграмма Ганта"
        width={800}
      >
        <div>
          {isGanttLoading ? (
            <div style={{ textAlign: "center", padding: "20px" }}>Загрузка данных...</div>
          ) : transformedGanttData.length > 1 ? (
            <Chart
              chartType="Gantt"
              width="100%"
              height="400px"
              data={transformedGanttData}
              options={{
                gantt: {
                  trackHeight: 42,
                  barHeight: 34,
                  barCornerRadius: 6,
                  criticalPathEnabled: true,
                  criticalPathStyle: { stroke: "#EF4444", strokeWidth: 3 },
                  arrow: { color: "#7700FF", width: 2 },
                  labelStyle: { fontSize: 11 },
                  innerGridTrack: { fill: "#f9f9fb" },
                  innerGridDarkTrack: { fill: "#f1f1f1" },
                },
              }}
            />
          ) : (
            <div style={{ textAlign: "center", padding: "20px" }}>
              Нет данных для отображения диаграммы Ганта
            </div>
          )}
        </div>
      </Modal>
    </>
  );
};

