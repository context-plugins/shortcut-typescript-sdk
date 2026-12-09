import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SubjectId = {
  /** The old value. */
  old?: number;
  /** The new value. */
  new?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const subjectIdSchema: Schema<SubjectId> = s.object<SubjectId>(
  {
    old: s.optional(s.int()),
    new: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
