import VerifyEmailComponent from "@/components/Auth/VerifyEmail/VerifyEmail.component"
import { useForm } from "antd/es/form/Form"
import type VerifyEmailFormI from "./types"


const VerifyEmailContainer = () => {
    const [form] = useForm<VerifyEmailFormI>()

    return (
        <VerifyEmailComponent form={form}/>
    )
}

export default VerifyEmailContainer