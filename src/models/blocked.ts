import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Blocked = {
  /** The old value. */
  old?: boolean;
  /** The new value. */
  new?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const blockedSchema: Schema<Blocked> = s.object<Blocked>(
  {
    old: s.optional(s.boolean()),
    new: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
