import { Button, Flex, Form, Input, Typography } from "antd";
import type { FC } from "react";
import styles from "./styles.module.scss";
import type { VerifyEmailComponentProps } from "./types";
import type VerifyEmailFormI from "@/containers/Auth/VerifyEmail/types";

const VerifyEmailComponent: FC<VerifyEmailComponentProps> = ({ form, handleVerifyEmail }) => {
  return (
    <Flex vertical align="center" justify="center" style={{ height: "100vh" }}>
      <Form className={styles.form} form={form}>
        <Typography.Title style={{ textAlign: "center" }} level={3}>
          Подтверждение почты
        </Typography.Title>
        <Form.Item<VerifyEmailFormI> name="code">
          <Flex align="center" justify="center">
            <Input.OTP />
          </Flex>
        </Form.Item>
        <Button onClick={handleVerifyEmail} type="primary">Отправить письмо</Button>
        <Flex justify="center" align="center"></Flex>
      </Form>
    </Flex>
  );
};

export default VerifyEmailComponent;
