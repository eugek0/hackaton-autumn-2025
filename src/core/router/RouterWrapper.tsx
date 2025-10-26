// src/core/router/RouterWrapper.tsx
import { createBrowserRouter, Navigate, RouterProvider, type RouteObject } from "react-router-dom";
import { isAuthenticatedSelector } from "@/containers/Auth/selectors";
import { authRoutes, unAuthRoutes } from "./routes";
import { useAppSelector } from "../hooks";
import "@/core/styles/global.scss";
import "@/core/styles/normalize.scss";
import { useEffect } from "react";
import { useLazyGetProfileQuery } from "@/containers/Auth/api";
import { Flex, Spin } from "antd";

const RouterWrapper = () => {
  const isAuth = useAppSelector(isAuthenticatedSelector);
  const authState = useAppSelector(state => state.auth); // ✅ было state.authSlice

  const [getProfile] = useLazyGetProfileQuery();

  useEffect(() => {
    getProfile();
  }, []);

  if (authState?.isProfileFetching) {
    return <Flex align="center" justify="center" style={{height: '100vh'}}>
      <Spin />
    </Flex>;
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
