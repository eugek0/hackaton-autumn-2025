import VerifyEmailComponent from "@/components/Auth/VerifyEmail/VerifyEmail.component";
import { useForm } from "antd/es/form/Form";
import type VerifyEmailFormI from "./types";
import { useLazyGetProfileQuery, useVerifyEmailMutation } from "../api";
import { useParams } from "react-router-dom";

const VerifyEmailContainer = () => {
  const [form] = useForm<VerifyEmailFormI>();
  const params = useParams();

  const [verifyEmail, {isLoading}] = useVerifyEmailMutation();
  const [getProfile] = useLazyGetProfileQuery()

  const handleVerifyEmail = async () => {
    await form.validateFields();
    const values = form.getFieldsValue();

    if (params.activationLink) {
      await verifyEmail({ code: String(values.code), activated_link: params.activationLink }).unwrap();
      getProfile()
    }
  };

  return <VerifyEmailComponent form={form} handleVerifyEmail={handleVerifyEmail} isLoading={isLoading} />;
};

export default VerifyEmailContainer;
