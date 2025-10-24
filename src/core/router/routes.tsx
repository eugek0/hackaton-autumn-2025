import RegistrationContainer from "@/containers/Auth/registration/Registration.container";
import { PROJECTS_ROUTE, REGISTRATION_ROUTE } from "@/utils/routes";
import type { RouteObject } from "react-router-dom";

export const unAuthRoutes: RouteObject[] = [
  {
    path: REGISTRATION_ROUTE,
    element: <RegistrationContainer />,
  },
];

export const authRoutes: RouteObject[] = [
  {
    path: PROJECTS_ROUTE,
    element: <>aboba</>,
  },
];
