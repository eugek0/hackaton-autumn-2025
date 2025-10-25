import LoginComponent from "@/components/Auth/Login/Login.component";
import { useForm } from "antd/es/form/Form";
import type { LoginFormI } from "./types";
import { useLoginMutation } from "../api";
import { useNavigate } from "react-router-dom";

const LoginContainer = () => {
  const [form] = useForm<LoginFormI>();
  const [login, {isLoading}] = useLoginMutation();

  const navigate = useNavigate();

  const handleLogin = async () => {
    await form.validateFields();
    const values = form.getFieldsValue();

    const { activated_link } = await login(values).unwrap();
    navigate(`/auth/verify-email/${activated_link}`);
  };

  return <LoginComponent form={form} handleLogin={handleLogin} isLoading={isLoading}/>;
};

export default LoginContainer;
