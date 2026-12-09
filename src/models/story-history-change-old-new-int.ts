import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** The estimate value for the Story */
export type StoryHistoryChangeOldNewInt = {
  /** The old value. */
  old?: number;
  /** The new value. */
  new?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const storyHistoryChangeOldNewIntSchema: Schema<StoryHistoryChangeOldNewInt> =
  s.object<StoryHistoryChangeOldNewInt>(
    {
      old: s.optional(s.int()),
      new: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
