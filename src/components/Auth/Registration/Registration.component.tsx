import { Button, Flex, Form, Typography } from "antd";
import { FloatingLabelInput } from "../../UI/FloatLabelInput";
import type { FC } from "react";
import type { RegistrationFormI } from "@/containers/Auth/registration/types";
import styles from "./styles.module.scss";
import { Link } from "react-router-dom";
import { LOGIN_ROUTE } from "@/utils/routes";
import type { RegistrationComponentProps } from "./types";
import Layout from "@/components/Layout/Layout";
import AuthLeftPanel from "../AuthLeftPanel";

const RegistrationComponent: FC<RegistrationComponentProps> = ({ form, handleRegistration, isLoading }) => {
  return (
    <Layout>
      <Flex
        className={styles["container"]}
        align="center"
        justify="center"
        style={{ height: "100%" }}
      >
        <AuthLeftPanel />
        <Form className={styles["form"]} form={form}>
          <Flex vertical>
            <Typography.Title style={{ textAlign: "center" }} level={3}>
              Регистрация
            </Typography.Title>
            <Form.Item<RegistrationFormI> name="email">
              <FloatingLabelInput label="Почта" />
            </Form.Item>
            <Form.Item<RegistrationFormI> name="password">
              <FloatingLabelInput type="password" label="Пароль" />
            </Form.Item>
            <Form.Item<RegistrationFormI> name="lastname">
              <FloatingLabelInput label="Фамилия" />
            </Form.Item>
            <Form.Item<RegistrationFormI> name="name">
              <FloatingLabelInput label="Имя" />
            </Form.Item>
            <Button loading={isLoading} onClick={handleRegistration} type="primary">
              Зарегистрироваться
            </Button>
            <Flex align="center" justify="center">
              <Link to={LOGIN_ROUTE} className={styles["link"]}>
                Уже есть аккаунт?
              </Link>
            </Flex>
          </Flex>
        </Form>
      </Flex>
    </Layout>
  );
};

export default RegistrationComponent;
