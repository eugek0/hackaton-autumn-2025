import type { ResetPasswordFormI } from "@/containers/Auth/ResetPassword/types";
import type { FormInstance } from "antd";

export interface ResetPasswordProps {
    form: FormInstance<ResetPasswordFormI>
    handleResetPassword: () => void
    isLoading: boolean
}