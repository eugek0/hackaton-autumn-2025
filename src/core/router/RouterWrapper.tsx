// src/core/router/RouterWrapper.tsx
import { createBrowserRouter, Navigate, RouterProvider, type RouteObject } from "react-router-dom";
import { isAuthenticatedSelector } from "@/containers/Auth/selectors";
import { authRoutes, unAuthRoutes } from "./routes";
import { useAppSelector } from "../hooks";
import "@/core/styles/global.scss";
import "@/core/styles/normalize.scss";

const RouterWrapper = () => {
  const isAuth = useAppSelector(isAuthenticatedSelector);
  const authState = useAppSelector(state => state.authSlice);

  console.log('=== ROUTER DEBUG ===');
  console.log('Is authenticated:', isAuth);
  console.log('Profile:', authState.profile);
  console.log('==================');

  // Если состояние еще загружается, показываем заглушку
  if (authState.isProfileFetching) {
    return <div>Загрузка...</div>;
  }

  const baseRoutes: RouteObject[] = isAuth ? authRoutes : unAuthRoutes;

  const routes: RouteObject[] = [
    ...baseRoutes,
    {
      path: "*",
      element: <Navigate to={isAuth ? "/dashboard" : "/auth/login"} replace />,
    },
  ];

  const router = createBrowserRouter(routes);

  return <RouterProvider router={router} />;
};

export default RouterWrapper;