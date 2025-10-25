import VerifyEmailComponent from "@/components/Auth/VerifyEmail/VerifyEmail.component";
import { useForm } from "antd/es/form/Form";
import type VerifyEmailFormI from "./types";
import { useVerifyEmailMutation } from "../api";
import { useParams } from "react-router-dom";

const VerifyEmailContainer = () => {
  const [form] = useForm<VerifyEmailFormI>();
  const params = useParams();

  const [verifyEmail] = useVerifyEmailMutation();

  const handleVerifyEmail = async () => {
    await form.validateFields();
    const values = form.getFieldsValue();

    if (params.activationLink) {
      verifyEmail({ code: values.code, activated_link: params.activationLink });
    }
  };

  return <VerifyEmailComponent form={form} handleVerifyEmail={handleVerifyEmail} />;
};

export default VerifyEmailContainer;
