import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VerbWithOld = {
  /** The old value. */
  old?: string | null;
  /** The new value. */
  new?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const verbWithOldSchema: Schema<VerbWithOld> = s.object<VerbWithOld>(
  {
    old: s.optionalNullable(s.string()),
    new: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
