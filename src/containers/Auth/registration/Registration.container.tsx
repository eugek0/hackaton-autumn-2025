import RegistrationComponent from "@/components/Auth/Registration/Registration.component"
import { useForm } from "antd/es/form/Form";
import type { RegistrationFormI } from "./types";


const RegistrationContainer = () => {
    const [form] = useForm<RegistrationFormI>()

    return (
        <RegistrationComponent form={form}/>
    )
}

export default RegistrationContainer;