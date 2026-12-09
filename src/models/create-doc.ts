import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { contentFormat1Schema, type ContentFormat1 } from "./content-format1.js";

export type CreateDoc = {
  /** The title for the new document. */
  title: string;
  /** The content for the new document. */
  content: string;
  contentFormat?: ContentFormat1;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const createDocProperties: s.Shape<CreateDoc> = {
  title: s.string(),
  content: s.string(),
  contentFormat: s.optional(s.lazy(() => contentFormat1Schema)),
  _keysMap: {
    contentFormat: "content_format",
  },
};

export const createDocInternalSchema: Schema<CreateDoc> = s.object<CreateDoc>(createDocProperties, {
  additionalProperties: s.json(),
});

export const createDocSchema: Schema<CreateDoc> = s.lazySchema(() =>
  s.object<CreateDoc>(
    {
      ...createDocProperties,
      title: s.string().check(s.minLength(1), s.maxLength(256)),
    },
    { additionalProperties: s.json() },
  ),
);
