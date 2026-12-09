import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** The Team ID for the Story. */
export type StoryHistoryChangeOldNewUuid = {
  /** The old value. */
  old?: string;
  /** The new value. */
  new?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const storyHistoryChangeOldNewUuidSchema: Schema<StoryHistoryChangeOldNewUuid> =
  s.object<StoryHistoryChangeOldNewUuid>(
    {
      old: s.optional(s.string()),
      new: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
