import type { Nullable } from "../generics";

export type ModalMode = "add" | "edit";

export interface ModalState {
  opened: boolean;
  mode: Nullable<ModalMode>;
}
