import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { contentFormat2Schema, type ContentFormat2 } from "./content-format2.js";

export type UpdateDoc = {
  /** The new title for the document */
  title?: string;
  /** The new content for the document. */
  content?: string;
  contentFormat?: ContentFormat2;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const updateDocProperties: s.Shape<UpdateDoc> = {
  title: s.optional(s.string()),
  content: s.optional(s.string()),
  contentFormat: s.optional(s.lazy(() => contentFormat2Schema)),
  _keysMap: {
    contentFormat: "content_format",
  },
};

export const updateDocInternalSchema: Schema<UpdateDoc> = s.object<UpdateDoc>(updateDocProperties, {
  additionalProperties: s.json(),
});

export const updateDocSchema: Schema<UpdateDoc> = s.lazySchema(() =>
  s.object<UpdateDoc>(
    {
      ...updateDocProperties,
      title: s.optional(s.string().check(s.minLength(1), s.maxLength(256))),
    },
    { additionalProperties: s.json() },
  ),
);
