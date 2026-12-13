export type ComplaintStatus =
  | "submitted"
  | "ai_processing"
  | "blocked"
  | "under_review"
  | "need_more_information"
  | "approved"
  | "under_resolution"
  | "resolved"
  | "closed"
  | "rejected"
  | "reopened";

export type GeoPoint = {
  latitude: number;
  longitude: number;
};

export type InformationRequest = {
  id: string;
  message: string;
  requestedAt: string;
  reply?: string;
  repliedAt?: string;
};

export type Complaint = {
  id: string;
  description: string;
  status: ComplaintStatus;
  statusReason?: string;
  infoRequest?: InformationRequest;
  photos: string[];
  location: GeoPoint;
  createdAt: string;
  updatedAt: string;
};

export type ComplaintCategory =
  | "maintenance"
  | "security"
  | "cleaning"
  | "noise"
  | "electricity"
  | "plumbing"
  | "other";

export type NewComplaintInput = {
  description: string;
  photoUris: string[];
  location: GeoPoint;
  category?: ComplaintCategory;
};

// The resident's answer to the admin's question.
export type SendInfoInput = {
  reply: string;
  photoUris: string[];
};
