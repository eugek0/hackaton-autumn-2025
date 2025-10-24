import { createBrowserRouter, Navigate, RouterProvider, type RouteObject } from "react-router-dom";
import { isAuthenticatedSelector } from "@/containers/Auth/selectors";
import { authRoutes, unAuthRoutes } from "./routes";
import { useAppSelector } from "../hooks";
import App from "@/App";

const RouterWrapper = () => {
  const isAuth = useAppSelector(isAuthenticatedSelector);

  const routes: RouteObject[] = [
    {
      path: "/",
      element: <App />,
      children: isAuth ? authRoutes : unAuthRoutes,
    },
    {
      path: "*",
      element: <Navigate to="/auth/login" replace />,
    },
  ];

  const router = createBrowserRouter(routes);

  return <RouterProvider router={router} />;
};

export default RouterWrapper;
