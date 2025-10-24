import { Button, Flex, Form } from "antd";
import { FloatingLabelInput } from "../UI/FloatLabelInput";
import type { FC } from "react";
import type { RegistrationComponentProps } from "./types";
import type { RegistrationFormI } from "@/containers/Auth/registration/types";
import styles from './styles.module.scss'

const RegistrationComponent: FC<RegistrationComponentProps> = ({ form }) => {
  return (
    <Flex align="center" justify="center" style={{ height: "100vh" }}>
      <Form className={styles['form']} form={form}>
        <Flex vertical>
          <Form.Item<RegistrationFormI> name='email'>
            <FloatingLabelInput label="Почта"/>
          </Form.Item>
          <Form.Item<RegistrationFormI> name='password'>
            <FloatingLabelInput type="password" label="Пароль"/>
          </Form.Item>
          <Form.Item<RegistrationFormI> name='surname'>
            <FloatingLabelInput label="Фамилия"/>
          </Form.Item>
          <Form.Item<RegistrationFormI> name='name'>
            <FloatingLabelInput label="Имя"/>
          </Form.Item>
          <Button type="primary">
            Регистрация
          </Button>
        </Flex>
      </Form>
    </Flex>
  );
};

export default RegistrationComponent;
