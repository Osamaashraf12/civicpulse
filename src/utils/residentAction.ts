import { features } from "@/config";
import type { ComplaintStatus } from "@/domain/complaint";
import { statusConfig, type ComplaintAction } from "@/domain/statusConfig";

// The action the resident can take in this mode. Real mode turns off what
// the backend cannot do, so the screen shows only the status message.
export function getResidentAction(status: ComplaintStatus): ComplaintAction {
  const { action } = statusConfig[status];

  if (action === "send_info" && !features.infoReply) {
    return "none";
  }

  if (action === "confirm_or_reopen" && !features.residentActions) {
    return "none";
  }

  return action;
}
