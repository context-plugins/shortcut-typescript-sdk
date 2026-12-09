import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GroupId = {
  /** The old value. */
  old?: string;
  /** The new value. */
  new?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const groupIdSchema: Schema<GroupId> = s.object<GroupId>(
  {
    old: s.optional(s.string()),
    new: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
