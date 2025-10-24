import type { NotificationStatus } from "../types";

export const isNotificationStatus = (subject: unknown): subject is NotificationStatus =>
  typeof subject === "number" && [0, 1, 2, 3].includes(subject);
