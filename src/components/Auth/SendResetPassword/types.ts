import type { SendResetPasswordFormI } from "@/containers/Auth/SendResetPassword/types";
import type { FormInstance } from "antd";

export interface ResetPasswordProps {
    form: FormInstance<SendResetPasswordFormI>
    handleSendResetPassword: () => void
    isLoading: boolean
}