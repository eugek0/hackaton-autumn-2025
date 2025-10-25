import ResetPasswordComponent from "@/components/Auth/ResetPassword/ResetPassword.component";
import { useForm } from "antd/es/form/Form";
import type { ResetPasswordFormI } from "./types";
import { useNavigate, useParams } from "react-router-dom";
import useModal from "antd/es/modal/useModal";
import { useResetPasswordMutation } from "../api";

const ResetPasswordContainer = () => {
  const [form] = useForm<ResetPasswordFormI>();
  const params = useParams();

  const navigate = useNavigate();
  const [modal] = useModal();

  const [resetPassword] = useResetPasswordMutation();

  const handleResetPassword = async () => {
    await form.validateFields();
    const values = form.getFieldsValue();

    if (values.confirmPassword !== values.password) {
      await modal.error({ title: "Ошибка!", content: "Пароли не совпадают" });
      return;
    }

    if (params.activationLink) {
      await resetPassword({ password: values.password, activation_link: params.activationLink });
      navigate("/auth/login");
    }
  };

  return <ResetPasswordComponent form={form} handleResetPassword={handleResetPassword} />;
};

export default ResetPasswordContainer;
