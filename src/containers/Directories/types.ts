export interface ModalProps {
  onClose: () => void;
  open: boolean;
}

export type GetDirectoryResponse = DirectoryRecord[];

export interface DirectoryRecord {
  id: string;
  name: string;
  user_create: number;
}

export interface CreateDirectoryRecordPayload {
  name: string;
  user_create: number;
}

export interface CreateDirectoryRecordOptions {
  url: string;
  body: CreateDirectoryRecordPayload;
}
