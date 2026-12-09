import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ApiV3CustomFields409ErrorUpdateCustomField = {
  /** @default "data-conflict-error" */
  error?: "data-conflict-error";
  /**
   * An explanatory message: "The update failed due to a data conflict. Please refresh and try
   * again."
   */
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiV3CustomFields409ErrorUpdateCustomFieldSchema: Schema<ApiV3CustomFields409ErrorUpdateCustomField> =
  s.object<ApiV3CustomFields409ErrorUpdateCustomField>(
    {
      error: s.defaulted(s.literal("data-conflict-error"), "data-conflict-error"),
      message: s.string(),
    },
    { additionalProperties: s.json() },
  );
