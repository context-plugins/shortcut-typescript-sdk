import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UnprocessableError = {
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const unprocessableErrorSchema: Schema<UnprocessableError> = s.object<UnprocessableError>(
  {
    message: s.string(),
  },
  { additionalProperties: s.json() },
);
