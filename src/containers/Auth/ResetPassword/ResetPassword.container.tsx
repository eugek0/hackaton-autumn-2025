import ResetPasswordComponent from "@/components/Auth/ResetPassword/ResetPassword.component";
import { useForm } from "antd/es/form/Form";
import type { ResetPasswordFormI } from "./types";
import { useNavigate } from "react-router-dom";


const ResetPasswordContainer = () => {
    const [form] = useForm<ResetPasswordFormI>()
    const navigate = useNavigate()

    

    const handleResetPassword = async () => {
        await form.validateFields()
        const values = form.getFieldsValue()


    }

    return (
        <ResetPasswordComponent form={form}/>
    )
}

export default ResetPasswordContainer;