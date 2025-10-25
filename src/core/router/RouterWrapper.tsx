import { createBrowserRouter, Navigate, RouterProvider, type RouteObject } from "react-router-dom";
import { isAuthenticatedSelector } from "@/containers/Auth/selectors";
import { authRoutes, unAuthRoutes } from "./routes";
import { useAppSelector } from "../hooks";
import "@/core/styles/global.scss";
import "@/core/styles/normalize.scss";

const RouterWrapper = () => {
  const isAuth = useAppSelector(isAuthenticatedSelector);

  const baseRoutes: RouteObject[] = isAuth ? authRoutes : unAuthRoutes;

  const routes: RouteObject[] = [
    ...baseRoutes,
    {
      path: "*",
      element: isAuth ? <Navigate to="/" replace /> : <Navigate to="/auth/login" replace />,
    },
  ];

  const router = createBrowserRouter(routes);

  return <RouterProvider router={router} />;
};

export default RouterWrapper;
