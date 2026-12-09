import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  storyContentsWithFileIdsInternalSchema,
  storyContentsWithFileIdsSchema,
  type StoryContentsWithFileIds,
} from "./story-contents-with-file-ids.js";

/**
 * Request parameters for changing either a template's name or any of the attributes it is designed
 * to pre-populate.
 */
export type UpdateEntityTemplate = {
  /** The updated template name. */
  name?: string;
  storyContents?: StoryContentsWithFileIds;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const updateEntityTemplateProperties: s.Shape<UpdateEntityTemplate> = {
  name: s.optional(s.string()),
  storyContents: s.optional(s.lazy(() => storyContentsWithFileIdsInternalSchema)),
  _keysMap: {
    storyContents: "story_contents",
  },
};

export const updateEntityTemplateInternalSchema: Schema<UpdateEntityTemplate> =
  s.object<UpdateEntityTemplate>(updateEntityTemplateProperties, { additionalProperties: s.json() });

export const updateEntityTemplateSchema: Schema<UpdateEntityTemplate> = s.lazySchema(() =>
  s.object<UpdateEntityTemplate>(
    {
      ...updateEntityTemplateProperties,
      name: s.optional(s.string().check(s.minLength(1), s.maxLength(128))),
      storyContents: s.optional(s.lazy(() => storyContentsWithFileIdsSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
