import RegistrationComponent from "@/components/Auth/Registration/Registration.component";
import { useForm } from "antd/es/form/Form";
import type { RegistrationFormI } from "./types";
import { useRegisterMutation } from "../api";
import { useNavigate } from "react-router-dom";

const RegistrationContainer = () => {
  const [form] = useForm<RegistrationFormI>();
  const [register, {isLoading}] = useRegisterMutation();

  const navigate = useNavigate();

  const handleRegistration = async () => {
    await form.validateFields();
    const values = form.getFieldsValue();

    const { activated_link } = await register(values).unwrap();
    navigate(`/auth/verify-email/${activated_link}`);
  };

  return <RegistrationComponent form={form} handleRegistration={handleRegistration} isLoading={isLoading} />;
};

export default RegistrationContainer;
