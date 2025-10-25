import type { FC } from "react";
import { ProjectList } from "@/components/Projects/ProjectsList";
import { useGetProjectsQuery } from "../api";

export const ProjectsListContainer: FC = () => {
  const { data: projects, isFetching: isProjectsFetching } = useGetProjectsQuery({
    idp: undefined,
    name: undefined,
  });

  return <ProjectList projects={projects?.result ?? []} loading={isProjectsFetching} />;
};
