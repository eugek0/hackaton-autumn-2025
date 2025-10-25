import type { ModalProps } from "antd";

export interface DirectoryModalProps extends ModalProps {
  url: string;
}

export type GetDirectoryResponse = DirectoryRecord[];

export interface DirectoryRecord {
  name: string;
}

export interface CreateDirectoryRecordPayload {
  name: string;
  user_create: number;
}

export interface CreateDirectoryRecordOptions {
  url: string;
  body: CreateDirectoryRecordPayload;
}
