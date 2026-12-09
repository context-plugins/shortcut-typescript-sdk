import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CustomFieldValueIds = {
  /** The values that have been added. */
  adds?: string[];
  /** The values that have been removed */
  removes?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customFieldValueIdsSchema: Schema<CustomFieldValueIds> = s.object<CustomFieldValueIds>(
  {
    adds: s.optional(s.array(s.string())),
    removes: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
