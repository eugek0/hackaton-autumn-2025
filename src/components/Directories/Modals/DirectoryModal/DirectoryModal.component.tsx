import { Button, Flex, Input, List, Modal, Typography } from "antd";
import { useState, type ChangeEventHandler, type FC } from "react";
import type { DirectoryModalProps } from "./types";
import { useAppSelector } from "@/core/hooks";
import {
  useCreateDirectoryRecordMutation,
  useGetDirectoryQuery,
} from "@/containers/Directories/api";

export const DirectoryModal: FC<DirectoryModalProps> = ({ url, ...props }) => {
  const [name, setName] = useState<string>("");

  const user_create = useAppSelector((state) => state.authSlice.profile?.id);

  const { data: records, isFetching, refetch } = useGetDirectoryQuery(url);
  const [createDirectoryRecord, { isLoading: isDirectoryRecordCreating }] =
    useCreateDirectoryRecordMutation();

  const handleChange: ChangeEventHandler<HTMLInputElement> = (event) => {
    setName(event.target.value);
  };

  const handleClickAdd = async () => {
    await createDirectoryRecord({
      url,
      body: {
        name,
        user_create: user_create ?? 1,
      },
    });
    setName("");
    refetch();
  };

  return (
    <Modal okButtonProps={{ hidden: true }} cancelText="Закрыть" {...props}>
      <Flex gap={10} vertical>
        <Input onChange={handleChange} value={name} />
        <Button
          onClick={handleClickAdd}
          type="primary"
          disabled={!name}
          loading={isDirectoryRecordCreating}
        >
          Добавить
        </Button>
      </Flex>
      <List
        loading={isFetching}
        dataSource={records ?? []}
        pagination={{
          pageSize: 5,
        }}
        renderItem={(item) => (
          <List.Item>
            <Typography.Text>{item.name}</Typography.Text>
          </List.Item>
        )}
      />
    </Modal>
  );
};
