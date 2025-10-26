import type { LoginFormI } from "@/containers/Auth/Login/types";
import type { FormInstance } from "antd";

export interface LoginComponentProps {
    form: FormInstance<LoginFormI>
    handleLogin: () => void
    isLoading: boolean
}