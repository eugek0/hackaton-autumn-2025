import LoginComponent from "@/components/Login/Login.component";
import { useForm } from "antd/es/form/Form";
import type { LoginFormI } from "./types";

const LoginContainer = () => {
  const [form] = useForm<LoginFormI>();
  return <LoginComponent form={form} />;
};

export default LoginContainer;
