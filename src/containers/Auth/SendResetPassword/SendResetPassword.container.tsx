import SendResetPasswordComponent from "@/components/Auth/SendResetPassword/SendResetPassword.component";
import { useForm } from "antd/es/form/Form";
import type { SendResetPasswordFormI } from "./types";
import { useSendRequestResetPasswordMutation } from "../api";

const SendResetPasswordContainer = () => {
  const [form] = useForm<SendResetPasswordFormI>();

  const [sendRequestResetPassword, {isLoading}] = useSendRequestResetPasswordMutation()

  const handleSendResetPassword = async () => {
    await form.validateFields()
    const values = form.getFieldsValue()

    sendRequestResetPassword(values)
  }

  return <SendResetPasswordComponent form={form} handleSendResetPassword={handleSendResetPassword} isLoading={isLoading} />;
};

export default SendResetPasswordContainer;
