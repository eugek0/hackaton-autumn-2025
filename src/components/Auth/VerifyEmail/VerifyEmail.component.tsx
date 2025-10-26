import { Button, Flex, Form, Input, InputNumber, Typography } from "antd";
import type { FC } from "react";
import styles from "./styles.module.scss";
import type { VerifyEmailComponentProps } from "./types";
import type VerifyEmailFormI from "@/containers/Auth/VerifyEmail/types";
import AuthLeftPanel from "../AuthLeftPanel";
import Layout from "@/components/Layout/Layout";

const VerifyEmailComponent: FC<VerifyEmailComponentProps> = ({
  form,
  handleVerifyEmail,
  isLoading,
}) => {
  return (
    <Layout>
      <Flex
        className={styles["container"]}
        align="center"
        justify="center"
        style={{ height: "100%" }}
      >
        <AuthLeftPanel />
        <Form className={styles.form} form={form}>
          <Typography.Title style={{ textAlign: "center" }} level={3}>
            Подтверждение почты
          </Typography.Title>
          <Form.Item<VerifyEmailFormI> name="code">
            <Flex align="center" justify="center">
              <InputNumber controls={false} />
            </Flex>
          </Form.Item>
          <Button loading={isLoading} onClick={handleVerifyEmail} type="primary">
            Отправить код
          </Button>
          <Flex justify="center" align="center"></Flex>
        </Form>
      </Flex>
    </Layout>
  );
};

export default VerifyEmailComponent;
