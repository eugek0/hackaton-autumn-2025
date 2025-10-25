import { Button, Flex, Form, Typography } from "antd";
import styles from "./styles.module.scss";
import { FloatingLabelInput } from "@/components/UI/FloatLabelInput";
import type { FC } from "react";
import type { ResetPasswordProps } from "./types";
import type { ResetPasswordFormI } from "@/containers/Auth/ResetPassword/types";
import AuthLeftPanel from "../AuthLeftPanel";
import Layout from "@/components/Layout/Layout";

const ResetPasswordComponent: FC<ResetPasswordProps> = ({ form, handleResetPassword }) => {
  return (
    <Layout>
      <Flex
        className={styles["container"]}
        vertical
        align="center"
        justify="center"
        style={{ height: "100%" }}
      >
        <AuthLeftPanel />
        <Form className={styles.form} form={form}>
          <Typography.Title style={{ textAlign: "center" }} level={3}>
            Смена пароля
          </Typography.Title>
          <Form.Item<ResetPasswordFormI> name="password">
            <FloatingLabelInput label="Пароль" type="password" />
          </Form.Item>
          <Form.Item<ResetPasswordFormI> name="confirmPassword">
            <FloatingLabelInput label="Подтверждение пароля" type="password" />
          </Form.Item>
          <Button onClick={handleResetPassword} type="primary">Сменить</Button>
        </Form>
      </Flex>
    </Layout>
  );
};

export default ResetPasswordComponent;
