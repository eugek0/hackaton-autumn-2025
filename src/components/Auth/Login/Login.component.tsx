import { Button, Flex, Form, Typography } from "antd";
import type { FC } from "react";
import styles from "./styles.module.scss";
import { Link } from "react-router-dom";
import { REGISTRATION_ROUTE, SEND_REQUEST_TO_CHANGE_PASSWORD_ROUTE } from "@/utils/routes";
import type { LoginComponentProps } from "./types";
import type { LoginFormI } from "@/containers/Auth/Login/types";
import { FloatingLabelInput } from "../../UI/FloatLabelInput";

const LoginComponent: FC<LoginComponentProps> = ({ form, handleLogin }) => {
  return (
    <Flex align="center" justify="center" style={{ height: "100vh" }}>
      <Form className={styles["form"]} form={form}>
        <Flex vertical>
          <Typography.Title style={{ textAlign: "center" }} level={3}>
            Вход
          </Typography.Title>
          <Form.Item<LoginFormI> name="email">
            <FloatingLabelInput label="Почта" />
          </Form.Item>
          <Form.Item<LoginFormI> name="password">
            <FloatingLabelInput type="password" label="Пароль" />
          </Form.Item>
          <Button onClick={handleLogin} type="primary">Войти</Button>
          <Flex vertical align="center">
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
  );
};

export default LoginComponent;