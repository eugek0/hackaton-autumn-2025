import type { ModalProps } from "antd";

export interface DirectoryComponentProps {
  handelSetActiveModal: (value: string) => void;
}

export interface ActiveModalProps extends Omit<ModalProps, "onCancel"> {
  onClose: () => void;
}

