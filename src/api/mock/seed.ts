import type { Complaint } from "@/domain/complaint";
import type { Notification } from "@/domain/notification";
import type { SessionUser } from "@/domain/session";

// The one account that exists before anyone registers. It owns all seed data.
export const seedUser: SessionUser = {
  id: "u-01",
  name: "Mariam Hassan",
  email: "mariam@example.com",
};

// Mock only, not a real credential.
export const seedPassword = "compound123";

export const seedComplaints: Complaint[] = [
  // Submitted
  {
    id: "c-07",
    description: "Gate 1 barrier arm is stuck in the open position",
    status: "submitted",
    photos: [
      "https://picsum.photos/seed/gate-barrier/600/400",
    ],
    location: {
      latitude: 30.031,
      longitude: 31.471,
    },
    createdAt: "2026-12-05T08:15:00+02:00",
    updatedAt: "2026-12-05T08:15:00+02:00",
  },

  // AI Processing
  {
    id: "c-01",
    description: "Street light is out next to Gate 2",
    status: "ai_processing",
    photos: [
      "https://picsum.photos/seed/street-light-1/600/400",
      "https://picsum.photos/seed/street-light-2/600/400",
    ],
    location: {
      latitude: 30.0287,
      longitude: 31.4689,
    },
    createdAt: "2026-12-04T10:32:00+02:00",
    updatedAt: "2026-12-04T10:32:00+02:00",
  },

  // Under Review
  {
    id: "c-02",
    description: "Water leaking from the ceiling of the Building 4 garage",
    status: "under_review",
    photos: [
      "https://picsum.photos/seed/garage-leak-1/600/400",
      "https://picsum.photos/seed/garage-leak-2/600/400",
    ],
    location: {
      latitude: 30.0325,
      longitude: 31.4731,
    },
    createdAt: "2026-12-02T09:10:00+02:00",
    updatedAt: "2026-12-02T11:20:00+02:00",
  },

  // Need More Information
  {
    id: "c-03",
    description: "Broken bench near the children’s playground",
    status: "need_more_information",
    infoRequest: {
      id: "ir-01",
      message:
        "Which side of the playground is it on? Please add a closer photo.",
      requestedAt: "2026-12-01T15:05:00+02:00",
    },
    photos: [
      "https://picsum.photos/seed/playground-bench/600/400",
    ],
    location: {
      latitude: 30.0298,
      longitude: 31.4695,
    },
    createdAt: "2026-12-01T14:40:00+02:00",
    updatedAt: "2026-12-01T15:05:00+02:00",
  },

  // Approved
  {
    id: "c-08",
    description:
      "Water pressure is very low on the 5th floor of Building 3",
    status: "approved",
    photos: [
      "https://picsum.photos/seed/water-pressure/600/400",
    ],
    location: {
      latitude: 30.0342,
      longitude: 31.475,
    },
    createdAt: "2026-11-30T09:20:00+02:00",
    updatedAt: "2026-12-01T10:00:00+02:00",
  },

  // Under Review, no pictures
  {
    id: "c-13",
    description: "Broken tiles on the walkway in front of Building 1",
    status: "under_review",
    photos: [],
    location: {
      latitude: 30.0312,
      longitude: 31.4712,
    },
    createdAt: "2026-11-29T11:15:00+02:00",
    updatedAt: "2026-11-29T13:40:00+02:00",
  },

  // Under Resolution
  {
    id: "c-09",
    description: "The elevator in Building 2 stops between floors",
    status: "under_resolution",
    photos: [],
    location: {
      latitude: 30.0279,
      longitude: 31.4722,
    },
    createdAt: "2026-11-28T13:05:00+02:00",
    updatedAt: "2026-11-30T12:30:00+02:00",
  },

  // Resolved
  {
    id: "c-04",
    description: "Garbage not collected behind Block C for three days",
    status: "resolved",
    photos: [
      "https://picsum.photos/seed/blockc-garbage/600/400",
    ],
    location: {
      latitude: 30.0307,
      longitude: 31.4668,
    },
    createdAt: "2026-11-25T08:30:00+02:00",
    updatedAt: "2026-12-03T18:15:00+02:00",
  },

  // Rejected
  {
    id: "c-05",
    description: "Please repaint the inside of my apartment",
    status: "rejected",
    statusReason:
      "Work inside private apartments is not covered.",
    photos: [
      "https://picsum.photos/seed/apartment-paint/600/400",
    ],
    location: {
      latitude: 30.0331,
      longitude: 31.4703,
    },
    createdAt: "2026-11-17T09:58:00+02:00",
    updatedAt: "2026-11-17T10:02:00+02:00",
  },

  // Rejected, no reason given
  {
    id: "c-12",
    description: "Please repaint my balcony railing",
    status: "rejected",
    photos: [
      "https://picsum.photos/seed/balcony-railing/600/400",
    ],
    location: {
      latitude: 30.0334,
      longitude: 31.4699,
    },
    createdAt: "2026-11-15T12:20:00+02:00",
    updatedAt: "2026-11-16T09:05:00+02:00",
  },

  // Blocked
  {
    id: "c-06",
    description: "Hello, just testing",
    status: "blocked",
    statusReason:
      "The text does not describe a problem in the compound.",
    photos: [],
    location: {
      latitude: 30.0268,
      longitude: 31.4679,
    },
    createdAt: "2026-11-12T16:46:00+02:00",
    updatedAt: "2026-11-12T16:48:00+02:00",
  },

  // Closed
  {
    id: "c-10",
    description: "Lights in the Block A stairwell flicker",
    status: "closed",
    photos: [
      "https://picsum.photos/seed/blocka-lights/600/400",
    ],
    location: {
      latitude: 30.035,
      longitude: 31.4682,
    },
    createdAt: "2026-11-10T18:00:00+02:00",
    updatedAt: "2026-11-14T09:45:00+02:00",
  },

  // Reopened
  {
    id: "c-11",
    description: "Trash bins at the Block D entrance are overflowing",
    status: "reopened",
    photos: [
      "https://picsum.photos/seed/blockd-trash/600/400",
    ],
    location: {
      latitude: 30.0281,
      longitude: 31.474,
    },
    createdAt: "2026-11-05T07:50:00+02:00",
    updatedAt: "2026-11-09T16:10:00+02:00",
  },
];

export const seedNotifications: Notification[] = [
  {
    id: "n-01",
    complaintId: "c-04",
    title: "Status changed to Resolved",
    message:
      "“Garbage not collected behind Block C for three days” was marked as solved. Is the problem fixed?",
    status: "resolved",
    isRead: false,
    sentAt: "2026-12-03T18:15:00+02:00",
  },

  {
    id: "n-02",
    complaintId: "c-02",
    title: "Status changed to Under Review",
    message:
      "The admin is reviewing “Water leaking from the ceiling of the Building 4 garage”.",
    status: "under_review",
    isRead: true,
    sentAt: "2026-12-02T11:20:00+02:00",
  },

  {
    id: "n-03",
    complaintId: "c-03",
    title: "More information needed",
    message:
      "The admin has a question about “Broken bench near the children’s playground”.",
    status: "need_more_information",
    isRead: false,
    sentAt: "2026-12-01T15:05:00+02:00",
  },

  {
    id: "n-04",
    complaintId: "c-05",
    title: "Complaint rejected",
    message:
      "“Please repaint the inside of my apartment”. Work inside private apartments is not covered.",
    status: "rejected",
    isRead: true,
    sentAt: "2026-11-17T10:02:00+02:00",
  },

  {
    id: "n-05",
    complaintId: "c-06",
    title: "Complaint not accepted",
    message:
      "“Hello, just testing”. The text does not describe a problem in the compound.",
    status: "blocked",
    isRead: true,
    sentAt: "2026-11-12T16:48:00+02:00",
  },
];
