import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TaskIds = {
  /** The values that have been added. */
  adds?: number[];
  /** The values that have been removed */
  removes?: number[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const taskIdsSchema: Schema<TaskIds> = s.object<TaskIds>(
  {
    adds: s.optional(s.array(s.int())),
    removes: s.optional(s.array(s.int())),
  },
  { additionalProperties: s.json() },
);
