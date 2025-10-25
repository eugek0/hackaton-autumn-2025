import { Button, Flex, Form, Typography } from "antd";
import styles from "./styles.module.scss";
import { FloatingLabelInput } from "@/components/UI/FloatLabelInput";
import type { FC } from "react";
import type { ResetPasswordProps } from "./types";
import type { ResetPasswordFormI } from "@/containers/Auth/ResetPassword/types";
import AuthLeftPanel from "../AuthLeftPanel";

const ResetPasswordComponent: FC<ResetPasswordProps> = ({ form }) => {
  return (
    <Flex className={styles["container"]} align="center" justify="space-around">
      <AuthLeftPanel />
    <Flex vertical align="center" justify="center" style={{ height: "100vh" }}>
      <Form className={styles.form} form={form}>
        <Typography.Title style={{ textAlign: "center" }} level={3}>
            Смена пароля
        </Typography.Title>
        <Form.Item<ResetPasswordFormI> name="password">
          <FloatingLabelInput label="Пароль" />
        </Form.Item>
        <Form.Item<ResetPasswordFormI> name="confirmPassword">
          <FloatingLabelInput label="Подтверждение пароля" />
        </Form.Item>
        <Button type="primary">Сменить</Button>
      </Form>
    </Flex>
  </Flex>
  );
};

export default ResetPasswordComponent;
