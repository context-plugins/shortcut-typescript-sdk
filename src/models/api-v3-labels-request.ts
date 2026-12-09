import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ApiV3LabelsRequest = {
  /** The name of the new Label. */
  name: string;
  /** The description of the new Label. */
  description?: string;
  /** The hex color to be displayed with the Label (for example, "#ff0000"). */
  color?: string;
  /**
   * This field can be set to another unique ID. In the case that the Label has been imported from
   * another tool, the ID in the other tool can be indicated here.
   */
  externalId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiV3LabelsRequestProperties: s.Shape<ApiV3LabelsRequest> = {
  name: s.string(),
  description: s.optional(s.string()),
  color: s.optional(s.string()),
  externalId: s.optional(s.string()),
  _keysMap: {
    externalId: "external_id",
  },
};

export const apiV3LabelsRequestInternalSchema: Schema<ApiV3LabelsRequest> = s.object<ApiV3LabelsRequest>(
  apiV3LabelsRequestProperties,
  { additionalProperties: s.json() },
);

export const apiV3LabelsRequestSchema: Schema<ApiV3LabelsRequest> = s.lazySchema(() =>
  s.object<ApiV3LabelsRequest>(
    {
      ...apiV3LabelsRequestProperties,
      name: s.string().check(s.minLength(1), s.maxLength(128)),
      description: s.optional(s.string().check(s.maxLength(1024))),
      color: s.optional(s.string().check(s.minLength(1), s.pattern("^#[a-fA-F0-9]{6}$"))),
      externalId: s.optional(s.string().check(s.minLength(1), s.maxLength(128))),
    },
    { additionalProperties: s.json() },
  ),
);
