import type {
    Complaint,
    NewComplaintInput,
} from "@/domain/complaint";

import type { Notification } from "@/domain/notification";

import type {
    LoginInput,
    RegisterInput,
    Session,
} from "@/domain/session";

export interface CivicPulseApi {
  auth: {
    register(input: RegisterInput): Promise<Session>;
    login(input: LoginInput): Promise<Session>;
    logout(): Promise<void>;
  };

  complaints: {
    list(): Promise<Complaint[]>;
    get(id: string): Promise<Complaint>;
    create(input: NewComplaintInput): Promise<Complaint>;
    sendInfo(
      id: string,
      input: {
        reply: string;
        photoUris: string[];
      }
    ): Promise<Complaint>;
    confirmSolved(id: string): Promise<Complaint>;
    reopen(id: string, reason: string): Promise<Complaint>;
  };

  notifications: {
    list(): Promise<Notification[]>;
    markRead(id: string): Promise<void>;
  };
}