import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RemoveCustomFieldParams = {
  /** The unique public ID for the CustomField. */
  fieldId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const removeCustomFieldParamsSchema: Schema<RemoveCustomFieldParams> =
  s.object<RemoveCustomFieldParams>(
    {
      fieldId: s.string(),
      _keysMap: {
        fieldId: "field_id",
      },
    },
    { additionalProperties: s.json() },
  );
