import SendResetPasswordComponent from "@/components/Auth/SendResetPassword/SendResetPassword.component";
import { useForm } from "antd/es/form/Form";
import type { SendResetPasswordFormI } from "./types";

const SendResetPasswordContainer = () => {
  const [form] = useForm<SendResetPasswordFormI>();

  return <SendResetPasswordComponent form={form} />;
};

export default SendResetPasswordContainer;
