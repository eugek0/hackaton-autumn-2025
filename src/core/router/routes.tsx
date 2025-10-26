// src/router/routes.tsx
import { Projects } from "@/components/Projects";
import LoginContainer from "@/containers/Auth/Login/Login.container";
import RegistrationContainer from "@/containers/Auth/registration/Registration.container";
import ResetPasswordContainer from "@/containers/Auth/ResetPassword/ResetPassword.container";
import SendResetPasswordContainer from "@/containers/Auth/SendResetPassword/SendResetPassword.container";
import VerifyEmailContainer from "@/containers/Auth/VerifyEmail/VerifyEmail.container";
import Layout from "@/components/Layout/Layout";
import Dashboard from "@/components/Dashboard/Dashboard";
import {
  LOGIN_ROUTE,
  PROJECTS_ROUTE,
  REGISTRATION_ROUTE,
  RESET_PASSWORD_ROUTE,
  SEND_REQUEST_TO_CHANGE_PASSWORD_ROUTE,
  VERIFY_EMAIL_ROUTE,
} from "@/utils/routes";
import type { RouteObject } from "react-router-dom";

export const unAuthRoutes: RouteObject[] = [
  {
    path: REGISTRATION_ROUTE,
    element: <RegistrationContainer />,
  },
  {
    path: LOGIN_ROUTE,
    element: <LoginContainer />,
  },
  {
    path: SEND_REQUEST_TO_CHANGE_PASSWORD_ROUTE,
    element: <SendResetPasswordContainer />,
  },
  {
    path: RESET_PASSWORD_ROUTE,
    element: <ResetPasswordContainer />,
  },
  {
    path: VERIFY_EMAIL_ROUTE,
    element: <VerifyEmailContainer />,
  },
];

export const authRoutes: RouteObject[] = [
  {
    path: "/",
    element: <Layout><Dashboard /></Layout>,
  },
  {
    path: "/dashboard",
    element: <Layout><Dashboard /></Layout>,
  },
  {
    path: "/analytics",
    element: <Layout><div>Аналитика</div></Layout>,
  },
  {
    path: "/profile",
    element: <Layout><div>Профиль</div></Layout>,
  },
  {
    path: PROJECTS_ROUTE,
    element: <Layout><Projects /></Layout>,
  },
];