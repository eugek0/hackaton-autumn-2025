import type { RegistrationFormI } from "@/containers/Auth/registration/types";
import type { FormInstance } from "antd";

export interface RegistrationComponentProps {
    form: FormInstance<RegistrationFormI>
    handleRegistration: () => void
    isLoading: boolean
}