import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusSchema, type Status } from "./status.js";

export type UpdateHealth = {
  status?: Status;
  /** The description of the Health status. */
  text?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateHealthSchema: Schema<UpdateHealth> = s.object<UpdateHealth>(
  {
    status: s.optional(s.lazy(() => statusSchema)),
    text: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
