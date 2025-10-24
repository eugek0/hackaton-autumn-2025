import LoginContainer from "@/containers/Auth/Login/Login.container";
import RegistrationContainer from "@/containers/Auth/registration/Registration.container";
import { LOGIN_ROUTE, REGISTRATION_ROUTE } from "@/utils/routes";
import type { RouteObject } from "react-router-dom";

export const unAuthRoutes: RouteObject[] = [
    {
        path: REGISTRATION_ROUTE,
        element: <RegistrationContainer />
    },
    {
        path: LOGIN_ROUTE,
        element: <LoginContainer />
    }
];

export const authRoutes: RouteObject[] = [];
