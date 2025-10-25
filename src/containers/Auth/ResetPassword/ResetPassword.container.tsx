import ResetPasswordComponent from "@/components/Auth/ResetPassword/ResetPassword.component";
import { useForm } from "antd/es/form/Form";
import type { ResetPasswordFormI } from "./types";
import { useNavigate, useParams } from "react-router-dom";
import { useResetPasswordMutation } from "../api";
import useNotification from "antd/es/notification/useNotification";

const ResetPasswordContainer = () => {
  const [form] = useForm<ResetPasswordFormI>();
  const params = useParams();

  const navigate = useNavigate();
  const [notification, context] = useNotification();

  const [resetPassword] = useResetPasswordMutation();

  const handleResetPassword = async () => {
    await form.validateFields();
    const values = form.getFieldsValue();

    if (values.confirmPassword !== values.password) {
      notification.error({ message: "Ошибка!", description: "Пароли не совпадают" });
      return;
    }

    if (params.token) {
      await resetPassword({ password: values.password, activation_link: params.token });
      navigate("/auth/login");
    }
  };

  return (
    <>
      {context}
      <ResetPasswordComponent form={form} handleResetPassword={handleResetPassword} />
    </>
  );
};

export default ResetPasswordContainer;
