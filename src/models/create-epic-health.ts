import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { status1Schema, type Status1 } from "./status1.js";

export type CreateEpicHealth = {
  status: Status1;
  /** The description of the Health status. */
  text?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createEpicHealthSchema: Schema<CreateEpicHealth> = s.object<CreateEpicHealth>(
  {
    status: status1Schema,
    text: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
