import ResetPasswordComponent from "@/components/Auth/ResetPassword/ResetPassword.component";
import { useForm } from "antd/es/form/Form";
import type { ResetPasswordFormI } from "./types";


const ResetPasswordContainer = () => {
    const [form] = useForm<ResetPasswordFormI>()

    return (
        <ResetPasswordComponent form={form}/>
    )
}

export default ResetPasswordContainer;