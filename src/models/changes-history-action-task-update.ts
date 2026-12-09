import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { completeSchema, type Complete } from "./complete.js";
import { descriptionSchema, type Description } from "./description.js";
import { mentionIdsSchema, type MentionIds } from "./mention-ids.js";
import { ownerIdsSchema, type OwnerIds } from "./owner-ids.js";

export type ChangesHistoryActionTaskUpdate = {
  complete?: Complete;
  description?: Description;
  mentionIds?: MentionIds;
  ownerIds?: OwnerIds;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const changesHistoryActionTaskUpdateSchema: Schema<ChangesHistoryActionTaskUpdate> =
  s.object<ChangesHistoryActionTaskUpdate>(
    {
      complete: s.optional(s.lazy(() => completeSchema)),
      description: s.optional(s.lazy(() => descriptionSchema)),
      mentionIds: s.optional(s.lazy(() => mentionIdsSchema)),
      ownerIds: s.optional(s.lazy(() => ownerIdsSchema)),
      _keysMap: {
        mentionIds: "mention_ids",
        ownerIds: "owner_ids",
      },
    },
    { additionalProperties: s.json() },
  );
