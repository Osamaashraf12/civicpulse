import { API_URL } from "@/config";
import type {
  Complaint,
  ComplaintCategory,
  NewComplaintInput,
  ComplaintStatus,
} from "@/domain/complaint";
import { ApiError } from "@/domain/errors";
import type { Notification } from "@/domain/notification";

import type { ComplaintDto, FollowupDto } from "@/api/http/dto";
import { SERVER_MESSAGE } from "@/api/http/httpErrors";
import {
  mapBackendStatus,
  notifiableBackendStatus,
} from "@/api/http/statusMap";

const DEFAULT_CREATE_CATEGORY: ComplaintCategory = "other";
const CREATE_PRIORITY = "medium";
const TITLE_MAX_LENGTH = 80;
const EXCERPT_LENGTH = 60;
const NO_REASON_MESSAGE = "No additional reason provided.";

const TIMESTAMP_PATTERN =
  /^(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2})(?:\.(\d+))?(Z|[+-]\d{2}:\d{2})?$/i;
const INTERNAL_FOLLOWUP = /^\s*admin override:/i;
const INTERNAL_TAGS = /\[(?:dept|orig_priority):[^\]]*\]/gi;

// Hermes-safe timestamps: at most 3 fraction digits, and "Z" when there is
// no zone. An offset is never rewritten.
export function normalizeTimestamp(value: string): string {
  const match = TIMESTAMP_PATTERN.exec(value.trim());

  if (match === null) {
    return value;
  }

  const [, base = "", fraction, zone] = match;
  const millis = fraction !== undefined ? `.${fraction.slice(0, 3)}` : "";

  return `${base}${millis}${zone ?? "Z"}`;
}

function toCoordinate(value: string | number): number {
  if (typeof value === "string" && value.trim() === "") {
    return Number.NaN;
  }

  return Number(value);
}

function toPhotoUrl(url: string): string {
  if (/^https?:\/\//i.test(url)) {
    return url;
  }

  return `${API_URL}${url.startsWith("/") ? "" : "/"}${url}`;
}

export function mapComplaint(
  dto: ComplaintDto,
  statusReason?: string
): Complaint {
  const latitude = toCoordinate(dto.latitude);
  const longitude = toCoordinate(dto.longitude);

  if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) {
    throw new ApiError("server", SERVER_MESSAGE);
  }

  const complaint: Complaint = {
    id: dto.id,
    description: dto.description,
    status: mapBackendStatus(dto.status),
    photos: (dto.media ?? []).map((item) => toPhotoUrl(item.media_url)),
    location: { latitude, longitude },
    createdAt: normalizeTimestamp(dto.created_at),
    updatedAt: normalizeTimestamp(dto.updated_at),
  };

  if (statusReason !== undefined) {
    complaint.statusReason = statusReason;
  }

  return complaint;
}

function cleanFollowup(message: string): string {
  return message
    .replace(INTERNAL_TAGS, "")
    .replace(/[ \t]{2,}/g, " ")
    .trim();
}

// The newest followup that is not an internal admin entry. Internal tags
// are removed from its text.
export function rejectionReason(
  followups: readonly FollowupDto[]
): string | undefined {
  const visible = followups
    .filter((item) => !INTERNAL_FOLLOWUP.test(item.message))
    .map((item) => ({
      time: Date.parse(normalizeTimestamp(item.created_at)) || 0,
      text: cleanFollowup(item.message),
    }))
    .filter((item) => item.text.length > 0);

  visible.sort((a, b) => b.time - a.time);

  return visible[0]?.text;
}

// First non-empty line, spaces collapsed, cut at a word boundary.
export function deriveTitle(description: string): string {
  const line =
    description
      .split(/\r?\n/)
      .map((part) => part.replace(/\s+/g, " ").trim())
      .find((part) => part.length > 0) ?? "";

  if (line.length <= TITLE_MAX_LENGTH) {
    return line;
  }

  let cut = line.slice(0, TITLE_MAX_LENGTH);

  if (line.charAt(TITLE_MAX_LENGTH) !== " ") {
    const lastSpace = cut.lastIndexOf(" ");

    if (lastSpace > 0) {
      cut = cut.slice(0, lastSpace);
    }
  }

  return `${cut.trimEnd()}…`;
}

// The text fields of POST /complaints. Photos are added as file parts.
export function toCreateFields(
  input: NewComplaintInput
): Record<string, string> {
  return {
    title: deriveTitle(input.description),
    description: input.description.trim(),
    category: input.category ?? DEFAULT_CREATE_CATEGORY,
    priority: CREATE_PRIORITY,
    latitude: input.location.latitude.toFixed(7),
    longitude: input.location.longitude.toFixed(7),
  };
}

type NotificationText = {
  title: string;
  message: (quoted: string, reason: string) => string;
};

const NOTIFICATION_TEXTS = new Map<ComplaintStatus, NotificationText>([
  [
    "under_resolution",
    {
      title: "Complaint Accepted",
      message: (quoted) => `${quoted} is now under resolution.`,
    },
  ],
  [
    "resolved",
    {
      title: "Complaint Resolved",
      message: (quoted) => `${quoted} has been marked as resolved.`,
    },
  ],
  [
    "rejected",
    {
      title: "Complaint Rejected",
      message: (quoted, reason) => `${quoted} was rejected: ${reason}`,
    },
  ],
]);

function notificationFor(complaint: Complaint): Notification | null {
  const backendStatus = notifiableBackendStatus(complaint.status);
  const text = NOTIFICATION_TEXTS.get(complaint.status);

  if (backendStatus === undefined || text === undefined) {
    return null;
  }

  const quoted = `Your complaint "${complaint.description.slice(
    0,
    EXCERPT_LENGTH
  )}"`;

  return {
    id: `${complaint.id}:${backendStatus}`,
    complaintId: complaint.id,
    title: text.title,
    message: text.message(quoted, complaint.statusReason ?? NO_REASON_MESSAGE),
    status: complaint.status,
    isRead: true,
    sentAt: complaint.updatedAt,
  };
}

// The backend has no notifications. At most one per complaint, newest first.
export function notificationsFromComplaints(
  complaints: readonly Complaint[]
): Notification[] {
  const notifications: Notification[] = [];

  for (const complaint of complaints) {
    const notification = notificationFor(complaint);

    if (notification !== null) {
      notifications.push(notification);
    }
  }

  return notifications.sort(
    (a, b) => (Date.parse(b.sentAt) || 0) - (Date.parse(a.sentAt) || 0)
  );
}
