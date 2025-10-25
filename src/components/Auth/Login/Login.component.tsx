import { Button, Flex, Form, Typography } from "antd";
import type { FC } from "react";
import styles from "./styles.module.scss";
import { Link } from "react-router-dom";
import { REGISTRATION_ROUTE, SEND_REQUEST_TO_CHANGE_PASSWORD_ROUTE } from "@/utils/routes";
import type { LoginComponentProps } from "./types";
import type { LoginFormI } from "@/containers/Auth/Login/types";
import { FloatingLabelInput } from "../../UI/FloatLabelInput";
import AuthLeftPanel from "../AuthLeftPanel";
import Layout from "@/components/Layout/Layout";

const LoginComponent: FC<LoginComponentProps> = ({ form, handleLogin, isLoading }) => {
  return (
    <Layout>
      <Flex className={styles['container']} align="center" justify="center" style={{ height: "100%" }}>
        <AuthLeftPanel />
        <Form className={styles["form"]} form={form}>
          <Flex vertical gap={20}>
            <Typography.Title level={3} style={{ textAlign: "center", margin: 0 }}>
              Вход
            </Typography.Title>

            <Form.Item<LoginFormI> name="email">
              <FloatingLabelInput label="Почта" />
            </Form.Item>

            <Form.Item<LoginFormI> name="password">
              <FloatingLabelInput type="password" label="Пароль" />
            </Form.Item>

            <Button loading={isLoading} onClick={handleLogin} type="primary" size="large">
              Войти
            </Button>

            <Flex vertical align="center" gap={8} className={styles["text-link"]}>
              <Link to={REGISTRATION_ROUTE} className={styles["link"]}>
                Нет аккаунта? Зарегистрируйтесь
              </Link>
              <Link to={SEND_REQUEST_TO_CHANGE_PASSWORD_ROUTE} className={styles["link"]}>
                Забыли пароль?
              </Link>
            </Flex>
          </Flex>
        </Form>
      </Flex>
    </Layout>
  );
};

export default LoginComponent;
