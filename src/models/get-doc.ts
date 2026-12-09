import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { contentFormatSchema, type ContentFormat } from "./content-format.js";

export type GetDoc = {
  contentFormat?: ContentFormat;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getDocSchema: Schema<GetDoc> = s.object<GetDoc>(
  {
    contentFormat: s.optional(s.lazy(() => contentFormatSchema)),
    _keysMap: {
      contentFormat: "content_format",
    },
  },
  { additionalProperties: s.json() },
);
