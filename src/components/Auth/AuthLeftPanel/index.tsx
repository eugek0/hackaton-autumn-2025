import { Flex, Typography } from "antd";
import type { FC } from "react";
import styles from "./styles.module.scss";
import logo from "/img/orig.jpg"

const AuthLeftPanel: FC = () => {
  return (
    <Flex className={styles["panel"]} vertical align="center" justify="center" gap={16}>
        <div className={styles["panel-text"]}>
            <div className={styles["logo"]}>
                <img src={logo} alt="Ростелеком" className={styles["logo-img"]} />
            </div>
            <div className={styles["title-text"]}>
                <Typography.Title level={1} className={styles["title"]}>
                    Аналитика Ростелекома
                </Typography.Title>
                <Typography.Text className={styles["subtitle"]}>
                    Приложение для управления проектами и прогнаотическо-аналитическим модулем
                </Typography.Text>
            </div>
      </div>
    </Flex>
  );
};

export default AuthLeftPanel;