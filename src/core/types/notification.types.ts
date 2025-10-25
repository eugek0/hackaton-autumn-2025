export type NotificationStatus =
  | 0 // Успех без уведомления
  | 1 // Ошибка
  | 2 // Успех с уведомлением
  | 3; // Предупреждение

export interface Notification {
  status: NotificationStatus;
  message: string;
}
