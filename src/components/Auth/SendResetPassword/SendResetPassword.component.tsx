import { FloatingLabelInput } from "@/components/UI/FloatLabelInput";
import { Button, Flex, Form, Typography } from "antd";
import type { FC } from "react";
import type { ResetPasswordProps } from "./types";
import type { SendResetPasswordFormI } from "@/containers/Auth/SendResetPassword/types";
import styles from "./styles.module.scss";
import { Link } from "react-router-dom";
import { LOGIN_ROUTE } from "@/utils/routes";
import AuthLeftPanel from "../AuthLeftPanel";
import Layout from "@/components/Layout/Layout";

const SendResetPasswordComponent: FC<ResetPasswordProps> = ({ form, handleSendResetPassword, isLoading }) => {
  return (
    <Layout>
      <Flex className={styles['container']} align="center" justify="center" style={{ height: "100%" }}>
        <AuthLeftPanel />
        <Form className={styles.form} form={form}>
          <Typography.Title style={{ textAlign: "center" }} level={3}>
            Восстановление пароля
          </Typography.Title>
          <Form.Item<SendResetPasswordFormI> name="email">
            <FloatingLabelInput label="Почта" />
          </Form.Item>
          <Button loading={isLoading} onClick={handleSendResetPassword} type="primary">Отправить письмо</Button>
          <Flex justify="center" align="center">
            <Link to={LOGIN_ROUTE} className={styles["link"]}>
              Войти
            </Link>
          </Flex>
        </Form>
      </Flex>
    </Layout>
  );
};

export default SendResetPasswordComponent;
