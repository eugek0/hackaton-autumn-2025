export interface ModalProps {
  onClose: () => void;
  open: boolean;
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

