import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RequestedById = {
  /** The old value. */
  old?: string;
  /** The new value. */
  new?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const requestedByIdSchema: Schema<RequestedById> = s.object<RequestedById>(
  {
    old: s.optional(s.string()),
    new: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
