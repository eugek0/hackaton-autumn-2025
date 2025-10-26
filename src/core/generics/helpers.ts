export type Nullable<T> = T | null;

export type NullableRecord<T> = {
  [K in keyof T]: T[K] | null;
};
