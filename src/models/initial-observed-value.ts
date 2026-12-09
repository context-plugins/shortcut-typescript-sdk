import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InitialObservedValue = {
  /** The numeric value, as a decimal string. No more than two decimal places are allowed. */
  numericValue?: string;
  /** The boolean value. */
  booleanValue?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const initialObservedValueSchema: Schema<InitialObservedValue> = s.object<InitialObservedValue>(
  {
    numericValue: s.optional(s.string()),
    booleanValue: s.optional(s.boolean()),
    _keysMap: {
      numericValue: "numeric_value",
      booleanValue: "boolean_value",
    },
  },
  { additionalProperties: s.json() },
);
