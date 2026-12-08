import type { ComplaintStatus } from "@/domain/complaint";

// Allowed status color set names
export type StatusColorSet =
  | "info"
  | "warning"
  | "success"
  | "danger"
  | "reopened"
  | "approved"
  | "resolved"
  | "neutral"
  | "closed";

// Allowed resident actions
export type ComplaintAction =
  | "send_info"
  | "confirm_or_reopen"
  | "send_new_complaint"
  | "none";


// Configuration structure
export type StatusConfig = { 
  label: string;
  colorSet: StatusColorSet; 
  message: string; 
  title?: string; 
  action: ComplaintAction 
}

// 11 complaint statuses
export const statusConfig: Record<ComplaintStatus, StatusConfig> = {
  submitted: {
    label: "Submitted",
    colorSet: "neutral",
    message: "Your complaint was sent.",
    action: "none",
  },

  ai_processing: {
    label: "AI Processing",
    colorSet: "info",
    message: "Your complaint is being checked. This can take a while.",
    title: "Being checked",
    action: "none",
  },

  blocked: {
    label: "Blocked",
    colorSet: "danger",
    message: "This complaint was not accepted.",
    action: "send_new_complaint",
  },

  under_review: {
    label: "Under Review",
    colorSet: "info",
    message: "The admin is reviewing your complaint.",
    action: "none",
  },

  need_more_information: {
    label: "Need More Information",
    colorSet: "warning",
    message: "The admin's question",
    action: "send_info",
  },

  approved: {
    label: "Approved",
    colorSet: "approved",
    message: "The admin accepted your complaint.",
    action: "none",
  },

  under_resolution: {
    label: "Under Resolution",
    colorSet: "resolved",
    message: "The admin is following up on your complaint.",
    action: "none",
  },

  resolved: {
    label: "Resolved",
    colorSet: "success",
    message: "Marked as solved. Is the problem fixed?",
    action: "confirm_or_reopen",
  },

  closed: {
    label: "Closed",
    colorSet: "closed",
    message: "This complaint is closed.",
    action: "none",
  },

  rejected: {
    label: "Rejected",
    colorSet: "danger",
    message: "This complaint was rejected.",
    action: "none",
  },

  reopened: {
    label: "Reopened",
    colorSet: "reopened",
    message: "This complaint was reopened.",
    action: "none",
  },
};