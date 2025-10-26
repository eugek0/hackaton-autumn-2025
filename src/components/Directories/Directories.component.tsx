import { Button, Splitter, Typography } from "antd";
import DirectoryCard from "./DirectoryCard/DirectoryCard";
import { directories } from "./contants";
import styles from "./styles.module.scss";
import { SettingOutlined } from "@ant-design/icons";
import type { FC } from "react";
import type { DirectoryComponentProps } from "./types";

const DirectoriesComponent: FC<DirectoryComponentProps> = ({ handelSetActiveModal }) => {
  return (
    <div className={styles.container}>
      {directories.map((item) => (
        <DirectoryCard key={item.title}>
          <Splitter style={{ width: "100%" }}>
            <Splitter.Panel defaultSize="90%" max="90%" min="90%" resizable={false}>
              <Typography.Title level={4}>{item.title}</Typography.Title>
            </Splitter.Panel>
            <Splitter.Panel
              className={styles["settings"]}
              defaultSize="10%"
              max="10%"
              min="10%"
              resizable={false}
            >
              <Button
                onClick={() => handelSetActiveModal(item.value)}
                icon={<SettingOutlined />}
                type="text"
              />
            </Splitter.Panel>
          </Splitter>
        </DirectoryCard>
      ))}
    </div>
  );
};

export default DirectoriesComponent;
