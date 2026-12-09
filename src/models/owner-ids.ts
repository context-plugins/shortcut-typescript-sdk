import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OwnerIds = {
  /** The values that have been added. */
  adds?: string[];
  /** The values that have been removed */
  removes?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ownerIdsSchema: Schema<OwnerIds> = s.object<OwnerIds>(
  {
    adds: s.optional(s.array(s.string())),
    removes: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
