import { CREATE_TIMEOUT_MS } from "@/config";
import type { NewComplaintInput } from "@/domain/complaint";
import { ApiError } from "@/domain/errors";
import { DESCRIPTION_REQUIRED_MESSAGE } from "@/domain/newComplaintSchema";
import type { CivicPulseApi } from "@/api/contract";

import { request } from "@/api/http/client";
import { complaintSchema, parseDto } from "@/api/http/dto";
import { endpoints } from "@/api/http/endpoints";
import { hydrateComplaints, loadComplaint } from "@/api/http/hydrate";
import { mapComplaint, toCreateFields } from "@/api/http/mappers";

const UNAVAILABLE_MESSAGE = "This is not available yet.";

function buildForm(input: NewComplaintInput): FormData {
  const form = new FormData();

  for (const [key, value] of Object.entries(toCreateFields(input))) {
    form.append(key, value);
  }

  input.photoUris.forEach((uri, index) => {
    // React Native turns this object into a file part. The DOM typings only
    // know Blob, so the cast is needed. The server checks the real type from
    // the bytes.
    const file = { uri, name: `photo-${index + 1}.jpg`, type: "image/jpeg" };

    form.append("media", file as unknown as Blob);
  });

  return form;
}

// The backend does not support this. Nothing is sent.
function unavailable(): Promise<never> {
  return Promise.reject(new ApiError("unknown", UNAVAILABLE_MESSAGE));
}

export const httpComplaints: CivicPulseApi["complaints"] = {
  async list() {
    const complaints = await hydrateComplaints();

    return complaints.map((item) => ({ ...item }));
  },

  async get(id) {
    return loadComplaint(id);
  },

  async create(input) {
    const description = input.description.trim();

    if (description.length === 0) {
      throw new ApiError("validation", DESCRIPTION_REQUIRED_MESSAGE, {
        description: DESCRIPTION_REQUIRED_MESSAGE,
      });
    }

    const body = await request(endpoints.complaints, {
      method: "POST",
      form: () => buildForm({ ...input, description }),
      timeoutMs: CREATE_TIMEOUT_MS,
    });

    return mapComplaint(parseDto(complaintSchema, body));
  },

  sendInfo: unavailable,
  confirmSolved: unavailable,
  reopen: unavailable,
};
