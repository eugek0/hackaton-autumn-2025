import type { Nullable } from "../generics";

export type ModalMode = "add" | "edit";

export interface ModalState<R> {
  opened: boolean;
  mode: Nullable<ModalMode>;
  record: Nullable<R>;
}
