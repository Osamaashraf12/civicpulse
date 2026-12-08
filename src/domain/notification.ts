import type { ComplaintStatus } from "@/domain/complaint";

export type Notification = {
  id: string;
  complaintId: string;
  title: string;
  message: string;
  status: ComplaintStatus;
  isRead: boolean;
  sentAt: string;
};