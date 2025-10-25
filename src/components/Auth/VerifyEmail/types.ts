import type VerifyEmailFormI from "@/containers/Auth/VerifyEmail/types";
import type { FormInstance } from "antd";

export interface VerifyEmailComponentProps {
    form: FormInstance<VerifyEmailFormI>
    handleVerifyEmail: () => void
    isLoading: boolean
}