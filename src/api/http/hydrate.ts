import { tokenStorage } from "@/auth/tokenStorage";
import { HYDRATE_PARALLEL_LIMIT } from "@/config";
import type { Complaint } from "@/domain/complaint";
import { isApiError } from "@/domain/errors";

import { request } from "@/api/http/client";
import {
  complaintSchema,
  followupListSchema,
  listItemSchema,
  listSchema,
  parseDto,
  type ComplaintDto,
} from "@/api/http/dto";
import { endpoints } from "@/api/http/endpoints";
import { mapComplaint, rejectionReason } from "@/api/http/mappers";
import { mapBackendStatus } from "@/api/http/statusMap";

// Runs the worker over the items, at most `limit` at a time. After a
// failure no new item is started.
export async function mapLimit<T, R>(
  items: readonly T[],
  limit: number,
  worker: (item: T) => Promise<R>
): Promise<R[]> {
  const results = new Array<R>(items.length);
  let next = 0;
  let failed = false;

  async function run(): Promise<void> {
    while (!failed && next < items.length) {
      const index = next;

      next += 1;

      try {
        results[index] = await worker(items[index] as T);
      } catch (error) {
        failed = true;
        throw error;
      }
    }
  }

  const runners = Array.from(
    { length: Math.min(limit, items.length) },
    () => run()
  );

  await Promise.all(runners);

  return results;
}

async function fetchComplaint(id: string): Promise<ComplaintDto> {
  return parseDto(complaintSchema, await request(endpoints.complaint(id)));
}

async function fetchRejectionReason(id: string): Promise<string | undefined> {
  try {
    const followups = parseDto(
      followupListSchema,
      await request(endpoints.followups(id))
    );

    return rejectionReason(followups);
  } catch (error) {
    // No followups means no reason.
    if (isApiError(error) && error.kind === "not_found") {
      return undefined;
    }

    throw error;
  }
}

// A rejected complaint also needs its followups for the reason.
async function toComplaint(dto: ComplaintDto): Promise<Complaint> {
  if (mapBackendStatus(dto.status) !== "rejected") {
    return mapComplaint(dto);
  }

  return mapComplaint(dto, await fetchRejectionReason(dto.id));
}

export async function loadComplaint(id: string): Promise<Complaint> {
  return toComplaint(await fetchComplaint(id));
}

// null: the complaint is gone (404) and is dropped from the list.
async function loadItem(item: unknown): Promise<Complaint | null> {
  try {
    // Items that already carry everything need no extra request.
    const full = complaintSchema.safeParse(item);
    const dto = full.success
      ? full.data
      : await fetchComplaint(parseDto(listItemSchema, item).id);

    return await toComplaint(dto);
  } catch (error) {
    if (isApiError(error) && error.kind === "not_found") {
      return null;
    }

    throw error;
  }
}

async function loadAll(): Promise<Complaint[]> {
  const items = parseDto(listSchema, await request(endpoints.myComplaints));
  const loaded = await mapLimit(items, HYDRATE_PARALLEL_LIMIT, loadItem);

  return loaded.filter((item): item is Complaint => item !== null);
}

type Pending = {
  userId: string;
  promise: Promise<Complaint[]>;
};

let pending: Pending | null = null;

// The complaints of the signed-in resident, with all details. Concurrent
// calls of the same user share one run. Any failure fails the whole list.
export async function hydrateComplaints(): Promise<Complaint[]> {
  const session = await tokenStorage.get();
  const userId = session?.user.id ?? "";

  if (pending !== null && pending.userId === userId) {
    return pending.promise;
  }

  const promise: Promise<Complaint[]> = loadAll().finally(() => {
    if (pending?.promise === promise) {
      pending = null;
    }
  });

  pending = { userId, promise };

  return promise;
}
