import type { Notification } from "../types";
import { isNotificationStatus } from "./isNotificationStatus";

export const isNotification = (subject: unknown): subject is Notification =>
  subject !== null &&
  typeof subject === "object" &&
  "status" in subject &&
  isNotificationStatus(subject.status) &&
  "message" in subject &&
  typeof subject.message === "string";
